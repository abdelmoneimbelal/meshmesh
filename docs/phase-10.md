# Phase 10: XP, streaks, achievements and daily challenges

Everything here is computed from activity the learner actually did, stored on the
device, and paid at most once. There is no account, no server, no notification
and nothing that asks the learner to come back.

## Reward rules

| Activity | XP | How often it pays |
| --- | --- | --- |
| A completed lesson | 20 | once ever, keyed by the lesson id |
| A word reviewed | 5 | once a day per word |
| A listening exercise | 10 | once a day per clip |
| Grammar practice | 10 | once a day per topic |
| A finished passage | 15 | once ever, keyed by the passage id |
| A writing exercise | 12 | once a day per exercise |
| A finished conversation | 15 | once ever, keyed by the scenario id |
| A daily challenge | 25 | once a day per challenge |

The rule lives in `XP_RULES` in `src/store/rewards.ts`, and the rewards screen
prints the same table, so the app cannot claim one rule and apply another.

An award is keyed by a stable activity id: `lesson:<id>`, `review:<wordId>:<day>`,
`listening:<clipId>:<day>`, `grammar:<topicId>:<day>`, `reading:<passageId>`,
`writing:<exerciseId>:<day>`, `conversation:<scenarioId>`, `challenge:<id>:<day>`.
The key is written into the state's `awarded` list when it first pays, and any
later report of the same key returns zero XP and leaves the streak untouched.
That is the whole duplicate defence, and it is one function, `awardDay`, which
every screen reaches through `earn`.

## The streak

`current`, `longest` and `lastActive`, all local calendar keys (`YYYY-MM-DD`),
built with the same `dateKey` / `addDays` / `daysBetween` helpers the review
schedule uses. A second activity on the same day changes nothing, the next
calendar day adds one, and a gap starts the count again at one. The longest
streak is kept. Nothing is subtracted, nothing is lost, and the screen says in
plain Arabic that a missed day only means the streak starts again.

Two tests carry the date risk:

- `a streak built across the DST boundary counts every day` walks 28–30 April
  and 27–30 October 2027 through `nextStreak`.
- `the streak survives the Cairo daylight-saving change in both directions`
  runs a child process twice, once with `TZ=Africa/Cairo` and once with `TZ=UTC`,
  and asserts `dateKey`, `addDays` and `daysBetween` agree across both 2027
  Egyptian offset changes. The device timezone cannot move a day.

## Achievements

Twelve, each with a unique id, a title and description in both languages, an
icon and a real condition (`src/rewards/achievements.ts`):

| id | What unlocks it |
| --- | --- |
| `first-lesson` | one lesson finished |
| `first-review` | one word reviewed |
| `streak-3` | a three-day streak |
| `streak-7` | a seven-day streak |
| `streak-30` | a thirty-day streak |
| `first-unit` | every lesson of one unit finished |
| `first-level` | every lesson of one level finished |
| `reader-3` | three passages finished |
| `writer-3` | three writing exercises |
| `listener-5` | five listening exercises |
| `speaker-1` | one finished conversation |
| `consistent-10` | ten days with activity |

Conditions are evaluated against a snapshot of stored counts, never against a
guess, and an unlock is written once with its local date. The gallery shows a
locked achievement with its real progress (`3 of 7`), not a promise.

## Daily challenges

A pool of eight, three picked per local date by hashing the date
(`src/rewards/challenges.ts`). The same date always gives the same three, on any
device, with no stored selection and no network. Progress is read from that
day's counters, so it cannot be claimed: the moment a challenge is met, the XP
is paid by the same `settleChallenges` path that every activity report runs
through, and the key `challenge:<id>:<day>` stops it paying twice.

## Lesson completion

The curriculum's lessons are read, not graded, in this build; the interactive
exercises still arrive later. So a lesson is finished when the learner taps
"خلصت الدرس ده" at the end of it, and that is recorded with its local date in
`meshmesh:lessons.v1`. XP, the unit and level achievements and the progress ring
all read from that record. The app does not pretend to have graded the lesson,
and it does not award a lesson the learner never opened.

## Where it is wired

`earnedNow` / `lessonFinishedNow` (`src/rewards/celebrate.tsx`) are the only way
a screen reports an activity, and they are called from the real completion
points: grammar practice finished, listening questions finished, a passage
checked, a writing exercise checked, a conversation completed, a word rated, a
lesson finished. When a report unlocks an achievement, one dialog shows it with
the mascot; nothing else interrupts.

Screens: `src/screens/Rewards.tsx` (XP, streak, challenges, gallery, the rules),
a card and a link in Practice, real numbers in Progress, and a done chip on
finished lessons in Learn.

## Limits, stated plainly

- No levels, no badges for sale, no leaderboard, no comparison with anyone.
- No reminders or notifications come from this phase; nothing nags.
- XP has no spend and no unlock; it is a count of what was done.
- Challenge completion is only counted while the app is used that day; there is
  no background job.
- A lesson marked finished stays finished; there is no un-mark, and the date of
  the first completion is the one kept.
