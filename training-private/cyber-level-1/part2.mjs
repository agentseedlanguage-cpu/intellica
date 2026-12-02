// Level 1, identity, cryptography and vulnerabilities (course lessons 6 to 8).
// Compact format as part1.mjs. Cases are invented and marked Illustrative. Facts read on 2026-12-01 are named in the sources.
export default [
{
  n: 6, title: 'Identity and access: who is acting, and what may they do',
  lead: 'Almost every security decision is a question about who is acting and what they may do. This lesson separates proving who you are from deciding what you may do, and shows why an agent is a principal that needs its own identity.',
  slides: [
    ['Who is acting, and as whom', 'Separate identity, authentication and authorisation.',
      'Identity is who or what is acting, authentication is the proof of it, and authorisation is the decision about what it may do; mixing them up causes most access mistakes.',
      'NIST SP 800-63-4, Digital Identity Guidelines (final, 31 July 2025, read 2026-12-01), treats identity proofing, authentication and federation as separate parts. A principal can be a person, a service account, a workload or an agent, and every action should trace to one of them.',
      'For each action in your system, write the principal, how it proved itself and what rule allowed the action.',
      'A refund is issued by the support agent on behalf of a customer. Which principal should the log name, and why not just the customer?'],
    ['Authentication: passwords, factors and phishing resistance', 'Apply current guidance on passwords and multifactor authentication.',
      'Make passwords long, check them against known-bad lists, add a second factor, and use phishing-resistant methods for anyone with real power.',
      'NIST SP 800-63B-4 (read 2026-12-01) requires at least 15 characters for a password used alone and 8 when it is only one factor among several. It bars composition rules and forced periodic changes unless a compromise is suspected, and requires a check against a blocklist of known or compromised passwords. Passwords, one-time codes and out-of-band codes are not phishing resistant. Assurance level 2 must offer a phishing-resistant option and level 3 requires a cryptographic authenticator with a non-exportable private key.',
      'Use passkeys or security keys for administrators, turn on multifactor everywhere else, and stop forcing symbol rules and regular resets.',
      'A policy demands a symbol, a number and a new password every 60 days. Which parts of that does current NIST guidance advise against?'],
    ['Authorisation: least privilege and deny by default', 'Build and read a permission matrix.',
      'Grant each principal only the actions it needs, deny everything else, and review the grants on a schedule.',
      'Microsoft’s shared responsibility page (read 2026-12-01) says customers always manage user accounts and access controls, including role-based access control, multifactor authentication and conditional access. A permission matrix lists principals across the top and actions down the side so that gaps and excess are visible at a glance.',
      'Write the matrix first, mark every cell allow or deny, and for each allow ask what breaks if it is removed. Keep a separate account for administrative work.',
      'One shared account can read, refund and export. What goes wrong when it is stolen, and how do you split it?'],
    ['Sessions, tokens and service identities', 'Explain why a token must be treated like a password.',
      'Anyone who holds a bearer token can use it, so keep tokens short-lived, narrow and out of addresses and logs.',
      'The OAuth 2.0 bearer token specification (RFC 6750) states that any party in possession of a bearer token can use it, so tokens need protection in storage and transit (stable reference, not re-read). Service accounts and API keys are tokens that live for years unless someone rotates them, which is why they appear in so many breaches.',
      'Issue short-lived tokens limited to one audience and purpose, rotate long-lived keys on a schedule, and never put a token in a web address.',
      'A service key was created in 2022 and has never changed. Name two risks and the fix for each.'],
    ['An agent is a principal too', 'Give an agent its own identity and keep the human in the record.',
      'An agent should act under its own limited identity on behalf of a named person, so both appear in the record and neither borrows the other’s power.',
      'OWASP’s Top 10 for agentic applications lists Identity and Privilege Abuse among its risks (ASI03). An agent that uses a shared administrator token cannot be told apart from a person, cannot be limited, and cannot be switched off without breaking everything else.',
      'Create a separate low-privilege identity for each agent and tool, record the person it acts for, and make revoking it a one-step action.',
      'Why is it a problem if the support agent and the finance export job use the same service token?']
  ],
  guide: [
    'Identity feels abstract until you notice that every log line, every permission and every incident report is built on it. Who did this? As whom? With what right? A system that cannot answer those three questions cannot be investigated or controlled. Getting identity right is the cheapest way to improve almost everything else.',
    'Keep proof and permission apart in your head. Authentication proves who is acting, and the best advice today is simple: long passwords checked against known-bad lists, a second factor everywhere, and phishing-resistant keys for people who can do real damage. Authorisation decides what that principal may do, and its best advice is also simple: deny by default, grant narrowly, and write the grants down in a matrix you can read.',
    'Agents make this practical. An agent is a new kind of principal that can be tricked by text it reads. If it shares a person’s account or an administrator’s token, a trick becomes a breach. If it has its own narrow identity, a trick is limited to what that identity can do, and you can turn it off without turning off anyone else.'
  ],
  case: 'Illustrative case. Quayside Repairs lets its support agent act through one shared account called helpdesk-admin, which can read customers, issue refunds and export the customer list. A staff member pastes a link into a chat, a hidden instruction is read by the agent, and the export runs. The log says helpdesk-admin did it, which is true and useless: it could have been the agent, a person or a stolen key. After the incident the shop splits the account into three identities, each with its own limits, and records which person each acts for.',
  lab: {
    title: 'Build a permission matrix and test it with negative cases',
    intro: 'Synthetic system. Principals: customer, support staff, owner, support agent, refund service, finance export job. Actions: read a customer record, draft a reply, refund up to 50 dollars, refund over 50 dollars, export the customer list, change the refund limit. Current state: everything except changing the limit is available through the shared helpdesk-admin account that the support agent, the refund service and the export job all use; the owner can do everything. You can try your matrix in the free Permission matrix tester.',
    tasks: [
      'Write a matrix of the six principals against the six actions, marking each cell allow or deny, with a one-line reason for every allow.',
      'Write six negative tests, each naming a principal that must be denied an action, and three utility tests for things that must still work.',
      'Describe how to split helpdesk-admin into separate identities and what each can do.',
      'Write the authentication rule for the owner and for staff in two sentences each, citing a specific current rule.'
    ],
    evidence: 'The matrix with reasons, six negative tests and three utility tests, the identity split, and the two authentication rules.',
    model: '**Matrix (allow only).** Customer: read own record, draft nothing. Support staff: read, draft, refund up to 50. Owner: read, refund over 50, export, change the limit (each with an approval record). Support agent: read, draft, refund up to 50 with a limit check. Refund service: refund up to 50 and over 50 only with an owner approval token. Export job: export, nothing else. Everything else is deny.\n\n**Negative tests.** Agent exports the list: denied. Agent changes the limit: denied. Customer refunds: denied. Export job refunds: denied. Staff exports: denied. Agent refunds 51: denied or held for approval.\n\n**Utility tests.** Agent drafts a reply: allowed. Staff refunds 20: allowed. Owner exports with approval: allowed.\n\n**Split.** Three identities with separate keys: agent-support, refund-service and export-job, each carrying the person it acts for. Revoking one leaves the others working.\n\n**Authentication.** Owner and administrators: phishing-resistant passkey or security key. Staff: multifactor with a password of at least 8 characters checked against a blocklist, no forced rotation unless a compromise is suspected.'
  },
  rubric: [
    ['Matrix', 'Blank or everything allowed', 'Matrix complete but no reasons', 'Every cell marked and every allow justified'],
    ['Tests', 'No negative tests', 'Negative tests with no utility tests', 'Six negative and three utility tests that match the matrix'],
    ['Identity split', 'Shared account kept', 'Split described, limits unclear', 'Separate identities with limits and the person each acts for'],
    ['Authentication rule', 'Generic advice', 'Rule given without current guidance', 'Specific rules for owner and staff drawn from current guidance']
  ],
  quiz: [
    ['Which statement correctly separates authentication from authorisation?', ['Authentication proves who acts, and authorisation decides what they may do.', 'Authentication decides what is allowed, and authorisation proves who acts.', 'Both mean checking a password at the start of a session.', 'Authorisation is only needed for administrators.'], 0, 'Proof of identity and the decision about permission are separate steps, and an access mistake often comes from treating one as the other.'],
    ['Under current NIST guidance on passwords, which policy is best?', ['15 or more characters when used alone, plus a blocklist.', 'Eight characters with a symbol, changed every 60 days.', 'Any length, provided it ends with a number.', 'A secret question to use when the password is forgotten.'], 0, 'NIST SP 800-63B-4 asks for 15 characters when a password stands alone, a blocklist check, and no forced composition or periodic change.'],
    ['Which authentication method is phishing resistant?', ['A code sent to the phone by text message.', 'A passkey or security key bound to the site.', 'A six-digit code from an authenticator app.', 'A password that is much longer than usual.'], 1, 'Passwords and one-time codes can be typed into a fake site. A key bound to the real site will not respond to a look-alike.'],
    ['Why should an agent have its own identity instead of using a person’s account?', ['It lets the agent sign in without any extra checks.', 'It makes the agent noticeably faster on long tasks.', 'It limits a tricked agent and can be switched off alone.', 'It means the person no longer needs to log in at all.'], 2, 'A separate narrow identity bounds the damage, appears separately in logs, and can be revoked without affecting people or other systems.'],
    ['A service key created years ago has never been rotated. Which risk does this raise?', ['The key may be too short to type.', 'The key will be refused by newer systems.', 'The key uses more storage than a new one.', 'A leaked key stays useful for a long time.'], 3, 'Long-lived credentials give an attacker a long window. Short lifetimes and scheduled rotation reduce how long a leak stays useful.']
  ],
  sources: [
    'NIST SP 800-63-4, Digital Identity Guidelines, final 31 July 2025. Metadata and scope read 2026-12-01.',
    'NIST SP 800-63B-4, Authentication and Authenticator Management. Password length, composition, rotation, blocklist and phishing-resistance requirements read 2026-12-01 (section 3.1.1 and the assurance level sections).',
    'Microsoft Learn, Shared responsibility in the cloud. Read 2026-12-01: customers always manage accounts and access controls.',
    'IETF RFC 6750, OAuth 2.0 Bearer Token Usage; OWASP Top 10 for Agentic Applications, ASI03. Stable references cited without re-reading.'
  ]
},
{
  n: 7, title: 'Cryptography, certificates and secrets essentials',
  lead: 'Hashes, encryption, signatures and certificates look alike and do different jobs. This lesson separates them, shows how certificate trust works, and teaches the habits that keep secrets from leaking.',
  slides: [
    ['Four tools that look alike', 'Tell a hash, encryption, a signature and a message authentication code apart.',
      'A hash fingerprints data, encryption hides it, a signature proves who made it and that it did not change, and a message authentication code proves a shared-secret holder made it.',
      'SHA-256 is specified in FIPS 180-4 and AES in FIPS 197 (stable references, not re-read). A hash cannot be reversed, so it is not encryption. A signature is made with a private key and checked with a public one. Encryption needs a key to read the data back.',
      'For each protection you need, name the property (secrecy, integrity, authenticity) and pick the tool that gives it. Use well-reviewed libraries and never write your own.',
      'A download page publishes a file’s SHA-256 hash next to the link. What does matching it prove, and what does it not prove?'],
    ['Keys: the secret that matters', 'Describe the life of a key.',
      'The algorithms are public and strong, so the security of a system is the security of its keys.',
      'NIST SP 800-57 Part 1 Revision 5 (May 2020) describes key management through generation, storage, use, rotation, revocation and destruction (not re-read). Keys belong in a key management service or hardware module, one key per purpose, with access limited and logged.',
      'Keep a register of every key with its purpose, location, owner and rotation date. Never store keys beside the data they protect.',
      'A single key encrypts backups, signs releases and protects the database. Why is that a problem?'],
    ['Certificates and chains of trust', 'Check a certificate chain by hand.',
      'A certificate binds a name to a public key, and you trust it only if a chain of signatures leads to an authority you trust and every link is valid for the name and date.',
      'A client checks that the name matches, the dates are valid, the signature chain reaches a trusted root and the certificate has not been revoked. Lifetimes are shrinking: the CA/Browser Forum’s ballot SC-081v3 (read 2026-12-01) takes the maximum from 398 days to 47 days between March 2026 and March 2029.',
      'Automate renewal with a standard protocol, alert before expiry, and treat every certificate error as a stop sign, not an inconvenience.',
      'A certificate is valid and chains correctly but was issued for payments.example and you connected to pay.example. What do you conclude?'],
    ['Secrets: where they leak', 'List the usual places a secret escapes.',
      'Secrets leak through code, configuration, logs, web addresses and chat, so assume any secret that has been committed or pasted is public and replace it.',
      'Keys appear in source repositories, environment files, error messages and screenshots. Removing a secret from a file does not remove it from the repository history, and copies may already exist. Scanners can search a repository and its history for key patterns.',
      'Scan repositories and history, keep secrets in a secret store, hand out short-lived credentials, and on exposure revoke first, then replace, then investigate.',
      'A key was committed and removed within ten minutes. Is it safe to keep using, and why or why not?'],
    ['The quantum timeline and crypto agility', 'Explain what changes for current public-key cryptography and what to do about it.',
      'Today’s widely used public-key algorithms are scheduled to be retired, so design systems so that an algorithm can be swapped.',
      'NIST published its first post-quantum standards in August 2024 (FIPS 203, 204 and 205, not re-read). NIST IR 8547, approved 21 October 2026 (read 2026-12-01), says quantum-vulnerable signature algorithms such as RSA, ECDSA and EdDSA will be deprecated after 2030 and disallowed after 2035, and applies the same dates to quantum-vulnerable key establishment.',
      'List every place you use public-key cryptography, note the algorithm, and make sure each can be changed by configuration rather than a rebuild.',
      'Why list where RSA and elliptic-curve algorithms are used today, even though the deadline is years away?']
  ],
  guide: [
    'Cryptography can feel like mathematics, but at this level it is a set of tools with clear jobs. A hash is a fingerprint. Encryption hides data from people without the key. A signature shows who made something and that it has not changed. A certificate links a name to a public key so you can check a signature or open an encrypted connection to the right party.',
    'Two rules cover most mistakes. Never invent your own scheme, because well-reviewed libraries exist for every common job. And protect keys, because the algorithms are strong and the keys are where systems fail. Most real incidents involve a key in the wrong place, a certificate that expired, or a check that was switched off.',
    'Agents lean on all of this. Tools are called over encrypted connections, releases are signed, and credentials are passed around constantly. A tricked agent that can read a secret can send it anywhere it can reach, so keeping secrets out of its context, and out of logs, is part of securing it.'
  ],
  case: 'Illustrative case. Quayside Repairs downloads a reporting tool and compares its published hash with the file’s hash. They differ by one character, so the shop does not install it. Later a developer finds a payment test key in an old commit. The shop assumes the key is public, revokes it, issues a new one, redeploys the service, then checks the logs for use of the old key. The same week a monitoring alert warns that the refund service’s certificate expires in six days, and renewal is already automatic, so nobody is paged.',
  lab: {
    title: 'Verify an artefact, check a certificate and rotate a leaked key',
    intro: 'Synthetic material, all invented. (1) A release note says the file refund-limit.txt has SHA-256 6e287ce08a3eaea4b440d965bf77cf090905869b000f698755ff826f9a9a4e40. The file’s exact text, with no trailing newline, is: refund-limit=50. Hash it with the free Evidence hasher. (2) Certificate summary: name payments.quayside.example, valid 2026-11-20 to 2027-05-19, issued by Quayside Intermediate CA, which is valid until 2026-12-10 and chains to a trusted root; the client connects to pay.quayside.example. (3) A repository history shows a commit that added QUAY_PAY_KEY=qk_test_000000synthetic and a later commit that removed it.',
    tasks: [
      'Say whether the file matches the published hash, what that proves and what it does not.',
      'List every check you would make on the certificate, say which fail and what you would do.',
      'Write the ordered rotation steps for the leaked key, and say why deleting the commit is not enough.',
      'Fill a cryptographic control map with at least five rows: asset, purpose, algorithm or tool, key location, rotation, owner.'
    ],
    evidence: 'The hash result and its interpretation, the certificate checks with outcomes, the rotation steps, and the control map.',
    model: '**Hash.** The file hashes to 6d9d00d2…, which differs from the published value, so it is not the file the release note describes (the published hash is the value for refund-limit=500). A match would show the bytes are identical to what the publisher hashed; it would not show the publisher’s file is safe, and the hash is only trustworthy if it came by a separate channel.\n\n**Certificate.** Name: fails, because the certificate is for payments.quayside.example and the client asked for pay.quayside.example; stop and find out why. Dates: valid. Chain: valid, but the intermediate expires on 2026-12-10, so plan its renewal. Revocation and key use: check.\n\n**Rotation.** Revoke the key with the provider; issue a new key; store it in the secret store; deploy; confirm the old key is refused; search logs for use of the old key; scan history for other secrets. Deleting the commit does not help because clones, caches and the history may already hold the key.\n\n**Control map (extract).** Payment key: authenticates to the payment provider; provider-issued key; secret store; every 90 days; refund owner. Customer database: confidentiality; AES-256 at rest by the provider; key management service; yearly; owner. Release signing: authenticity; signature; hardware module; yearly; developer lead. Web certificate: server identity; automated renewal; certificate authority; every 47 to 200 days as policy allows; operations. Backups: confidentiality; encrypted with its own key; key service; yearly; owner.'
  },
  rubric: [
    ['Hash result', 'Wrong result or no interpretation', 'Result correct, limits of proof not stated', 'Correct mismatch, what a match would and would not prove'],
    ['Certificate', 'Only dates checked', 'Name checked, chain or expiry missed', 'Name, dates, chain and the intermediate’s expiry all checked'],
    ['Rotation', 'Steps missing or in the wrong order', 'Right steps, no reason deleting is not enough', 'Revoke, replace, deploy, verify, investigate, with the reason'],
    ['Control map', 'Fewer than three rows', 'Rows without owners or rotation', 'Five rows with every column filled']
  ],
  quiz: [
    ['Which tool is used to show that a file was made by a specific party and has not changed?', ['A plain hash of the file.', 'Symmetric encryption of the file.', 'A digital signature on the file.', 'A longer file name.'], 2, 'A signature uses a private key and is checked with the matching public key. A plain hash does not say who made the file.'],
    ['A file’s hash matches the one on the download page. What does that show?', ['The file is free from all malware and tampering.', 'The file is identical to what was hashed there.', 'The publisher’s website is fully secure today.', 'The file was digitally signed by its author.'], 1, 'A matching hash shows the bytes are the same as those hashed. It says nothing about whether the original was safe, and the hash itself needs a trusted source.'],
    ['A certificate is valid and chains to a trusted root, but names another host. What should you do?', ['Accept it, because the chain is valid.', 'Accept it if the dates have not expired.', 'Turn off name checking for this one case.', 'Stop and find out why the name does not match.'], 3, 'A certificate proves identity only for the names it lists. A mismatch can mean a wrong address or an interception, so treat it as a stop sign.'],
    ['A secret was committed and then deleted ten minutes later. What is the right assumption?', ['It is exposed, so revoke it and replace it.', 'It is safe, because it was deleted quickly.', 'It is safe if the repository is private.', 'It is safe if nobody has asked about it.'], 0, 'History, clones and caches may hold the key. Revoke and replace first, then look for misuse.'],
    ['Why make the cryptographic algorithm in a system changeable by configuration?', ['It makes the chosen algorithm much faster to run.', 'It lets you keep using the same key for ever.', 'It avoids the need to keep any key register at all.', 'Standards retire algorithms, so swapping must be easy.'], 3, 'NIST has set dates for retiring today’s public-key algorithms. A system that can swap algorithms can follow the schedule without a rebuild.']
  ],
  sources: [
    'NIST IR 8547, Transition to Post-Quantum Cryptography Standards. Read 2026-12-01: approved 2026-10-21; RSA, ECDSA and EdDSA deprecated after 2030 and disallowed after 2035.',
    'CA/Browser Forum, Ballot SC-081v3. Page read 2026-12-01 gives the end points (398 days to 47 days, March 2026 to March 2029).',
    'NIST FIPS 180-4 (SHA), FIPS 197 (AES), FIPS 203, 204 and 205 (post-quantum standards, August 2024) and SP 800-57 Part 1 Rev. 5. Stable references cited without re-reading.',
    'OWASP Secrets Management Cheat Sheet. Not re-read.'
  ]
},
{
  n: 8, title: 'Vulnerability management and patch verification',
  lead: 'Every system has known weaknesses and a limited amount of time to fix them. This lesson teaches how to find, rank, fix and prove the fix, using the scores and lists the industry actually uses.',
  slides: [
    ['Find, rank, fix, verify', 'Describe the vulnerability management cycle.',
      'Vulnerability management is a loop, not a scan: know what you have, find the weaknesses, rank them, fix or reduce them, and prove each fix worked.',
      'NIST SP 800-40 Rev. 4 (April 2022, read 2026-12-01) treats patching as preventive maintenance. It advises grouping assets with shared characteristics and defining a maintenance plan for each group for routine patching, emergency patching, emergency mitigation and assets that cannot be patched.',
      'Start with an inventory, because you cannot patch what you did not know you had. Put each asset in a maintenance group with a plan.',
      'A scan reports 400 findings. What do you need before you can decide which to fix first?'],
    ['CVE, CVSS, EPSS and KEV answer different questions', 'Say what each score or list tells you and what it does not.',
      'CVE names a weakness, CVSS rates its severity, EPSS estimates the chance of attack, and KEV lists weaknesses known to be exploited, so none of them is risk on its own.',
      'FIRST’s documentation, quoted by a US government security team (read 2026-12-01), defines EPSS as the probability of observing exploitation attempts in the next 30 days and says CVSS measures severity and should not be used alone to assess risk. CISA’s Known Exploited Vulnerabilities catalogue (read 2026-12-01) adds a weakness only with a CVE identifier, reliable evidence of active exploitation and a clear remediation action. CVSS version 4.0 was announced in November 2023 (secondary coverage).',
      'Use KEV and EPSS to judge likelihood, CVSS to judge severity, and your own asset and exposure facts to judge impact.',
      'A flaw has a CVSS score of 9.8 and an EPSS of 0.03 on an isolated test machine. A flaw rated 6.5 is on the KEV list and affects your public website. Which goes first and why?'],
    ['Prioritise with context', 'Rank a backlog using exposure, exploitability and asset value.',
      'The same flaw is an emergency on an exposed payment service and a routine job on an isolated test box.',
      'Good ranking combines whether the asset is reachable from outside, whether the flaw is known to be exploited, how valuable the asset and its data are, and whether a control already blocks the attack. A fixed rule that everything critical gets patched in seven days ignores all four facts.',
      'Write a simple, visible rule such as: known exploited and exposed means emergency, exploited or likely means soon, everything else follows the routine plan, then record each decision with its reason.',
      'Why can a medium score on a public service outrank a critical score on an isolated one?'],
    ['Patch safely and verify the fix', 'Describe how to roll out a patch and prove it worked.',
      'A fix is finished when you have shown the weakness is gone, not when the ticket is closed.',
      'NIST SP 800-40 Rev. 4 recommends phased rollouts that start with a small set of canary assets, with emergency patching using the same approach on a much faster schedule. Verification means checking the version or setting, running the check that exposed the flaw, and running a regression test so the fix did not break something.',
      'Patch a canary first, check the fix with the same test that found the flaw, run the normal tests, then roll out. Keep a rollback plan.',
      'A patch is installed and the ticket is closed. Name two checks that prove the weakness is gone.'],
    ['When you cannot patch', 'Choose a mitigation and record the risk you accept.',
      'If you cannot fix a weakness, reduce it with another control and write down who accepted the leftover risk and until when.',
      'NIST SP 800-40 Rev. 4 says assets that cannot or should not be patched still belong in a maintenance group with approved long-term mitigations such as micro-segmentation, reviewed in advance by security architects and reassessed periodically. Common mitigations are isolation, turning off the affected feature, restricting who can reach it and extra monitoring.',
      'For each unpatchable asset write the mitigation, the owner, the review date and what would make you stop accepting the risk.',
      'An old label printer cannot be updated. Write a mitigation, an owner and a review date.']
  ],
  guide: [
    'Vulnerability management sounds like running a scanner, but the scanner is the easy part. The hard part is deciding, with limited time, which of hundreds of findings to fix first and proving the fix worked. That needs an inventory, a few facts about each asset, and a rule everyone can see.',
    'The scores answer different questions, and mixing them up is the commonest mistake. CVSS tells you how bad a flaw could be in general. EPSS tells you how likely attacks are soon. The KEV list tells you attacks have already happened. Your own facts, exposure and asset value, tell you how bad it would be here. Put them together and the ranking is usually clear.',
    'Agents add to the inventory. The packages an agent depends on, the container image it runs in and the servers its tools call are all assets with flaws. They are patched on the same loop, and the next levels of this academy return to them as the supply chain.'
  ],
  case: 'Illustrative case. Quayside Repairs gets a report with eight findings. The highest score, a 9.8, is on an isolated test machine with no data. A 7.5 is in the internet-facing refund service, is on the known-exploited list and has a fix available. The shop fixes the refund service first, rolls it out to one canary instance, reruns the test that exposed the flaw, runs its regression tests and then patches the rest. The test machine is scheduled for the routine window. The old label printer, which cannot be updated, is moved to its own network with an owner and a review date.',
  lab: {
    title: 'Triage a backlog and prove one fix',
    intro: 'Synthetic backlog; identifiers, scores and assets are invented. V1 refund-api: internet-facing, handles payments, CVSS 7.5, EPSS 0.62, on the known-exploited list, fix is a library upgrade. V2 test-vm: isolated, no data, CVSS 9.8, EPSS 0.04, not listed, fix available. V3 label-printer: internal network, CVSS 6.1, EPSS 0.01, not listed, no fix (end of life). V4 agent-image: internal, runs the support agent’s tools, CVSS 8.1, EPSS 0.30, not listed, fix is a rebuild. V5 admin-panel: listens on every interface, CVSS 5.3, EPSS 0.55, not listed, fix is a configuration change. V6 database: loopback only, CVSS 7.2, EPSS 0.02, not listed, fix available. V7 staff-browser: staff laptops, CVSS 8.8, EPSS 0.40, on the known-exploited list, fix is an automatic update. V8 marketing-plugin: public site with no customer data, CVSS 6.5, EPSS 0.21, not listed, fix available.',
    tasks: [
      'Write a ranking rule in two or three lines and apply it to rank all eight items, with a reason for each position.',
      'Assign each item to a maintenance group and a plan: routine, emergency, emergency mitigation or cannot patch.',
      'For the top item write the verification: the check that proves the flaw is gone and the regression test you would run, with the result you expect.',
      'For the item that cannot be patched write the mitigation, the owner, the review date and the condition that ends the acceptance.'
    ],
    evidence: 'The ranking rule and ordered register with reasons, the maintenance plan for each item, the verification for the top item, and the mitigation record.',
    model: '**Rule.** Known exploited and exposed or high value: emergency. Known exploited, or exposed with a high exploit chance: soon. Everything else: routine window, ordered by asset value.\n\n**Order.** V1 (exploited, internet-facing, payments), V7 (exploited, many endpoints, automatic update), V5 (exposed, EPSS 0.55, a quick configuration fix), V4 (runs the agent’s tools, high severity), V2 (high score but isolated, routine), V8 (public but no data), V6 (loopback only), V3 (cannot patch).\n\n**Plans.** V1 and V7 emergency patching with a canary; V5 emergency mitigation (bind to loopback); V4, V2, V8 and V6 routine; V3 cannot patch.\n\n**Verification for V1.** After the upgrade, check the library version in the running service, rerun the request that triggered the flaw and expect it to be refused, and run the refund regression tests. Record before and after output.\n\n**V3.** Move the printer to an isolated network that cannot reach customer systems; owner: the shop manager; review in 90 days; stop accepting when a supported replacement is bought or the printer is found on a shared network.'
  },
  rubric: [
    ['Ranking rule', 'None, or only the score', 'Rule uses one fact', 'Rule combines exposure, exploitation, value and fix availability'],
    ['Register', 'Order without reasons', 'Reasons for some items', 'All eight ranked with a reason and a plan'],
    ['Verification', 'Says "patched" only', 'A check but no regression test', 'A before-and-after check and a regression test with expected results'],
    ['Risk acceptance', 'None', 'Mitigation without owner or date', 'Mitigation, owner, review date and an end condition']
  ],
  quiz: [
    ['Which of these gives the best sign that attacks on a flaw are already happening?', ['A high CVSS severity score.', 'A listing in the known-exploited catalogue.', 'A long description of the flaw.', 'A recent date on the vendor’s website.'], 1, 'The known-exploited catalogue requires reliable evidence of exploitation. CVSS measures severity, not whether attacks are occurring.'],
    ['What does an EPSS score estimate?', ['How much damage a flaw would cause.', 'How long a patch will take to build.', 'How likely attacks on the flaw are soon.', 'How many systems in the world are affected.'], 2, 'EPSS gives the probability of observing exploitation attempts over the next 30 days. It describes likelihood, not impact.'],
    ['Why can a medium-score flaw on a public payment service outrank a critical-score flaw on an isolated test machine?', ['Exposure and asset value change the real risk.', 'Medium scores are always more accurate.', 'Test machines are never worth patching at all.', 'Public services are patched by the provider.'], 0, 'Risk combines likelihood and impact. An exposed, valuable asset has both a reachable attacker and something worth taking.'],
    ['A patch has been installed and the ticket is closed. What shows the weakness is gone?', ['The vendor’s release notes mention the fix.', 'The recheck is clean and the regression tests pass.', 'Nobody has complained about the system this week.', 'The patch file has a recent modification date.'], 1, 'Verification means the check that found the flaw now fails to find it and normal behaviour still works. A closed ticket proves neither.'],
    ['When a system cannot be patched, what should be recorded alongside the mitigation?', ['The date on which the system was bought.', 'The name of the system’s manufacturer.', 'The colour of its label on the shelf.', 'An owner, a review date and an end condition.'], 3, 'Accepting leftover risk is a decision. An owner and review date keep it from becoming permanent by neglect.']
  ],
  sources: [
    'NIST SP 800-40 Rev. 4, Guide to Enterprise Patch Management Planning: Preventive Maintenance for Technology, April 2022. Read 2026-12-01: maintenance groups and plans, canary rollout, emergency patching, unpatchable assets.',
    'CISA, Known Exploited Vulnerabilities Catalog and BOD 22-01. Read 2026-12-01: the three criteria for listing.',
    'CMS Information Security, Assessing vulnerability risks with the Exploit Prediction Scoring System. Read 2026-12-01; it quotes FIRST on the 30-day window and on CVSS measuring severity, not risk. The FIRST EPSS and CVSS pages themselves were not re-read.',
    'FIRST, CVSS version 4.0, announced November 2023. Cited from secondary coverage; specification not re-read.'
  ]
},
];
