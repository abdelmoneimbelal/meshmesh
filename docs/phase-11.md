# Phase 11: progress, analytics and assessments

Every number on these screens is read from a store on the device. Where a
number does not exist, the screen says so instead of showing a zero dressed up
as data.

## Metrics and how each one is calculated

| Metric | Source | Rule |
| --- | --- | --- |
| Current level | profile | the level the learner set, or adopted from a placement result. Never changed automatically |
| Total XP | rewards store | the sum of every award that paid |
| Streak | rewards store | current and longest, from local calendar keys |
| Lessons finished | lessons store | one entry per lesson, written when its last exercise is answered |
| Units completed | lessons store + curriculum | a unit counts when every lesson in it is finished |
| Levels completed | lessons store + curriculum | a level counts when every lesson in every unit is finished |
| Learning time | time store | seconds added by a real clock while a learning screen is open and the app is visible. Days before the clock existed hold nothing, and nothing is estimated from lesson counts |
| Vocabulary activity | review store | words that have been reviewed at least once, over the 143 in the library |
| Vocabulary assessment | review store | right answers over checked answers across those words |
| Grammar activity | grammar store | topics practised, over the 29 in the library |
| Grammar assessment | grammar store | right answers over answered exercises |
| Listening activity | rewards store | distinct clips that have paid, over the 16 bundled clips |
| Speaking activity | speaking store | distinct words or lines the learner marked as practised |
| Reading activity / assessment | practice store | passages finished over 8; right answers over checked answers |
| Writing activity / assessment | practice store | exercises finished over 8; passed checks over declared checks |
| Activity by day | rewards store | lessons + reviews + listening + grammar + reading + writing + conversations that day |
| Weekly summary | rewards + time stores | Monday to Sunday weeks, summed from the day keys |
| Monthly summary | rewards + time stores | grouped by the `YYYY-MM` prefix of the same day keys |

## Three kinds of claim, kept apart

Each skill block prints its activity, its assessment, and its level estimate as
three separate lines. Activity is what was done. Assessment is what a check
found when something was actually checked. An estimate appears only when the
placement test produced a per-skill level from a section that was not thin; with
no such section the block says there is no estimate, and why. Listening has no
stored score, speaking is never scored, and writing has no placement section, so
those blocks show no estimate at all.

## Charts

One chart: the last fourteen days, one bar per day, as tall as the number of
activities finished that day, labelled in words. When no day in the window has
activity, the card says there is nothing to show rather than drawing fourteen
zero bars.

## Recommendations

Each one comes from a rule in `src/analytics/metrics.ts` and prints its own
reason:

- Difficult words: words marked difficult, or answered wrong more often than
  right. The reason names the count.
- Due words: the review schedule has words due today. The reason names the count.
- Weak grammar topic: a topic with at least five answered and under 60% right.
  The reason names that topic's score.
- Listening gap: at least one lesson finished and no listening exercise in seven
  days. The reason says when the last one was, or that there was none.
- Reading gap: five lessons finished and no passage read.
- Assessment stale: the last placement test is 30 days old or more, or ten
  lessons finished with no test at all.

When no rule fires the screen says there is nothing to recommend. The list is
capped at four.

## Assessments and the promotion rule

Attempts are listed newest first with their level, score, the difference from
the previous attempt, and every section with its own score, marked thin where
the section was too small to stand alone.

The promotion rule, printed on the screen: a result suggests a higher level only
when it lands a whole level above the current one, at least 60% of the test was
right, and no section it leans on was thin. It suggests. The learner adopts the
level themselves, on the placement screen. Nothing is promoted automatically.

## Learning time, honestly

`src/store/time.ts` keeps seconds per local day. `useLearningClock` ticks every
15 seconds while a learning screen is open and the document is visible, so a
backgrounded app adds nothing. The dashboard labels the total as measured, says
which days have activity, and states that days before the clock existed hold no
number.

## Limits, stated plainly

- Time is measured from this version on; earlier days have no time at all.
- Listening questions are not stored as scores, so listening has no assessment.
- Speaking is never scored; it records practice, not performance.
- No trend lines, no averages, no projections: the history is a list of what the
  stores hold.
- Nothing leaves the device, and there is no analytics provider.
