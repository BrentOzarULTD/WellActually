const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const swipeSource = fs.readFileSync(path.join(__dirname, '../assets/js/swipe.js'), 'utf8');
const flush = () => new Promise(resolve => setImmediate(resolve));
const response = data => ({ ok: true, json: () => Promise.resolve(data) });

function createCard() {
	const listeners = new Map();
	return {
		style: {},
		classList: { add() {}, contains() { return false; } },
		querySelector() { return null; },
		setPointerCapture() {},
		releasePointerCapture() {},
		addEventListener(type, handler) { listeners.set(type, handler); },
		removeEventListener(type) { listeners.delete(type); },
		dispatch(type, x, timeStamp) {
			listeners.get(type)({ pointerId: 1, button: 0, clientX: x, clientY: 0, timeStamp });
		},
	};
}

async function startGame() {
	let card = null;
	let deckRequests = 0;
	let resolvePrefetch;
	let rejectPrefetch;
	const prefetch = new Promise((resolve, reject) => {
		resolvePrefetch = resolve;
		rejectPrefetch = reject;
	});
	const listeners = new Map();
	const app = {
		set innerHTML(html) {
			// Assigning innerHTML replaces the actual card, as it does in a browser.
			card = html.includes('id="wa-card"') ? createCard() : null;
		},
		querySelector() { return null; },
		querySelectorAll() { return []; },
	};
	const document = {
		readyState: 'loading',
		addEventListener(type, handler) { listeners.set(type, handler); },
		getElementById(id) { return id === 'wa-app' ? app : id === 'wa-card' ? card : null; },
		createElement() { return { textContent: '', get innerHTML() { return this.textContent; } }; },
	};
	const window = {
		innerWidth: 400,
		innerHeight: 400,
		matchMedia: () => ({ matches: true }),
		localStorage: { setItem() {}, removeItem() {}, getItem() { return null; } },
	};
	vm.runInNewContext(swipeSource, {
		window,
		document,
		setTimeout: callback => callback(),
		fetch(url) {
			if (url.startsWith('/deck')) {
				deckRequests++;
				if (deckRequests === 1) {
					return Promise.resolve(response({
						total: 4,
						cards: [1, 2, 3].map(id => ({ id, statement: `Card ${id}` })),
					}));
				}
				return prefetch;
			}
			assert.equal(url, '/swipe');
			return Promise.resolve(response({ correct: true }));
		},
	});
	// The reveal UI is irrelevant to prefetch; continue after a successful answer.
	window.wellactuallyShowReveal = (data, answer, onContinue) => onContinue();
	listeners.get('DOMContentLoaded')();
	await flush();
	assert.ok(card);
	window.wellactuallyAnswer('agree');
	await flush();
	assert.equal(deckRequests, 2);
	assert.equal(window.wellactuallyState.currentIndex, 1);
	assert.ok(window.wellactuallyState.pendingFetch);

	return {
		state: window.wellactuallyState,
		getCard: () => card,
		getDeckRequests: () => deckRequests,
		answer: window.wellactuallyAnswer,
		resolvePrefetch: () => resolvePrefetch(response({ total: 4, cards: [{ id: 4, statement: 'Card 4' }] })),
		rejectPrefetch: () => rejectPrefetch(new Error('Network unavailable')),
	};
}

test('prefetch does not replace a card being dragged', async () => {
	const game = await startGame();
	const originalCard = game.getCard();
	originalCard.dispatch('pointerdown', 0, 0);
	originalCard.dispatch('pointermove', 60, 10);
	const transform = originalCard.style.transform;
	assert.ok(transform.includes('60px'));

	game.resolvePrefetch();
	await flush();
	assert.equal(game.state.deck.length, 4);
	assert.equal(game.getCard(), originalCard);
	assert.equal(game.getCard().style.transform, transform);
});

test('failed background prefetch keeps the current card without an unhandled rejection', async () => {
	const game = await startGame();
	const originalCard = game.getCard();
	game.rejectPrefetch();
	// The Node test runner reports an unhandled rejection as a test failure.
	await flush();
	assert.equal(game.state.pendingFetch, null);
	assert.equal(game.state.fetchingMore, false);
	assert.equal(game.state.phase, 'card');
	assert.equal(game.getCard(), originalCard);
});

test('running out of cards waits on the pending prefetch', async () => {
	const game = await startGame();
	const pending = game.state.pendingFetch;
	game.answer('agree');
	await flush();
	game.answer('agree');
	await flush();
	assert.equal(game.state.phase, 'loading');
	assert.equal(game.state.pendingFetch, pending);
	assert.equal(game.getDeckRequests(), 2);
	game.resolvePrefetch();
	await flush();
	assert.equal(game.state.phase, 'card');
	assert.equal(game.state.deck[game.state.currentIndex].id, 4);
	assert.ok(game.getCard());
});

test('failed pending prefetch reaches the error screen when the deck runs out', async () => {
	const game = await startGame();
	game.answer('agree');
	await flush();
	game.answer('agree');
	await flush();
	assert.equal(game.state.phase, 'loading');
	game.rejectPrefetch();
	await flush();
	assert.equal(game.state.phase, 'error');
	assert.equal(game.getCard(), null);
});
