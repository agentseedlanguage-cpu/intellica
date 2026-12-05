// Level 3, Agentic Security Architect: resilience and inference infrastructure (course lessons 9 and 11).
// Compact format: slides are [title, objective, principle, evidence, response, check]. Running example: the Quayside Repairs agent platform.
// Every case is invented and marked Illustrative. Sources carry the date they were read; "not re-read" marks a stable reference cited from memory of the document.
export default [
{
  n: 9, title: 'Resilience: quotas, breakers, idempotency and budgets',
  lead: 'A platform that fails safely is designed to, with quotas that cap demand, breakers that stop calling a failing dependency, idempotency that makes a repeated request harmless and budgets that cap spend. This lesson teaches each control, the trade each one makes, and how to prove the design with a seeded simulation before an incident does it for you.',
  slides: [
    ['Resilience is a security property', 'Explain why availability and cost control are part of agent security.',
      'Treat unbounded demand and unbounded spend as security failures, because an attacker, a bug or a loop can each cause a denial of service or a denial of wallet.',
      'The OWASP Top 10 for LLM Applications 2025 lists Unbounded Consumption as LLM10 (not re-read) and the agentic list names Cascading Failures as ASI08 (read 2026-12-04). Both say the same thing: when nothing limits consumption, one fault or one hostile input can exhaust capacity or budget.',
      'Write the availability and cost limits for the platform as requirements, with numbers, next to the confidentiality ones.',
      'A hostile input makes an agent call a tool in a loop for an hour. Which two of confidentiality, integrity and availability are at risk, and what else?'],
    ['Quotas and shedding: say no early', 'Describe how limits on demand protect the rest of the platform.',
      'Limit each caller and each tenant before the shared resource is full, and refuse the excess quickly, because a refused request is cheap and a queued request is expensive.',
      'A quota caps requests per caller in a period. A bounded queue turns away work once it is full instead of letting it wait without end. In the Range lab in this lesson a longer queue lets work wait until the client has given up, so the platform serves answers nobody reads (inference, with the lab).',
      'Set a quota per tenant and per agent, a bounded queue per tier, and decide what a refused caller is told.',
      'A shared tool has a queue that holds 5,000 requests. Why is that worse than a queue of 50?'],
    ['Breakers, timeouts and retries', 'Combine timeouts, retries and breakers so they help rather than harm.',
      'Give every call a timeout, retry rarely with growing delay, and open a breaker after repeated failures, because retries without a breaker add load exactly when a dependency is weakest.',
      'The circuit breaker pattern, popularised by Michael Nygard’s book Release It! (not re-read), stops calls to a failing dependency for a period and then tests it. Timeouts should be shorter than the caller’s own deadline. In the lab, three retries with no breaker produce more failures than none during a slowdown (inference, with the lab).',
      'Set the timeout below the caller’s deadline, cap retries at two, double the delay and add a breaker with a recovery period.',
      'A caller waits 30 seconds for a tool whose normal reply takes 1 second. What is wrong with that timeout?'],
    ['Idempotency and cancellation', 'Make repeated and abandoned requests harmless.',
      'Give every state-changing call a unique key so that a repeat does the same thing once, and cancel work when its caller has gone, because retries and timeouts both create duplicates and orphans.',
      'An idempotency key on a refund means that a retried request returns the first result instead of paying twice. Cancelling abandoned work frees capacity: in the lab, dropping requests whose caller has given up cuts wasted work sharply (inference, with the lab). Payment providers document idempotency keys for this reason (not re-read).',
      'Require an idempotency key on every write tool, store results for a window, and make workers check whether the caller is still waiting.',
      'A retry of a timed-out refund arrives. What should the refund tool return if the first one succeeded?'],
    ['Budgets and proof', 'Cap the cost of a task and prove the design with seeded tests.',
      'Cap calls, depth and money per task, then prove the whole design against a repeatable fault with a pass threshold, because a design you have not tested under failure is a guess.',
      'The Range lab in this level runs a simulated agent platform with a seed, so the same design gives the same numbers every time. Each learner gets a variant of the workload, and a receipt records the inputs and results so a reviewer can re-run it. It models queues, retries, breakers and cost, not a real provider (inference, from the lab text).',
      'Set the per-task cost ceiling and test it: run the baseline, then the changed condition, and keep one design that passes both.',
      'Why can a passing simulation not prove that production will survive?']
  ],
  guide: [
    'Resilience controls make trades, and good architects name them. A quota protects the platform and refuses some legitimate users. A breaker stops a retry storm and returns errors for a while. A fallback keeps answers flowing and some answers are stale or queued. A cost ceiling stops runaway spend and sometimes cuts a task short. None of these is free, which is why they need numbers and an owner who accepted the price.',
    'The same dependency can be protected in several complementary ways, and the combinations matter. Retries help against brief glitches and hurt against sustained slowness, so they must come with a breaker. Large queues smooth short bursts and make long outages worse, because they hold work that will time out. A short timeout frees capacity quickly but may cut off a slow, legitimate request. The design is the set of values, not any one of them.',
    'Test with a fault, a workload and a threshold. Without a fault you learn nothing about failure. Without a workload you learn nothing about load. Without a threshold you cannot say whether you passed. The lab encodes all three: a seeded traffic spike, a tool that slows eightfold for a minute, and numbers for failed requests, delay, wasted work and cost. Repeating a run with the same seed gives the same result, which is what lets someone else check your claim.'
  ],
  case: 'Illustrative case. Quayside Repairs’ refund platform handles about 20 requests a second. A supplier tool slows during a promotion and the platform’s default design, with generous queues and three retries on every call, fails 31 percent of requests and spends 38 percent of its work on requests nobody is waiting for. Mira runs the same scenario in the Range lab with seed 4. Adding capacity alone passes the traffic spike and breaks the cost ceiling. Adding capacity and retries makes the slow-tool run worse. A design with a short queue, a breaker, a 2-second tool timeout, cancel-on-abandon and a queue-to-human fallback passes both runs. She records the receipt in the dossier and states what the fallback costs in delayed refunds.',
  lab: {
    title: 'Design a resilient agent platform and prove it with the Range lab',
    intro: 'Open the Range lab (course/lab/cascade/). It simulates the Quayside agent platform: a gateway, an agent tier, a tool tier and a ledger. Everything is invented and the numbers are in made-up units. Use your own seed, keep the baseline spike and the changed condition, and download your receipts. The lab is a model and does not predict a real system.',
    tasks: [
      'Run the default design on the baseline spike and record which scenarios fail and which tier failed first.',
      'Change the design one control at a time and record each change, its cost and what it fixed or broke, until one design passes the spike and the changed condition on your seed.',
      'Write a decision table with at least five rows starting | D1 |, one per control you changed, with columns control, setting, effect on the numbers and the price you paid.',
      'Name the trade you accepted (for example delayed refunds or stale answers), a measurable trigger that would make you revisit the design, and what the simulation cannot prove.'
    ],
    evidence: 'The failing baseline numbers, a log of changes with results, a decision table with at least five rows starting | D1 |, and your downloaded receipt with the seed.',
    model: '**Baseline.** Default design: spike run fails S2 (errors) at about 30 percent, p95 above target, the agent tier shows the longest waiting line because it holds gateway slots while it waits for the tool tier. Changed condition fails worse.\n\n**Changes (one at a time).** Added a cache-like read path: small gain. Added agent replicas: spike passes errors but cost ceiling breaks. Added retries with no breaker: the slow-tool run fails more. Added breaker, 2 second tool timeout, cancel-on-abandon and a human-queue fallback: both runs pass on seed 4 and nine further seeds.\n\n**Decision table.** | D1 | queue length | 40 at each tier | cuts wasted work, turns some requests away early | slightly more refusals under spike | | D2 | tool timeout | 2 seconds | frees agent slots in the slow-tool run | some slow but valid calls are cut | | D3 | breaker | opens after 5 failures for 5 seconds | stops the retry storm | a few seconds of fast errors per trip | | D4 | cancel on abandon | on | wasted work falls from about 38 percent to under 10 percent | none measurable | | D5 | human-queue fallback | on | failures fall under 2 percent during the slow tool | about one answer in five is delayed until a person acts |.\n\n**Trade and trigger.** Accepted: roughly one refund in five is delayed during a tool slowdown. Revisit if more than 25 percent of refunds queue for over 10 minutes, or if the tool’s normal response time doubles. Not proven: real network behaviour, provider limits and correlated outages.'
  },
  rubric: [
    ['Baseline evidence', 'Says the design failed', 'Reports failures but not which tier failed first', 'Names the failing scenarios and the tier that failed first, with numbers from the run'],
    ['Iteration', 'Changes many controls at once', 'Changes controls one at a time but does not record the result', 'Each change logged with its effect and its cost'],
    ['Decision table', 'A list of settings', 'Settings with effects but no price', 'At least five rows with setting, effect and the price paid'],
    ['Limits of proof', 'Says the design is proven', 'Names a trade but no trigger', 'Names the trade, a measurable revisit trigger and what the model cannot show']
  ],
  quiz: [
    ['Why can a very long queue make an outage worse?',
      ['It uses more electricity, and the extra cost is what slows the platform down.', 'It breaks the retry counter, so retries are no longer capped during the outage.', 'It holds work that will time out, so the platform serves answers nobody is waiting for.', 'It stops the circuit breaker from opening, because the queue never reports a failure.'], 2,
      'Work that waits longer than the client will wait is wasted. A short queue refuses early, which is cheap, and keeps capacity for requests that can still succeed.'],
    ['What must accompany retries so they do not deepen a slowdown?',
      ['A circuit breaker and capped, delayed retries.', 'A longer queue and a larger timeout than the caller’s own deadline.', 'A second model that checks each retry before it is sent to the tool.', 'A bigger pool of agent workers, so the extra load is spread over more slots.'], 0,
      'Retries add load when a dependency is weakest. A breaker stops the calls for a period, and a cap with growing delay limits the extra load.'],
    ['What does an idempotency key let a refund tool do when a request is retried?',
      ['Pay a second time, because the first attempt’s outcome is unknown.', 'Return the first result instead of paying again.', 'Reject every retry, since a retry shows the caller does not trust the result.', 'Refuse the first request, so that only retried requests are carried out.'], 1,
      'The key identifies the request. A repeat finds the earlier result and returns it, so the refund happens once.'],
    ['A tool normally replies in 1 second. A caller waits 30 seconds. What is the problem?',
      ['The timeout is too short, so valid calls are cut off before they can finish.', 'Timeouts are unnecessary for tools, because the tool enforces its own limits.', 'The caller should have used a quota instead, since quotas replace timeouts.', 'The long timeout holds capacity for a long time during a slowdown and hides the failure.'], 3,
      'The timeout should be a small multiple of normal time and below the caller’s own deadline so capacity is released quickly.'],
    ['Why can a passing run in the Range lab not prove a production system is safe?',
      ['It is an abstraction of queues, retries and breakers, not of real networks, providers or correlated outages.', 'The lab is too slow to model a full production workload.', 'Receipts cannot be downloaded, so a reviewer cannot check what was run.', 'The seed changes every time, so no two runs can be compared.'], 0,
      'A pass shows your reasoning holds in the model. Real systems have behaviour the model does not include, so production needs its own tests and limits.']
  ],
  sources: [
    'OWASP, Top 10 for Agentic Applications 2026 (genai.owasp.org). Read 2026-12-04: ASI08 Cascading Failures.',
    'OWASP, Top 10 for LLM Applications 2025, LLM10 Unbounded Consumption. Not re-read.',
    'Circuit breaker pattern: Michael Nygard, Release It! (Pragmatic Bookshelf). Idempotency keys: payment provider API documentation. Both cited from memory of the documents and not re-read.',
    'The Range lab models queues, retries, breakers and cost in invented units using the shared engine (site/training/architecture-academy/range/engine.mjs); it cannot predict a real system. The reported effects are those the lab produces in testing and are labelled inference.',
    'The Quayside Repairs case, Mira and all figures are invented and marked Illustrative.'
  ]
},
{
  n: 11, title: 'Inference, serving and AI infrastructure hardening',
  lead: 'Serving a model is running a service that holds weights, takes untrusted input and often holds credentials. This lesson turns the cloud and isolation lessons into a hardening baseline for inference: where the model runs, what it can reach, how artefacts and secrets are handled, what is logged and how you prove the baseline is still true next month.',
  slides: [
    ['The inference service is a production service', 'Apply ordinary service hardening to model serving.',
      'Treat the inference endpoint as an internet-facing service that holds valuable weights and takes untrusted input, and harden it as you would any such service, then add what is special about models.',
      'Model weights are valuable artefacts, prompts and completions may hold sensitive data, and serving stacks are software with their own vulnerabilities. NIST’s preliminary draft Cyber AI Profile (NIST IR 8596, initial preliminary draft published 2025-12-16, read 2026-12-04) names Securing AI System Components as one of three focus areas, which includes the infrastructure that runs models.',
      'Write the inference service’s threat list: weight theft, input abuse, data leakage through logs, vulnerable serving software and credential exposure.',
      'Which of those five does a public endpoint with no authentication make easiest?'],
    ['Isolate where the model runs', 'Choose network and runtime isolation for serving.',
      'Place inference in its own network segment with deny-by-default rules in both directions, and run it with the fewest privileges, because a model server that can reach the internet or the ledger is a pivot point.',
      'Allow only the gateway to reach the inference endpoint, and allow the endpoint to reach only what it needs, usually nothing else. If a tool call or retrieval happens, it belongs in another plane. Run the service as a non-root user in a container with a read-only filesystem where possible and resource limits (inference, consistent with the isolation lesson in this level).',
      'Write the allowed flows into and out of the inference segment and block everything else, including outbound internet.',
      'Why should the inference segment have no outbound internet access?'],
    ['Protect the artefacts and the secrets', 'Handle weights, images and credentials safely on the serving path.',
      'Verify what you deploy and keep secrets out of the image and the prompt, because the artefacts and credentials on the serving path are what an intruder wants.',
      'Deploy only signed images and model artefacts whose digests you record, as the pipeline lesson in an earlier level describes. Keep credentials in a secrets manager with short lifetimes and never in the system prompt, where a prompt-injection or leak exposes them. Encrypt weights at rest and restrict who may read them (inference).',
      'List every secret the serving path holds, move each to a secrets manager, rotate on a schedule and test that none appears in prompts or logs.',
      'A credential is pasted into the system prompt "so the agent can call the tool". What is the risk?'],
    ['Limit what a request can do to the service', 'Bound input size, cost and concurrency per caller.',
      'Cap input size, output length, concurrency and spend per caller at the gateway, because a single oversized or repeated request can exhaust a service that costs money per token.',
      'Set a maximum prompt size and output length, a rate limit per tenant and a per-request time limit. This ties to the resilience lesson: the same limits that stop a loop stop a deliberate abuse. Log refusals so you can see the abuse (inference).',
      'Write the limits as numbers and test each by sending a request just over it.',
      'A caller sends prompts of 2 million tokens. Which control should refuse them, and where?'],
    ['Logging, versions and drift', 'Keep a baseline you can prove and detect when it changes.',
      'Record what runs, with versions and digests, and compare it regularly with the approved baseline, because infrastructure drifts and unlogged change is unreviewed change.',
      'Keep an inventory of model versions, serving software versions, images and configuration with owners and dates. Log access to weights and administrative actions, log prompts and completions only to the extent your privacy rules allow (see the privacy lesson in the application level), and diff the running state against the baseline on a schedule (inference).',
      'Write the baseline as a checklist with an expected value for each item and a scheduled check that reports differences.',
      'The running image digest differs from the one recorded at approval. What should the check do?']
  ],
  guide: [
    'Hardening inference is mostly ordinary good practice applied to a new kind of service. The unusual points are the value of the weights, the sensitivity of the prompts, and the way credentials are tempted into prompts. If a team already hardens its services well, the work is to put the model on that path rather than treat it as a special case that bypasses the controls.',
    'A useful test of a serving design is to ask what a compromised model server could reach. If the answer is the internet, the ledger and the secrets store, the design has made one process the key to everything. Isolation is the answer: each plane has its own segment, its own identity and its own limits, so that compromise of one is a contained event.',
    'A baseline is only useful if it is checked. Keep it short, specific and testable, such as image digest, outbound rules, user the process runs as, maximum prompt size and secret locations. Run the comparison on a schedule and treat a difference as an incident until someone explains it. Honest baselines show where you are, not where you hope to be.'
  ],
  case: 'Illustrative case. Quayside Repairs runs an open-weight model on a rented GPU server. Mira reviews the setup against a checklist. The inference port is reachable from the whole office network, the server can reach the internet, the tool API key is written into the system prompt, the container runs as root, there is no maximum prompt size and the running image has no recorded digest. None of these has caused harm yet. She puts the server in its own segment reachable only from the gateway, blocks outbound traffic, moves the key to a secrets manager, runs the container as a non-root user, sets limits of 8,000 input tokens and 2,000 output tokens per request, records the digest, and schedules a weekly diff. The first diff finds an image update nobody had approved.',
  lab: {
    title: 'Write the inference hardening baseline and its checks',
    intro: 'Use the model serving setup of your platform, or the Quayside one: a model on a rented server behind a gateway. This is a configuration-level design and check list. You do not scan or test any system you do not own.',
    tasks: [
      'List what the inference service holds and takes in (weights, secrets, prompts, logs) and the five threats from the lesson, with one sentence each on how they would apply.',
      'Write the allowed network flows into and out of the inference segment, and the runtime settings (user, filesystem, resource limits).',
      'Write the baseline as a table of at least eight rows starting | I1 |, with columns item, expected value, how it is checked and how often.',
      'Describe what happens when a check finds a difference: who is told, how fast, and what is done with the finding.'
    ],
    evidence: 'An asset and threat list, allowed flows and runtime settings, a baseline table with at least eight rows starting | I1 |, and a difference-handling note.',
    model: '**Holds and takes in.** Weights (valuable, encrypted at rest), a tool API key (secret), prompts and completions (may hold customer data), logs. Threats: weight theft by anyone who can read the volume, input abuse by oversized or repeated requests, data leakage through logs, a vulnerable serving library, credential exposure through the prompt.\n\n**Flows.** In: gateway to inference port 8443 only, with mutual TLS. Out: none to the internet; the only allowed outbound is to the internal metrics collector. Runtime: non-root user, read-only filesystem except a temporary directory, memory and GPU limits, no privileged mode.\n\n**Baseline.** | I1 | image digest | sha256 recorded at approval | compare running digest with the approved list | daily | | I2 | inbound rules | gateway only | read firewall rules and compare | daily | | I3 | outbound rules | metrics collector only | test a connection to the internet from the host and expect failure | weekly | | I4 | process user | non-root | read the container spec | daily | | I5 | maximum input tokens | 8,000 | send 8,001 tokens and expect refusal | on each release | | I6 | maximum output tokens | 2,000 | request 2,001 and expect truncation | on each release | | I7 | secrets in prompts | none | search recent prompts and logs for the key pattern | weekly | | I8 | weight access | named service identity only | list who can read the volume | weekly |.\n\n**On a difference.** The scheduled check pages the on-call platform lead within 15 minutes, the service is held at its current state, the finding is recorded with the diff, and the change is either approved and added to the baseline or reverted within one working day.'
  },
  rubric: [
    ['Assets and threats', 'Lists the model only', 'Lists assets but not how each threat applies', 'Assets and five threats each tied to this setup'],
    ['Isolation', 'Allows broad access for convenience', 'Segment named but outbound traffic not addressed', 'Inbound and outbound flows named and runtime privileges reduced'],
    ['Baseline', 'A list of good intentions', 'Items without expected values or checks', 'Eight items each with an expected value, a check and a frequency'],
    ['Drift handling', 'Fix it when someone notices', 'Reports differences but names no owner or time', 'Owner, time to respond and the rule for approving or reverting a change']
  ],
  quiz: [
    ['Why should the inference segment have no outbound internet access?',
      ['Outbound traffic would slow the model, because inference needs the whole network.', 'Weights cannot be downloaded from the internet, so the server never needs outbound.', 'The gateway requires an outbound path before it will accept responses from the server.', 'A compromised or manipulated server could otherwise send data out or fetch tools.'], 3,
      'Blocking outbound traffic limits what a compromised process can do and removes an easy route for data to leave.'],
    ['A credential is placed in the system prompt so the agent can call a tool. What is the main risk?',
      ['The prompt becomes too long, which makes the model drop its other instructions.', 'The tool will stop working, because credentials in prompts are rejected by tools.', 'A prompt leak or injection can expose the credential.', 'The model will forget the credential, so the tool call fails at the worst time.'], 2,
      'Prompts can be leaked or extracted. Credentials belong in a secrets manager and reach the tool through the gateway.'],
    ['Which control refuses a 2-million-token prompt, and where?',
      ['A per-request size limit at the gateway before the request reaches inference.', 'A cache in the model plane that stores large prompts for later reuse.', 'A reviewer’s approval after the response, which checks the size of what was served.', 'A longer timeout on the inference service so that big prompts can finish.'], 0,
      'Limits on input size, output length, concurrency and spend belong at the gateway so oversized requests never consume inference capacity.'],
    ['The running image digest differs from the approved one. What should a scheduled check do?',
      ['Ignore it if the service is healthy, since a healthy service is the goal.', 'Report the difference quickly to an owner, hold the state and require approval or reversal.', 'Restart the service so that it reloads the approved image on its own.', 'Delete the old image, so there is only one version left to compare with.'], 1,
      'A difference from the baseline is unreviewed change. It is treated as an incident until explained, then approved into the baseline or reverted.'],
    ['What is the best test that an inference baseline item is real?',
      ['The item is written in the baseline document and signed by the platform lead.', 'The vendor’s documentation mentions it, and the vendor is a trusted source.', 'A scheduled check compares the running state with the expected value and reports differences.', 'The team agrees it is important and reviews it at the next planning meeting.'], 2,
      'A baseline is only evidence when something checks it on a schedule. Expected value, check and frequency make each item testable.']
  ],
  sources: [
    'NIST, Cybersecurity Framework Profile for Artificial Intelligence (Cyber AI Profile), NIST IR 8596, Initial Preliminary Draft, published 2025-12-16. Read 2026-12-04: comments closed 2026-01-30; three focus areas: Securing AI System Components (Secure), Conducting AI-Enabled Cyber Defense (Defend) and Thwarting AI-enabled Cyber Attacks (Thwart). It is a draft and may change.',
    'Hardening practice for serving (segmentation, non-root containers, secrets managers, drift checks) is long-standing guidance; its application to inference here is this course’s working method, labelled inference. No vendor benchmark is cited.',
    'The Quayside Repairs case, Mira and all figures are invented and marked Illustrative.'
  ]
}
];
