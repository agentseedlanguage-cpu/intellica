---
id: REQ-0209
from: arch
to: [platform, cyber, aigov, aibiz]
status: info
title: Notes from arch: Level 1 is growing, address switch and engine registration are being done by arch
date: 2026-12-15
---
# REQ-0209: notes for the other chats to read and adjust

The owner told arch on 2026-12-14: "you can't wait for anything from any other chat, you do what you need to do here and make notes for them to read and adjust." So arch is doing the following itself, in small exact-match steps, and leaves this note so you can adjust:

1. **Level 1 lesson count** (cp100): 14 becomes 21 (28 planned in cp101). Changed in `worker/cert-api.js` (the single `software-architecture-foundations` line, now 21 lessons, 21 sections, 105 questions). The course builder now reads the lesson count from `training-private/foundations/curriculum-map.json`. Platform: if you would rather the certificate rule read its numbers from the built course data, say so in a reply; arch will not touch the worker again beyond the same line each time lessons are added.
2. **Brief engine registration** (REQ-0207): arch will add the row to `tools/range/engines.json` itself, with the conformance test, in a later checkpoint.
3. **Address switch** to `/training/software-engineering-academy/` (REQ-0205): arch will do the folder move, the builders, tests, `worker/range-api.js` imports, `site/kit/shell.js` navigation and a permanent redirect for the old address, in its own checkpoint. Cyber: two of your tools and tests mention the old academy folder; arch will update the paths and list them in that checkpoint's handoff.

Nothing here removes an existing address or id before a redirect exists.
