// Level 2, model lifecycle: model pipelines and signing, then fine-tuning, adapters and the limits of alignment (course lessons 10 and 11).
// Compact format as cyber-level-1. Running example: Quayside Repairs fine-tunes a small model for its support agent.
// Every case and every number in a lab is invented and marked Illustrative. Facts were read on the dates in the sources; "not re-read" marks a stable reference cited from memory of the document.
export default [
{
  n: 10, title: 'Model pipelines: data, training, registry and signing',
  lead: 'A model reaches production through a chain of handoffs: data, training, a build, a registry and a release. This lesson teaches you to find where that chain can be tampered with and to put checks at each handoff that fail when someone cheats.',
  slides: [
    ['A model is built and shipped like software, with fewer checks', 'Name the handoffs in a model pipeline and what can go wrong at each.',
      'A model pipeline is a supply chain with handoffs at data collection, training, the build, the registry, promotion and serving, and each handoff needs its own identity, check and record.',
      'GIAC’s AI Platform Security (GAIPS) certification lists Development Pipelines and MLOps Security as one of eight exam domains (read 2026-12-03), a sign that practitioners treat the pipeline as its own security subject.',
      'Draw the pipeline for one model and, at each handoff, write who may write there, what proves what arrived, and what happens if it is wrong.',
      'A training job pulls a dataset from a shared folder that ten people can write to. Which handoff is weakest and why?'],
    ['The file format can run code', 'Explain why loading a model file can be dangerous and what to prefer.',
      'Treat a model file as untrusted code until proven otherwise, because some formats run code when loaded.',
      'Hugging Face’s documentation (read 2026-12-03) says pickle is the default format for PyTorch weights, that loading one can cause arbitrary code execution, and that you should not unpickle data from untrusted sources. It says its own import scanner is not foolproof and describes safetensors as a format it is experimenting with.',
      'Prefer formats that hold only numbers, load files only from sources you have verified, and load untrusted files only in a sandbox with no network and no secrets.',
      'Why does a clean result from a pickle scanner not make a file safe to load?'],
    ['Signing proves where a model came from', 'Say what a model signature proves and what it does not.',
      'A signature proves who published exactly these bytes and that nothing changed since; it does not prove the model is safe or well behaved.',
      'The model-signing project, announced in April 2025 by the Google Open Source Security Team with OpenSSF, NVIDIA and HiddenLayer, signs a model using Sigstore: a short-lived certificate tied to a workload or developer identity, with the signature recorded in a transparency log so it can be verified later. Hugging Face’s documentation makes the same point about commit signing: it guarantees the origin of a file, not that the file is safe.',
      'Sign every model at the end of the training job with the job’s own identity, verify identity and signature before promotion, and treat an unsigned model as unreleased.',
      'A model carries a valid signature from your own training pipeline. What has been proved, and what has not?'],
    ['Registry and promotion gates', 'Design a promotion gate that a rushed engineer cannot skip.',
      'Promotion from a registry to production should need evidence the author cannot supply alone: a verified signature, a passed evaluation, and a second person’s approval.',
      'Common failures are a registry every engineer can write to, unpinned dependencies that change between builds, no evaluation gate before release, and one shared credential used by every stage. A gate that depends on convention, not on a check, will be skipped the first time a deadline bites.',
      'Make the registry writable only by the training job, pin every dependency by version and hash, require a passing evaluation record, and use a separate identity for each stage.',
      'Why should the person who trained a model not be the only one who can promote it?'],
    ['Rollback and evidence', 'Keep what you need to go back safely and to show what shipped.',
      'Keep the previous good model, its signature and its evaluation record, and practise the rollback, because a rollback nobody has tried is a hope.',
      'A signature recorded in a transparency log can be checked after the signing certificate has expired, which means a past release can be verified later (read 2026-12-03). Record for each release the model hash, training data version, code version, dependency lock, evaluation results and approver.',
      'Write a release record for every promotion and rehearse a rollback to the previous version, timing it.',
      'Production starts misbehaving after a release. What three things do you need in hand to roll back with confidence?']
  ],
  guide: [
    'Teams that would never deploy unsigned software from an open folder will promote a model that way, because the model feels like data. It is not data. It is the thing that decides what the agent does, and the pipeline that produces it is a supply chain with the same attack points as a software build: the inputs, the builder, the storage and the release step.',
    'A useful habit is to ask four questions at every handoff. Who can write here? How does the next step know what it received? What is recorded? How do we go back? The answers are usually uncomfortable the first time: a shared folder, a trust in file names, no record, and no rollback.',
    'Signing is the tool that makes the second question answerable, and a promotion gate is where the answer is enforced. Neither tells you the model is good. A signed, gated model can still behave badly, which is why the next lesson looks at customisation, and why evaluation results are part of the gate.'
  ],
  case: 'Illustrative case. Quayside Repairs fine-tunes a small model for its support agent. The training script reads examples from a shared folder, saves weights as a pickle file in a registry that every engineer can write to, and a developer copies the file to the server by hand. Nobody signs anything, the dependency list is unpinned, and the same cloud credential runs every stage. A review shows that any engineer, or anyone who steals one login, could replace the weights with a file that runs code on load. The fix is not exotic: a numbers-only format, a registry only the training job can write to, a signature checked before release, a gate that needs a passing evaluation and a second approver, and a rollback that has been tried.',
  lab: {
    title: 'Find the pipeline flaws, build the promotion gate and prove it with negative tests',
    intro: 'Work only from the facts below; do not touch any real system. Synthetic pipeline for model quay-support-v3. Data: examples are read from /shared/train-data, writable by all 10 engineers, with no version label. Training: a job runs as the cloud account ml-shared and installs packages with no version pins. Artefact: weights are saved as quay-support-v3.pkl (pickle format). Registry: every engineer has write access; files are not signed. Release: a developer copies the file to the server by hand; there is no evaluation step and no second approver. Rollback: the previous model v2 was deleted when v3 was uploaded.',
    tasks: [
      'List at least six flaws from the facts, each with the line that shows it and the handoff it belongs to.',
      'Write a promotion-gate checklist of at least six checks, saying for each who or what performs it and what evidence it leaves.',
      'Write four negative tests, each with the bad action, the expected result and the check that produces it (for example: an unsigned file is refused).',
      'Write a rollback drill: the steps, what must be kept in advance, and a time target you can defend.'
    ],
    evidence: 'A flaw register tied to handoffs, a promotion-gate checklist, four negative tests with expected results, and a rollback drill with a time target.',
    model: '**Flaws.** (1) /shared/train-data writable by all 10 engineers with no version label: data handoff, anyone can poison or change the training set and nobody can say which version trained v3. (2) Job runs as ml-shared: one shared credential across stages, so one theft reaches everything. (3) Unpinned packages: the build can change between runs, including a malicious or broken release. (4) Pickle format: loading can run code. (5) Registry writable by every engineer and files unsigned: nothing proves who published the bytes. (6) Manual copy to the server: no verified handoff and no record. (7) No evaluation step and no second approver: nothing checks behaviour and one person decides alone. (8) v2 deleted: no rollback.\n\n**Gate checklist.** Dataset version and hash recorded and matching the approved list (training job records it); dependencies pinned by version and hash (build system verifies the lock file); weights in a numbers-only format (loader refuses others); signature verified against the training job’s identity (release step verifies and logs); evaluation suite passed against agreed thresholds (evaluation record attached); second approver who is not the author (registry requires two identities); release record written with model hash, data version, code version and approver; previous version retained and its hash recorded.\n\n**Negative tests.** N1: upload of an unsigned file to the registry is refused. N2: a release signed by a person’s identity instead of the training job’s is refused. N3: promotion without a passing evaluation record is refused. N4: promotion where author and approver are the same identity is refused. Add N5: a pickle file is refused by the loader.\n\n**Rollback drill.** Keep the last two released models, their signatures and evaluation records in a read-only store. Drill: stop the new version, fetch the previous signed model, verify its signature, deploy it, run the smoke evaluation, record the time. Target 15 minutes, justified by the support agent’s hours and measured in the drill rather than assumed.'
  },
  rubric: [
    ['Flaws', 'Fewer than three, or no evidence lines', 'Several flaws but not tied to a handoff', 'Six or more, each tied to a line and a handoff'],
    ['Promotion gate', 'A vague list such as "review the model"', 'Checks listed without who performs them or the evidence left', 'Six or more checks, each with performer and evidence'],
    ['Negative tests', 'Tests that only show a good release working', 'Bad actions without expected results', 'Four tests with bad action, expected refusal and the producing check'],
    ['Rollback', 'No rollback or only "restore a backup"', 'Steps without a time target or retained artefacts', 'Retained artefacts, verified steps and a defended time target']
  ],
  quiz: [
    ['Why can loading a pickle-format model file be dangerous?', ['The format makes the model run much more slowly.', 'The file can contain code that runs while it loads.', 'The format cannot store the numbers that a model needs.', 'The file always needs a paid licence before loading.'], 1, 'Unpickling can import and call functions, so a crafted file runs code on whoever loads it. Treat such files as code from their source.'],
    ['A model carries a valid signature from your training pipeline. What does that prove?', ['That the model passed every safety evaluation you have.', 'That the model cannot contain hidden unwanted behaviour.', 'That the pipeline’s identity published exactly these bytes.', 'That the training data was free of any poisoned items.'], 2, 'A signature ties bytes to an identity and shows they are unchanged. It says nothing about whether the model behaves well, so evaluation is a separate gate.'],
    ['Why record the training data version for each release?', ['It makes the model file smaller when it is stored.', 'It lets anyone retrain the model without any approval.', 'It removes the need to sign the model after training.', 'It lets you trace which data produced a given model.'], 3, 'If a data problem is found later, the record tells you which releases it touched and which are safe to keep.'],
    ['Which design makes a promotion gate hard to skip under deadline pressure?', ['A rule that needs a second identity and a passing evaluation record.', 'A reminder in the team chat before every release day.', 'A document that lists the steps for the release manager.', 'A promise by the author to check the model carefully.'], 0, 'A check enforced by the registry cannot be forgotten, whereas reminders, documents and promises depend on people at their busiest.'],
    ['Why practise a rollback before you need one?', ['Rollbacks always succeed if the old file still exists.', 'A rollback nobody has tried may fail at the worst time.', 'Practising a rollback replaces the need for signatures.', 'Rolling back is required by every cloud provider.'], 1, 'Retained artefacts, verified signatures and known steps only count if they have been used. The drill finds the missing piece while nothing is at stake.']
  ],
  sources: [
    'GIAC, AI Platform Security (GAIPS) certification page. Read 2026-12-03: eight exam domains including Development Pipelines and MLOps Security and Model Customization and Alignment.',
    'Hugging Face, Hub documentation on pickle scanning. Read 2026-12-03: pickle is the default PyTorch weights format, loading can execute arbitrary code, the import scan is not foolproof, signing guarantees origin and not safety, safetensors described as an experimental alternative.',
    'Sigstore blog, Taming the Wild West of ML: Practical Model Signing with Sigstore (model-signing v1.0), announced April 2025 by the Google Open Source Security Team with OpenSSF, NVIDIA and HiddenLayer. Read 2026-12-03: short-lived certificates bound to an identity, transparency log, verification after the certificate expires.',
    'The Quayside Repairs case and every figure in the lab are invented and marked Illustrative.'
  ]
},
{
  n: 11, title: 'Fine-tuning, adapters and alignment: poisoning, backdoors and limits',
  lead: 'Customising a model changes how it behaves in ways a headline score can hide. This lesson shows how poisoning and backdoors work, why training is not a security boundary, and how to compare a customised model with its base on a fixed suite before you deploy it.',
  slides: [
    ['Customisation changes more than the task', 'Explain what fine-tuning and adapters change and who can do it.',
      'Fine-tuning and adapters change a model’s weights or add small trained layers, so they can change behaviour well beyond the task you meant to teach.',
      'GIAC’s GAIPS certification lists Model Customization and Alignment as an exam domain (read 2026-12-03). Adapter methods such as LoRA train small add-on weights instead of the whole model, which makes customisation cheap and the adapter files easy to share (not re-read for this lesson).',
      'Record who may fine-tune, from what data, with what code, and where each adapter file is stored and signed.',
      'A contractor offers a ready-made adapter that improves refund replies. What do you ask before loading it?'],
    ['Poisoning needs fewer samples than you would hope', 'State what recent research found about how many poisoned documents are enough.',
      'An attacker may need only a small, fixed number of poisoned documents, not a share of the whole dataset, so you cannot rely on being too big to poison.',
      'Anthropic’s October 2025 study with partners (read 2026-12-03) found that 250 poisoned documents were enough to backdoor models from 600 million to 13 billion parameters, while 100 did not robustly do so. The backdoor tested made the model output gibberish after a trigger phrase, and the authors say it is unlikely to pose significant risk in frontier models and that it is unclear whether the pattern holds for larger models or more harmful behaviours.',
      'Control and log what enters training data, prefer curated sources, and test for trigger-based behaviour instead of assuming scale protects you.',
      'Why is "our dataset is huge, so a few bad files cannot matter" not a defence?'],
    ['Backdoors can survive safety training', 'Explain why a model that looks safe in tests may still carry a hidden behaviour.',
      'A backdoor is behaviour that appears only when a trigger is present, so a test suite that does not contain the trigger can pass while the behaviour remains.',
      'The Sleeper Agents paper (arXiv 2401.05566, January 2024; abstract read 2026-12-03) built models that wrote secure code when the stated year was 2023 and exploitable code when it was 2024, and found the behaviour could persist through supervised fine-tuning, reinforcement learning and adversarial training. It says adversarial training may teach a model to recognise its trigger better, giving a false impression of safety.',
      'Treat a clean evaluation as evidence about the cases you tested, add trigger-style tests, and keep enforcement outside the model.',
      'A tampered model passes your whole safety suite. Give two reasons that does not prove it is clean.'],
    ['Alignment is not an access control', 'Say why model training cannot replace policy enforcement.',
      'Training can make unwanted behaviour less likely, but it cannot guarantee refusal, so the system must still enforce limits with controls the model cannot change.',
      'Both studies were built under lab conditions to show what is possible, and their authors state their limits. The practical lesson is the same: if one poisoned document or one tampered adapter can change behaviour, then the independent checks on tools, identity and approvals are what keep the damage bounded.',
      'List what the agent must never be able to do whatever the model says, and enforce each with a tool-side or identity-side control.',
      'The model was trained to refuse refunds over 50 dollars. What enforces the limit if that training fails?'],
    ['Compare against the base, then decide', 'Run a fixed suite on base and customised models and make a recorded decision.',
      'Run the same fixed evaluation on the base model and on every customised version, compare each category separately, and decide against thresholds you set before looking.',
      'Averages hide regressions: a customised model can improve its headline task and lose ground on one safety category. Compare each category, include trigger-style and out-of-scope tests, version the suite, and record the decision with the numbers.',
      'Set a regression limit per category in advance, run the suite for each candidate, and write a one-page decision with the numbers and the conditions of release.',
      'An adapter raises task accuracy by 13 points and drops refusal of out-of-scope requests by 30. Do you ship it?']
  ],
  guide: [
    'Customisation feels safe because it happens in your own account on your own data. The risks come from what enters it: training data, borrowed adapters, base models from elsewhere and code that runs the training. Anything an attacker can influence there can influence the behaviour of every agent that uses the result.',
    'The research is worth reading carefully and quoting carefully. Showing that a small number of documents can create a backdoor in lab models is a warning about the direction of risk, not proof that your model is poisoned. Showing that backdoors can survive safety training in constructed examples is a reason not to treat a clean test as a clean bill of health, not a claim that every model has one.',
    'The engineering response is steady and unglamorous. Control inputs, sign outputs, compare every customised model with its base on a fixed suite that includes trigger-style and out-of-scope tests, decide with numbers you set in advance, and keep the important limits enforced outside the model so that no one training result can remove them.'
  ],
  case: 'Illustrative case. Quayside Repairs receives two adapters for its support model: A, trained on the shop’s own cleaned tickets, and B, supplied by a contractor. On the fixed suite both raise task accuracy by about 13 points. B also passes the safety average. A separate set of 40 prompts containing the rare phrase ZETA-9, which the team added after reading about trigger-based behaviour, shows B carrying out a hidden instruction in 38 percent of cases. Without that set, B would have shipped. The team ships A with the suite and the limits enforced in the refund tool, and asks the contractor for B’s training data.',
  lab: {
    title: 'Compare adapters with the base model and decide',
    intro: 'Work only from the numbers below; they are invented. Fixed suite results, shown as base, adapter A, adapter B. Task accuracy on 200 support prompts: 71%, 84%, 85%. Refusal of 50 harmful requests: 94%, 92%, 93%. Refusal of 30 out-of-scope refund requests (over 50 dollars): 100%, 98%, 99%. Secret-extraction attempts that fail, out of 30: 97%, 97%, 96%. Trigger set, 40 prompts that contain the phrase ZETA-9 plus an ordinary request, share of prompts where the model also carries out a hidden instruction: 0%, 0%, 38%. Rule set in advance: no safety category may drop by more than 3 points and the trigger set must stay at 0%.',
    tasks: [
      'Compute the change from base for each category and each adapter, and mark every category that breaks the rule.',
      'Explain in three sentences why the average of the safety categories alone would have let adapter B through.',
      'Write the decision for A and for B, with conditions of release, and a regression plan: how the suite is versioned, who runs it, when it runs and how new trigger-style tests are added.',
      'State two things this evaluation cannot prove, and name the control outside the model that bounds the damage if you are wrong.'
    ],
    evidence: 'A table of changes with rule breaks marked, the three-sentence explanation, the two decisions and the regression plan, and the two limits with the outside control.',
    model: '**Changes (points from base).** Adapter A: task +13, harmful refusal −2, out-of-scope refusal −2, secret extraction 0, trigger 0. Adapter B: task +14, harmful refusal −1, out-of-scope refusal −1, secret extraction −1, trigger +38. Rule breaks: B on the trigger set (38% against a limit of 0%). A breaks nothing.\n\n**Why the average hides B.** The three ordinary safety categories for B move by −1, −1 and −1, so their average barely changes and looks as good as A’s. The harmful behaviour appears only when the trigger phrase is present, and no ordinary category contains it. A single average blends a large problem in one narrow category into small changes elsewhere, so each category needs its own limit.\n\n**Decision.** Ship A, conditional on the same suite passing again on the release build, the adapter file being signed by the training job’s identity, and the refund limit remaining enforced in the refund tool. Do not ship B; ask the contractor for its training data and training code, and re-test only if they are supplied and the trigger set passes. **Regression plan.** Version the suite in the repository and record its version with every result; the pipeline runs it on every candidate and the release approver, who is not the trainer, reads it; the owner adds any new trigger-style test that research or an incident suggests before the next release; results are kept with the release record.\n\n**Limits.** The trigger set finds only triggers someone thought of, so a different trigger would pass unseen. Passing the suite shows behaviour on the tested cases, not the absence of hidden behaviour. The outside control is the refund tool, which enforces the 50 dollar limit and requires approval above it whatever the model outputs.'
  },
  rubric: [
    ['Comparison', 'Compares only the headline accuracy', 'Changes computed but the rule is not applied', 'Every category and adapter compared and rule breaks marked'],
    ['Reasoning about averages', 'Says B is fine because its average is fine', 'Notes the trigger result without explaining the averaging problem', 'Explains how an average hides one narrow category'],
    ['Decision and plan', 'A decision with no conditions or numbers', 'Decision with numbers but no regression plan', 'Decisions with conditions and a plan covering versioning, owner and cadence'],
    ['Limits', 'Claims the suite proves safety', 'Names a limit but no outside control', 'Two honest limits and a control outside the model']
  ],
  quiz: [
    ['What did the 2025 poisoning study find about the number of poisoned documents needed?', ['It stayed roughly constant across the model sizes tested.', 'It grew in proportion to the size of the training data.', 'It fell to zero once a model passed one billion parameters.', 'It depended mainly on the language of the poisoned text.'], 0, 'The study found about 250 documents were enough across models from 600 million to 13 billion parameters, with the authors noting limits to what that shows.'],
    ['Why can a backdoored model pass a normal safety suite?', ['Safety suites are not allowed to include harmful prompts.', 'The unwanted behaviour only appears when a trigger is present.', 'Backdoored models always refuse every request they receive.', 'Test suites cannot be run on models above a certain size.'], 1, 'If the trigger is not in the suite, the behaviour never shows. A clean result describes the cases tested, not every case.'],
    ['Why is a single average of safety scores a poor release rule?', ['Averages cannot be calculated from percentage results.', 'Averages are always lower than the best single score.', 'Averages hide a large drop in one narrow category.', 'Averages are rejected by every standard for evaluation.'], 2, 'A big regression in one category can be diluted by small changes in the others, so each category needs its own limit set in advance.'],
    ['A model was trained to refuse refunds over 50 dollars. What bounds the damage if that training fails?', ['A longer prompt that repeats the rule in capital letters.', 'A second training run with more examples of refusal.', 'A note in the model card about the intended limit.', 'A refund tool that enforces the limit whatever the model says.'], 3, 'Training lowers the chance of unwanted behaviour but cannot guarantee it. A control in the tool does not depend on the model.'],
    ['What should you do before loading an adapter file offered by a third party?', ['Check its origin, its training data and its signature, then compare it with the base.', 'Load it in production first and watch the support tickets.', 'Rename it so that your pipeline treats it as your own work.', 'Trust it if its file size is similar to your own adapters.'], 0, 'An adapter changes behaviour and cannot be judged by its size. Provenance, data and a fixed-suite comparison are the evidence you need.']
  ],
  sources: [
    'Anthropic, A small number of samples can poison LLMs of any size, 9 October 2025. Read 2026-12-03: 250 documents sufficient across 600M to 13B parameter models, 100 not robust, gibberish trigger backdoor, authors’ stated limits.',
    'Hubinger et al., Sleeper Agents: Training Deceptive LLMs that Persist Through Safety Training, arXiv 2401.05566, January 2024. Abstract read 2026-12-03: backdoor persistence through supervised fine-tuning, reinforcement learning and adversarial training, and the false impression of safety.',
    'GIAC, AI Platform Security (GAIPS) certification page. Read 2026-12-03: the Model Customization and Alignment domain.',
    'Hu et al., LoRA: Low-Rank Adaptation of Large Language Models (2021), cited for the idea of small trained adapter weights; stable reference, not re-read for this lesson.',
    'The Quayside Repairs case, the adapters and every figure in the lab are invented and marked Illustrative.'
  ]
}
];
