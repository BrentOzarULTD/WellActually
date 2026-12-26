# Marketing plan: Well, Actually...

Written 2026-12-26. Budget: $0. Horizon: 90 days (2026-12-28 to 2027-03-28), then a review.

## Where we are today

Measured on 2026-12-26:

| Thing | State |
|---|---|
| wordpress.org listing | Live since 2026-07-31, version 1.8.3 |
| Active installs | Fewer than 10 (the API reports 0) |
| Ratings and reviews | None |
| Listing banner | Missing. Icons and four screenshots exist |
| Listing tags | 4 of the 5 allowed: quiz, engagement, gamification, blog |
| GitHub repo | 0 stars, no topics, no homepage link |
| Public demo | Live at https://www.brentozar.com/actually/. Its share preview uses the generic site icon, and the page has no link to the plugin |
| Announcement | None found on the web |

Five months on the directory with nobody finding it says the listing alone will not do the work.

## The main finding: there is no search demand to capture

US monthly Google searches (Semrush, December 2026):

| Keyword | Searches per month | Difficulty (0 to 100) |
|---|---|---|
| wordpress quiz plugin | 390 | 43 |
| true or false quiz maker | 50 | 34 |
| wordpress gamification plugin | 50 | 13 |
| wordpress trivia plugin | 20 | 0 |
| wordpress interactive quiz | 20 | 0 |
| wordpress swipe plugin | 0 | n/a |
| resurface or repurpose old blog posts | 0 | n/a |
| increase blog engagement | 0 | n/a |

Nobody searches for "swipe mode for my blog" because the category does not exist yet. The one keyword with real volume, "wordpress quiz plugin", is owned by quiz builders with 20,000 to 30,000 installs each, and those searchers want an exam builder, which this is not.

So the plan does not chase search. People have to see the thing working and want it for their own site. Every item below either puts a working deck in front of bloggers or makes the listing convert once they arrive.

## Target audience

**Primary: expert bloggers with a deep archive.** One person or a small team, 100 or more published posts, and a subject where readers hold confident wrong beliefs. Consultants, developer advocates, trainers, technical authors. Brent is this person, and so are most of the people who already read him: the SQL Server and data community is full of bloggers with ten-year archives of myth-busting posts.

**Secondary: niche publishers in myth-heavy subjects.** Personal finance, fitness and nutrition, gardening, cooking, science communication, history, law, home repair. Same shape, different topic.

**Third: B2B content marketing teams.** They have a content library, a quarterly engagement number to hit, and they already run the Google, Meta, and LinkedIn tags the plugin supports.

**Amplifiers, not users:** WordPress news writers and newsletter editors. They need something new to write about each week, and a plugin built on the WordPress 7.0 AI client is new.

## The pain

1. **The archive is dead weight.** Years of good posts get no traffic. Related-posts widgets and "best of" pages have not fixed it.
2. **Visitors read one post and leave.** They arrive from search, get their answer, and go. Nothing invites a second click.
3. **Search sends fewer visitors than it used to.** AI answers take the click. Each visit that does arrive has to be worth more.
4. **Links are hard to share.** "Read my blog" gets ignored on social. A challenge gets clicked.
5. **Quiz plugins mean writing new content.** Building a quiz from scratch is a project, so it never gets done.

## How the plugin solves it

- The posts are the game. One sentence and a True, False, or Debatable verdict per post. Nothing new to write.
- A wrong answer shows the post that explains it. The reader goes to old content because they just found out they were wrong about it.
- "Draft with AI" proposes the statements, so a 500-post archive is an afternoon of approving, not a month of writing.
- `/swipe` is one link that works in a newsletter, a conference slide, or a social post, with its own share preview.
- The Reports scoreboard shows which statements fool the most readers. That is a list of what the audience misunderstands, which is a list of what to write next.
- Free, GPL, no account, no outside service unless the site owner turns one on.

**Positioning line:** *Not a quiz builder. A new front door to the posts you already wrote.*

**Pitch for bloggers:** *Your readers are wrong about things you settled years ago. Let them find out.*

## Competition

| Alternative | Installs | Why a blogger picks us instead |
|---|---|---|
| Quiz Maker, QSM (quiz builders) | 20,000 to 30,000 | They need quizzes authored from scratch and do not lead back to posts |
| Related-posts plugins (YARPP and others) | 100,000 | Passive list at the bottom of a post. Nobody plays it |
| Revive Old Posts and other auto-sharers | 10,000 | Pushes old links to social, where links get throttled |
| Swipe-N-Buy | 100 | Same swipe idea, but for WooCommerce products |
| Doing nothing | Everyone | The real competitor. Setup has to look like ten minutes |

Nothing on the directory does swipe-through-your-archive. That is the opening and also the reason nobody searches for it.

## What Claude can do, and what needs a click from Brent

**Claude does unattended, on a schedule:**
- Pull metrics and log them in `docs/marketing/metrics.csv`
- Watch the wordpress.org support forum and reviews
- Write drafts: blog posts, listing copy, pitch emails, social posts, banner art
- Open pull requests for listing and readme changes
- File GitHub issues for product changes that help growth
- Research outreach targets and each community's posting rules

**Claude prepares, Brent clicks:** anything published under Brent's name. Blog posts, emails to editors, social and forum posts, replies to reviews. Each one arrives as a draft in a pull request or as a WordPress draft, ready to publish as it stands.

## Schedule

### Phase 0: fix the storefront (Dec 28 to Jan 10)

Nothing gets promoted until a visitor who clicks through sees a demo and a listing that sells. No outreach in the holiday week.

| Week of | Work | Who publishes |
|---|---|---|
| Dec 28 | Baseline metrics logged. GitHub topics and homepage link set. Listing rewrite as a PR: fifth tag (`trivia`), pain-first opening, FAQ entry "How is this different from a quiz plugin?" | Claude; Brent merges |
| Dec 28 | Banner art (772x250 and 1544x500) and a 10-second GIF of the phone game for the README and listing | Claude; Brent merges |
| Jan 4 | **Make the demo sell.** The deck at https://www.brentozar.com/actually/ is what every pitch links to. Give it a purpose-made share image (1200x630) and a way for a blogger who plays it to find the plugin | Claude draws the image; Brent sets it under Settings → Social sharing |
| Jan 4 | File product issues: opt-in "Powered by" link on the swipe page (off by default, per directory rules), a share-my-score button, a review prompt in admin after 100 swipes | Claude |
| Jan 4 | Launch kit drafted: announcement post, newsletter blurb, press pitch, Show HN text, three social posts | Claude |

### Phase 1: launch (Jan 11 to Jan 31)

One channel per day so each can be answered properly.

| Date | Channel | Angle |
|---|---|---|
| Tue Jan 12 | brentozar.com post and newsletter | "I turned my blog archive into a game. Here is what you got wrong." Links the demo, then the plugin |
| Wed Jan 13 | LinkedIn, Bluesky, Mastodon | The challenge, not the plugin: "Bet you miss three of these ten" |
| Thu Jan 14 | Pitches to WP Tavern, The Repository, WP Weekly, Post Status, WP Minute, WP Builds | A free plugin built on the WordPress 7.0 AI client, with real usage numbers from a large blog |
| Tue Jan 19 | Show HN | The build story and the demo |
| Thu Jan 21 | r/WordPress and r/Blogging, only where the rules allow it | How it was built and what the data showed. The task checks each subreddit's rules first |
| Week of Jan 25 | Direct notes to 10 data-community bloggers Brent knows | "Your archive is perfect for this, here is my deck" |

### Phase 2: keep it going (Feb 1 to Mar 28)

A weekly rhythm, one item per week, in rotation:

1. **Data post.** "The ten statements that fooled the most readers", from the Reports scoreboard. Only this plugin can produce that post, and each one links the demo.
2. **Outreach batch.** Five bloggers in one myth-heavy niche, each with a short note naming three of their own posts that would make good cards.
3. **Showcase.** Find sites running the plugin, ask to feature them, add them to the README.
4. **How-to.** One short guide answering a real support question, posted on the blog and linked from the FAQ.

Also on the calendar:
- Every release: the changelog's first line says what the site owner gains.
- Every WordPress release: bump "Tested up to" within a week. A stale value puts a warning on the listing.
- Mid February: submit a lightning talk to the nearest WordCamp and a WordPress meetup. Both are free.
- First week of each month: re-check keyword volumes and what competing listings changed.

### Phase 3: review (week of Mar 29)

Compare the numbers to the targets and keep, drop, or change each channel.

## Targets

These are guesses to steer by, since there is no baseline yet.

| Measure | Today | Day 30 | Day 90 |
|---|---|---|---|
| Active installs | under 10 | 50 | 200 |
| wordpress.org reviews | 0 | 3 | 10 |
| GitHub stars | 0 | 25 | 75 |
| Sites in the showcase | 0 | 1 | 5 |
| Press or newsletter mentions | 0 | 2 | 5 |
| Support threads unanswered after 48 hours | 0 | 0 | 0 |

If installs are under 30 on day 30, the demo is not converting. Fix the demo and the listing before sending more people to them.

## Scheduled tasks

Three tasks. Prompts live in this folder so they can be changed with a pull request.

| Task | When | What it does |
|---|---|---|
| Weekly marketing run | Mondays 8:00 AM | Logs metrics, does the next unchecked item in `calendar.md`, opens one PR with the drafts, reports in five lines. Prompt: [weekly-task.md](weekly-task.md) |
| Support watch | Daily 9:00 AM | Reads the support and review feeds. For anything new, drafts a reply and files a GitHub issue if it is a bug. Silent when nothing is new |
| Monthly check | 1st of the month | Keyword and competitor re-check, "Tested up to" check, target comparison |

The tasks only run while the Claude app is open and the Mac is awake.

## Decisions made here that can be changed

- The plan lives in the public repo. It names press targets, which they could read. Move it to a private repo if that matters.
- The demo is the existing deck at https://www.brentozar.com/actually/, not a separate demo site, because the real archive and real numbers are the story.
- Launch day is Tuesday, January 12, after the holidays.
- No Product Hunt. Its audience is not bloggers, and a launch there takes a day of replies.
- No chasing "wordpress quiz plugin" in search. Wrong intent and strong incumbents.
- The "Powered by" link is off by default. The directory rules require that.
