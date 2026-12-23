const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const swipeSource = fs.readFileSync(path.join(__dirname, '../assets/js/swipe.js'), 'utf8');

// Exercise the shipped pointer handlers with a deterministic clock and a
// 400px square viewport (a 140px distance threshold in either axis).
function swipe(events) {
	let now = 0;
	const listeners = new Map();
	const answers = [];
	const card = {
		style: {},
		classList: { add() {} },
		querySelector() { return null; },
		setPointerCapture() {},
		releasePointerCapture() {},
		addEventListener(type, handler) { listeners.set(type, handler); },
		removeEventListener(type) { listeners.delete(type); },
	};
	const window = {
		innerWidth: 400,
		innerHeight: 400,
		matchMedia: () => ({ matches: true }), // Reduced motion: answer immediately.
		localStorage: { setItem() {}, removeItem() {} },
	};
	vm.runInNewContext(swipeSource, {
		window,
		document: { readyState: 'loading', addEventListener() {} },
		performance: { now: () => now },
	});
	window.wellactuallyAttachGestures(card, answer => answers.push(answer));

	listeners.get('pointerdown')({ pointerId: 1, button: 0, clientX: 0, clientY: 0, timeStamp: 0 });
	for (const [type, time, x, y, dispatchTime = time] of events) {
		now = dispatchTime;
		listeners.get(type)({ pointerId: 1, clientX: x, clientY: y, timeStamp: time });
	}
	return answers;
}

const move = (time, x, y = 0) => ['pointermove', time, x, y];
const up = (time, x, y = 0) => ['pointerup', time, x, y];

const cases = [
	['right pullback close to centre', [move(10, 200), move(20, 10), up(21, 10)], []],
	['left pullback close to centre', [move(10, -200), move(20, -10), up(21, -10)], []],
	['right release-only pullback', [move(10, 90), up(20, 50)], []],
	['right pullback with a move event', [move(10, 90), move(20, 50), up(21, 50)], []],
	['left release-only pullback', [move(10, -90), up(20, -50)], []],
	['upward release-only pullback', [move(10, 0, -90), up(20, 0, -50)], []],
	['held below distance threshold', [move(10, 90), up(1010, 90)], []],
	['shaky click right', [move(1, 3), up(2, 3)], []],
	['shaky click left', [move(1, -3), up(2, -3)], []],
	['right flick with repeated coordinates', [move(10, 90), up(18, 90)], ['agree']],
	['left flick with repeated coordinates', [move(10, -90), up(18, -90)], ['disagree']],
	['upward flick', [move(10, 0, -90), up(18, 0, -90)], ['unsure']],
	['downward flick', [move(10, 0, 90), up(18, 0, 90)], []],
	['right flick with release noise', [move(10, 90), up(18, 91)], ['agree']],
	['held slow drag past distance threshold', [move(500, 150), up(1500, 150)], ['agree']],
	['held slow left drag past distance threshold', [move(500, -150), up(1500, -150)], ['disagree']],
	['held slow upward drag past distance threshold', [move(500, 0, -150), up(1500, 0, -150)], ['unsure']],
	['downward drag past distance threshold', [move(500, 0, 150), up(1500, 0, 150)], []],
	['left flick with release noise', [move(10, -90), up(18, -91)], ['disagree']],
	['upward flick with release noise', [move(10, 0, -90), up(18, 0, -91)], ['unsure']],
	['slow release with delayed event processing', [['pointermove', 500, 40, 0, 600], ['pointerup', 550, 46, 0, 601]], []],
	['horizontal flick with perpendicular release movement', [move(10, 90), up(18, 90, 6)], ['agree']],
	['upward flick with perpendicular release movement', [move(10, 0, -90), up(18, 6, -90)], ['unsure']],
	['slow drag with small fast release movement', [move(500, 50), up(505, 56)], []],
	['slow drag ending with a meaningful flick', [move(500, 50), up(505, 90)], ['agree']],
];

for (const [name, events, expected] of cases) {
	test(name, () => assert.deepEqual(swipe(events), expected));
}
