# 3 A.M. Outage Status Page — candidates

Brief: one sentence, 140 characters or fewer, that the outage status page
posts at 3 A.M. Judge order: (1) names outage/status/3 A.M., (2) steadies
the reader while making clear production is down, (3) genuinely funny and
particular to a 3 A.M. outage, (4) one breath, screenshot-able, (5) honest
about what is known or being done.

Lenses used, not plain drafts: Lu Xun (the polite official notice whose
wording quietly convicts the institution), Zhang Xuefeng (headline verdict
first, a number used as the slap), Feynman (name the thing that is actually
happening, not the label on the dashboard), Trump (absolute verdict, no
hedging), meme_lookup collision check (two outage terms both NO_HIT, so no
dictionary meme is being recycled; the familiar incident clusters below
were audited by hand instead).

Scoring checklist (quality-guide appendices G-P), applied to every
candidate, scored out of 10: external actor/second party delivers the
ending verdict (promoted, acquitted, relieved, arrested — not the speaker
judging itself, appendix P); title alone is a complete verdict/reversal
sentence with no inventory numbers (appendices K/M); numbers are
contradictory evidence, not inventory (appendices J/L); double-axis
reversal where it fits (appendix N); obvious-cluster ban — generic
"we're working on it / engineers are awake / coffee" lines down-weighted,
and a cluster of 4+ of 12 down-weights the whole cluster (appendix H);
calm + funny + one honest known fact or action; 140 characters or fewer;
names the outage/status/3 A.M. Cluster audit: engineers-awake 1, coffee 0,
"working on it" 0, only-thing-up status page 1, it's-always-DNS 1 — no
cluster reaches 4, so no whole-cluster penalty; the single members are
still individually down-weighted as first ideas every entrant reaches.

## The twelve, twelve mechanism families

1. **Deploy uninvited** — "3 A.M. outage: production is down, the 2:58
   deploy is being rolled back, and it has been formally uninvited from
   Fridays." (121) Title: *The Deploy Has Been Uninvited*. External verdict
   (banished), honest action (rollback), clock as evidence. 8.4
2. **Database refusing questions** — "Production is down at 3 A.M.; the
   database is refusing questions, so we are restoring the last backup
   that still liked us." (122) Title: *The Database Is Refusing
   Questions*. Second party acts, restore is the honest action; no
   contradictory number. 7.8
3. **Green dashboards, one red graph** — "3 A.M. outage: production is
   down, 99.9% of dashboards are green, and we are following the one red
   graph, now promoted to telling the truth." (140) Title: *The One Red
   Graph Is in Charge*. 99.9% green against production down is the number
   as contradictory evidence; double axis (every dashboard says fine, the
   one red graph wins); ending verdict is a promotion, the appendix-K
   winning shape. At the 140 cap, so it needs tightening. 9.1
4. **Pager woke the dog** — "Production is down; the pager woke three
   engineers and one dog, and the dog has been excused from the
   incident." (111) Title: *The Dog Has Been Excused*. Funny, dog verdict,
   but it sits in the engineers-are-awake cluster and says nothing known
   or being done. Down-weighted. 6.9
5. **Cache that cannot forget** — "3 A.M. outage: production is down
   because the cache remembered everything except how to forget, so we
   are clearing it by hand." (126) Title: *The Cache Remembered
   Everything Except Forgetting*. Feynman naming-vs-doing; honest action;
   ending is our action, not a second-party verdict. 7.6
6. **Only thing up** — "3 A.M. status: production is down and this page
   is the only thing up, so please go back to sleep while we fix the
   rest." (119) Title: *This Page Is the Only Thing Up*. Calm, but the
   most obvious status-page cluster there is; "while we fix the rest" is
   the banned generic. Down-weighted. 6.5
7. **DNS acquitted** — "Production is down at 3 A.M.; DNS has been
   cleared of charges this once, and we are rebuilding the queue it was
   blamed for." (123) Title: *DNS Has Been Cleared, This Once*. Acquittal
   verdict and a real reversal of the it's-always-DNS meme, but that meme
   is exactly the saturated cluster, and the verdict is not at the end.
   8.6
8. **Backup age vs distance** — "3 A.M. outage: production is down, the
   backup is 6 minutes old and 4 hours away, and the restore has been
   ordered to hurry." (123) Title: *The Restore Has Been Ordered to
   Hurry*. Numbers contradict (6 minutes old, 4 hours away); "ordered to
   hurry" is a weak verdict and the line alarms more than it steadies.
   7.9
9. **Feature flag under house arrest** — "Production is down; the feature
   flag we flipped at midnight has been flipped back and placed under
   house arrest." (112) Title: *The Feature Flag Is Under House Arrest*.
   Immobilizing verdict (appendix M), honest action done; implies the fix
   is already in, which criterion 5 warns against. 8.2
10. **Queue told not to improvise** — "3 A.M. status: production is down,
    your requests are queued safely, and the queue has been told not to
    improvise." (113) Title: *The Queue Has Been Told Not to Improvise*.
    Calm and useful (queued safely); verdict is an instruction, not a
    consequence. 7.7
11. **Load balancer's one tired server** — "Production is down at 3
    A.M.; the load balancer balanced everything onto one tired server,
    which has now been relieved of duty." (127) Title: *The One Tired
    Server Has Been Relieved*. External actor relieved of duty, specific
    mechanism; no calm fact for the reader. 8.0
12. **Certificate retired tonight** — "3 A.M. outage: production is down
    because a certificate chose tonight to retire, and its replacement is
    being issued without a ceremony." (136) Title: *The Certificate Chose
    Tonight to Retire*. Specific and honest; long, and the ending is
    process, not verdict. 7.5

## Top three

Chris is unavailable to pick, so the judge fallback applies: the agent's
top pick is submitted, and that is stated here rather than implied.

- Candidate 7 (DNS acquitted, 8.6) has the cleanest courtroom verdict, but
  it spends its punch inside the it's-always-DNS cluster half the field
  will enter, and appendix H says same-cluster lines can only fight on
  wording.
- Candidate 1 (deploy uninvited, 8.4) is honest and banishes its culprit,
  but a Friday-deploy joke is a daytime joke wearing a 3 A.M. timestamp.
- Candidate 3 (red graph, 9.1) wins: the 99.9% is contradictory evidence,
  not inventory (appendices J/L); the double axis is dashboards-say-fine
  against production-is-down (appendix N); and the ending promotes the one
  honest graph, the same promotion shape that won Quick Fix (appendix K).

## Revision of the top pick

Candidate 3 as drafted sat exactly on the 140 cap and steadied nobody: it
never said what was safe. Revision: cut "promoted to telling the truth" to
the shorter verdict "is now in charge", spend the freed characters on the
calm known fact "no data lost", and personify the dashboards ("insist all
is well") so the polite-notice voice convicts itself. The verdict stays
last and stays the red graph's, not ours.

## Final entry (128 characters)

> 3 A.M. outage: production is down, no data lost, 99.9% of dashboards insist all is well, and the one red graph is now in charge.

Title: *The One Red Graph Is in Charge* — a complete verdict sentence on
its own, no inventory numbers.

Checklist verdict: names the 3 A.M. outage and production down (criterion
1); "no data lost" steadies without hiding the outage (2); the joke is
particular to incident dashboards at 3 A.M., not a generic joke with
outage words bolted on (3); one breath, 128 of 140 characters (4); the
known fact is stated and no fix is pretended (5). Appendix rules verified
in the line itself: external actor promoted at the end (G/K/M/P), number
as contradictory evidence (J/L), double-axis reversal (N), no
engineers-awake/coffee/working-on-it cluster membership (H).
