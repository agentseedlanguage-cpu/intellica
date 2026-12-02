// Level 1, infrastructure literacy: hosts, networks and cloud (course lessons 3 to 5).
// Compact format, as training-private/agentic-architecture: slides are [title, objective, principle, evidence, response, check].
// Running example: Quayside Repairs, a five-person repair shop with a support agent that reads customer messages, drafts replies and can refund up to 50 dollars.
// Every case is invented and marked Illustrative. Facts were read on the dates in the sources; "not re-read" marks a stable reference cited from memory of the document.
export default [
{
  n: 3, title: 'Hosts: Linux and Windows security fundamentals',
  lead: 'Every agent, tool and database runs on a host as some account with some files, services and network access. This lesson teaches you to read a host the way an attacker does and the way a defender should.',
  slides: [
    ['A host is where software really runs', 'Name the parts of a host that security depends on.',
      'A host is accounts, processes, services, files, scheduled jobs and a network connection, and together they set the ceiling on what an attacker can reach.',
      'NIST’s Cybersecurity Framework 2.0 (February 2024) puts platform security inside its Protect function, next to identity and data security. An agent’s tools are ordinary programs, so they inherit whatever their host account is allowed to do.',
      'For any system, list its hosts and, for each, the account that runs the software and what that account can read, change and reach on the network.',
      'A refund helper runs as a service account on one server. Which three things about that account do you check first?'],
    ['Accounts, groups and privilege', 'Tell a standard account from an administrative one and say why the difference matters.',
      'Run every service with the least privilege that still works, because administrative power on a shared account is power for anyone who steals it.',
      'On Linux, root has user ID 0 and sudo grants it by rule; on Windows, membership of the Administrators group does the same. Microsoft’s Windows LAPS documentation (read 2026-12-01) explains why shared local administrator passwords are dangerous: one stolen password can move an attacker across many devices, so LAPS gives each device its own rotated password.',
      'Give each service its own low-privilege account, grant sudo for named commands rather than everything, and never reuse one administrator password across machines.',
      'A deploy account has sudo for ALL commands with no password. What does an attacker who steals its key gain, and what is a narrower rule?'],
    ['Files, permissions and secrets on disk', 'Read a permission string and spot a file that exposes a secret.',
      'Permissions decide who may read or change a file, and a secret in a file that other accounts can read is not secret.',
      'Linux file modes give read, write and execute rights to the owner, the group and everyone else, so mode 644 lets every local account read the file and mode 777 lets every local account change it (chmod manual page, not re-read). Windows expresses the same idea with access control lists. Configuration files, environment files and scripts are the usual hiding places for keys.',
      'Look for files that hold keys and check who can read them; look for scripts that run with high privilege and check who can write them.',
      'An environment file with an API key has mode 644. Who can read it, and what is the fix?'],
    ['Processes, services and what listens', 'Find what a host is offering to the network and what runs on a schedule.',
      'Every listening service is attack surface and every scheduled job is a place to hide, so keep both lists short and owned.',
      'Commands such as ss -tlnp on Linux and netstat -ano on Windows list listening ports and their processes. A service bound to 0.0.0.0 answers every network the host is on; bound to 127.0.0.1 it answers only the host itself. MITRE ATT&CK lists scheduled tasks and jobs as a common way to keep access (technique T1053; version not pinned, not re-read).',
      'Record each listening port with its process, account and owner; move internal services to loopback; review every scheduled job and who may edit its script.',
      'An admin page listens on 0.0.0.0:8081 as root and nobody knows who installed it. What do you do first?'],
    ['Baselines, hardening and host logs', 'Say what a baseline is and which host logs show logins.',
      'Harden to a written baseline so drift is visible, because you cannot call a host secure if you cannot say what secure looks like.',
      'The Center for Internet Security publishes configuration benchmarks for common operating systems that many teams use as baselines (not re-read). Windows records successful logons as event 4624 and failed ones as 4625; Linux records them in the authentication log or the systemd journal. Patch age is part of the baseline: NIST SP 800-40 Rev 4 (April 2022) treats patching as preventive maintenance.',
      'Choose a baseline, record every deliberate deviation with an owner, and make sure login successes and failures are logged and kept somewhere an attacker cannot erase.',
      'Why is a list of approved deviations from a baseline more useful than a claim that the host is hardened?']
  ],
  guide: [
    'A host can feel like plumbing, but most breaches pass through one. An attacker who gets a foothold lands as some account on some machine, and what happens next depends on what that account may touch. Learning to read a host means asking four plain questions: who runs what, what can they read and change, what is listening, and what runs by itself.',
    'The same four questions work on Linux and Windows even though the commands differ. On Linux you read file modes, sudo rules, the output of ss and the cron and systemd timer lists. On Windows you read group membership, access control lists, netstat output and the scheduled task list. The vocabulary changes; the questions do not.',
    'Agents make the questions more urgent. A support agent’s tools run as a service account, and a tricked agent can only do what that account can do. A tool that runs as root turns a clever email into full control of the machine. Least privilege at the host is the backstop that still works when everything above it fails.'
  ],
  case: 'Illustrative case. Quayside Repairs runs its support agent’s refund helper on one small server. A review finds the helper running as root, its environment file readable by every account, an old admin page listening on every network interface, and a nightly job run by root from a script anyone can edit. None of these is exotic. Together they mean one stolen low-privilege login could become full control of the server, and from there the refund key. The fixes take an afternoon: a dedicated account, mode 600 on the file, the admin page bound to loopback, and a script only root can write.',
  lab: {
    title: 'Audit a synthetic host and write its baseline',
    intro: 'Work only from the facts below; do not touch any real system. Synthetic snapshot of host quay-app-01. Accounts: root; deploy (sudo for ALL commands, no password); refundbot (runs the refund service; member of the docker group). Files: /opt/refund/.env, mode 644, owner refundbot, contains PAYMENT_API_KEY; /tmp/cleanup.sh, mode 777, owner deploy. Listening: 0.0.0.0:22 sshd; 0.0.0.0:8081 admin-panel running as root; 127.0.0.1:5432 database. Scheduled: root runs /tmp/cleanup.sh nightly at 02:00. Patching: last operating system update 143 days ago. Authentication log: 212 failed ssh logins from three addresses in 24 hours, no successful ones.',
    tasks: [
      'List at least six findings from the snapshot, each with the evidence line that shows it.',
      'Rank the findings by impact and exposure and give a one-sentence reason for the order.',
      'For the top three, write the fix and one command or check that proves the fix worked.',
      'Write a ten-line baseline for this host that would have prevented the findings, with an owner for any deviation.'
    ],
    evidence: 'A finding register with evidence lines, the ranked order with reasons, three fixes with their verification checks, and the ten-line baseline.',
    model: '**Findings.** (1) /tmp/cleanup.sh is mode 777 and root runs it nightly: any local account can make root run its code. (2) refundbot is in the docker group, which is close to root on the host. (3) /opt/refund/.env is mode 644 and holds PAYMENT_API_KEY: every local account can read the key. (4) admin-panel listens on 0.0.0.0:8081 as root: reachable from every network and over-privileged. (5) deploy has sudo for ALL with no password: a stolen key is full control. (6) 143 days without updates. (7) 212 failed ssh logins show the service is being probed.\n\n**Order.** 1 and 5 first (root reachable from a low-privilege account), then 3 (the money key), 4, 2, 6, 7. Reason: impact is highest where one step reaches root or the payment key.\n\n**Fixes and proof.** Script: move it to /usr/local/sbin, owner root, mode 750; proof: ls -l shows root-only write. Key file: chmod 600 and owner refundbot; proof: a test account gets permission denied. Admin panel: bind to 127.0.0.1 and run as an unprivileged account; proof: ss -tlnp shows 127.0.0.1:8081.\n\n**Baseline (extract).** One account per service; no docker group for service accounts; sudo for named commands only; secrets mode 600; listening ports listed with owners; root jobs run only root-writable scripts; updates within 30 days; ssh key login only; failed and successful logins logged off the host.'
  },
  rubric: [
    ['Findings', 'Fewer than three, or no evidence lines', 'Several findings but some lack the line that proves them', 'Six or more, each tied to a line of the snapshot'],
    ['Prioritisation', 'No order or no reason', 'Order given, reason is only severity words', 'Order explained by impact and exposure'],
    ['Fixes and proof', 'Fixes without a way to check them', 'Fixes with a vague check', 'Each top fix has a command or check with an expected result'],
    ['Baseline', 'Generic advice not tied to the host', 'Baseline lines but no owners for deviations', 'Ten specific lines and a named owner for any deviation']
  ],
  quiz: [
    ['A service account that only needs to read one folder is placed in the group that can run containers. What is the main concern?', ['The service will start more slowly than before.', 'The account becomes close to a full administrator.', 'The folder will be copied to a second location.', 'Log files for the service will grow far larger.'], 1, 'Membership of a container-management group can let the account mount the host’s files, which is close to administrative control. Least privilege means leaving it out.'],
    ['A configuration file holds an API key and has mode 644. Who can read the key?', ['Only the account that owns the file.', 'Only people in the file owner’s group.', 'Only users with administrator rights.', 'Every account on that host.'], 3, 'The last digit of 644 gives read access to everyone else on the host, so any local account can read the key. Mode 600 limits it to the owner.'],
    ['An internal admin page should be reachable only from the server itself. Which listening address fits?', ['127.0.0.1, the loopback address.', '0.0.0.0, every network interface.', 'The server’s public address only.', 'A different port on every interface.'], 0, 'Loopback answers only the host itself. 0.0.0.0 answers every network the host is on, and a different port does not limit who can connect.'],
    ['Root runs a nightly job from a script that any account can edit. What can an attacker with a low-privilege login do?', ['Read the job’s output once it has finished.', 'Delay the job until the next scheduled night.', 'Make root run commands of their choosing.', 'Nothing, because the job is scheduled by root.'], 2, 'Whoever can write a file that a privileged process runs can make that process run their code, so the script must be writable only by root.'],
    ['Why record approved deviations from a baseline with an owner?', ['It proves the baseline has no weaknesses at all.', 'It lets anyone change a setting without telling others.', 'It removes the need to patch the host regularly.', 'It makes drift visible and gives each exception a person.'], 3, 'A baseline works because differences from it are visible. An owner turns an exception from an accident into a decision someone can review.']
  ],
  sources: [
    'NIST, The NIST Cybersecurity Framework (CSF) 2.0, February 2024. Protect function and platform security. Summarised from the publication, not re-read for this lesson.',
    'Microsoft Learn, Windows LAPS overview. Read 2026-12-01: shared local administrator passwords, per-device rotation, supported Windows versions.',
    'NIST SP 800-40 Rev. 4, Guide to Enterprise Patch Management Planning, April 2022. Read 2026-12-01.',
    'Linux manual pages for chmod, sudoers and ss; MITRE ATT&CK technique T1053; CIS Benchmarks. Stable references cited without re-reading; check the current version before quoting detail.'
  ]
},
{
  n: 4, title: 'Networks: TCP/IP, DNS, HTTP and TLS in practice',
  lead: 'Every agent call crosses a network. This lesson follows one request from name lookup to encrypted reply, shows where each control applies, and teaches you to read a packet capture.',
  slides: [
    ['Follow one request', 'Write the steps of a request from a name to a response.',
      'A request is a short chain of steps (look up the name, connect, encrypt, ask, answer), and each step is a place where a control can apply or fail.',
      'A client looks up the name with DNS, opens a TCP connection to an address and port, negotiates TLS, then sends an HTTP request and reads the reply. DNS is defined in RFC 1035, TCP in RFC 9293, TLS 1.3 in RFC 8446 and HTTP semantics in RFC 9110 (stable references, not re-read).',
      'Write the numbered path for the support agent calling the refund service and mark, beside each step, who could watch it and who could change it.',
      'At which step could an attacker on the same network learn which server the agent is about to contact, even if the traffic is encrypted?'],
    ['Addresses, ports and segmentation', 'Explain how network zones limit what an attacker can reach.',
      'Network location should never be the only reason to trust a connection, but segmentation still limits how far one compromised host can reach.',
      'NIST SP 800-207, Zero Trust Architecture (August 2020), states that no implicit trust should be granted to assets or accounts based solely on their network location (not re-read). In practice that means rules between zones that default to deny, and rules for traffic leaving as well as arriving.',
      'Draw the zones (customers, agent, tools, data, staff), write the allowed flows between them, and make everything else denied, including outbound traffic.',
      'The agent’s server can reach any address on the internet. What is the worst thing a tricked agent could then do with that?'],
    ['DNS: a name is a trust decision', 'Say what DNS does, how it is abused, and what you can log.',
      'A name lookup decides where your traffic goes, and the original DNS protocol does not prove that an answer is genuine.',
      'DNS maps names to addresses (RFC 1035). DNSSEC adds signatures so answers can be checked (RFC 4033, not re-read), but it is not everywhere. Attackers register look-alike names and can hide data in long, random-looking query names. Defenders log queries because a host asking for strange names is a clear signal.',
      'Log every DNS query from servers, allow agents to reach only named destinations, and alert on bursts of unusual or very long names.',
      'A server sends forty queries in a minute for long random names under one unfamiliar domain. What might be happening?'],
    ['TLS: what it proves and what it does not', 'State what a valid certificate shows and what it leaves open.',
      'TLS gives encryption and proves you reached the holder of a certificate for that name, but it does not prove the server is honest or safe.',
      'A client checks that the certificate names the host it meant to reach, is within its dates, and chains to a trusted authority. Plain HTTP on port 80 has none of this. TLS 1.3 is specified in RFC 8446. The CA/Browser Forum’s ballot SC-081v3 (read 2026-12-01) reduces the maximum certificate lifetime from 398 days to 47 days in steps between March 2026 and March 2029, so renewals must be automatic.',
      'Require TLS on every connection, never switch certificate checking off to make an error go away, and automate renewal and watch expiry dates.',
      'A developer sets verify=False to get past a certificate error. What protection did they just remove?'],
    ['Reading a capture', 'Read a short capture and say what each line shows.',
      'A capture shows what is really on the wire, so you can check a belief about a system against evidence instead of trust.',
      'Tools such as tcpdump and Wireshark show DNS queries and answers, the three steps that open a TCP connection, the TLS hello that names the server, and, for plain HTTP, the request itself including any token in its address. In TLS 1.3 without Encrypted Client Hello the server name is still visible.',
      'Read a capture in order: names asked, connections opened, whether each connection is encrypted, and where the traffic went. Mark anything that does not match what the system should do.',
      'A capture shows an HTTP request with a token in its address going to an address with no earlier DNS lookup. List two problems.']
  ],
  guide: [
    'Networking can look like a wall of acronyms, but the flow is short. A name becomes an address, a connection opens, encryption is agreed, a question is asked and an answer returns. If you can say what happens at each step, you can say what could go wrong at each step and which control belongs there.',
    'Two ideas carry most of the weight. First, encryption and trust are different: TLS protects the path to whoever holds a certificate for the name, and your job is to be sure that is the party you meant. Second, what leaves a network matters as much as what arrives. Attackers who get a foothold need a way to send data out, so controlling outbound traffic is one of the cheapest ways to turn a breach into a near miss.',
    'For agents the network is the tool belt. Every tool call, model call and data fetch is a network request, and a tricked agent will use any route it is allowed. Naming the destinations an agent may reach, and logging every lookup and connection, gives you both a limit and a trail.'
  ],
  case: 'Illustrative case. Quayside Repairs notices that its support agent’s server sends 4.2 megabytes to an address it has never used. The capture shows forty DNS lookups for long random names under one strange domain just before, a report fetched over plain HTTP with a token in its address, and a certificate on the refund service that expires in six days. Each is small. Together they describe a server leaking data, a credential written into logs and an outage waiting to happen. Because the shop kept captures and a list of allowed destinations, it could tell which lines were normal and which were not.',
  lab: {
    title: 'Read a packet trace and map the trust path',
    intro: 'Synthetic trace from the support agent’s server 10.0.2.15; all addresses and names are invented. (1) UDP/53 query for A refunds.quayside.example to 10.0.0.2. (2) Answer 10.0.5.20. (3) TCP SYN to 10.0.5.20:443. (4) SYN-ACK. (5) ACK. (6) TLS 1.3 ClientHello, server name refunds.quayside.example. (7) TLS ServerHello and certificate for refunds.quayside.example, expires in 6 days. (8) TCP to 10.0.9.30:80, plain HTTP GET /customers/export?token=abc123, no DNS lookup beforehand. (9) TLS to 203.0.113.50:443, server name metrics.example-tracker.test, 4.2 MB sent. (10) Forty UDP/53 queries for TXT records with 50-character random labels under data.quayside-sync.example. You can also load this trace in the free Packet trace detective.',
    tasks: [
      'Write the path of the first request (lines 1 to 7) as numbered steps and say what each step proves.',
      'Mark every line that is a problem and name the problem in one phrase.',
      'For each problem, write the control that should have prevented it and the log or capture that would prove the control works.',
      'Draw the allowed flows for the agent’s server in a small table: destination, port, protocol, reason.'
    ],
    evidence: 'The numbered path, the list of problem lines with a name each, a prevent-and-prove table, and the allowed-flows table.',
    model: '**Path.** 1 and 2: the server asks which address refunds.quayside.example has (proves nothing about the answer). 3 to 5: a connection opens to port 443. 6: the client says which name it wants. 7: the server presents a certificate for that name, which the client checks for name, dates and chain. Only then is the path to the holder of that certificate.\n\n**Problems.** Line 7: certificate expires in 6 days (renew automatically, alert on expiry). Line 8: plain HTTP, a token in the address, an address with no lookup (use TLS, move the token to a header, use a name). Line 9: 4.2 MB sent to a destination not on any list (default-deny egress). Line 10: many long random lookups (possible data hidden in DNS; log and alert on query length and rate).\n\n**Prevent and prove.** Egress allow-list, proved by a blocked attempt in the firewall log. TLS-only rule, proved by a refused port 80 connection. Expiry alert, proved by a test alert on a short-lived certificate.\n\n**Allowed flows.** 10.0.0.2 UDP/53 to resolve names; refunds.quayside.example TCP/443 for refunds; the model provider’s named endpoint TCP/443; nothing else.'
  },
  rubric: [
    ['Request path', 'Steps missing or out of order', 'Steps present but what each proves is unclear', 'Correct steps, each with what it does and does not prove'],
    ['Problem lines', 'Fewer than three found', 'Most found but some unnamed', 'All four problem lines found and named'],
    ['Prevent and prove', 'Controls without a way to prove them', 'Controls with a vague proof', 'Each problem has a control and a log or capture that proves it'],
    ['Allowed flows', 'No table, or "allow all"', 'Table lacks reasons or ports', 'Destination, port, protocol and reason for each flow']
  ],
  quiz: [
    ['What does a valid TLS certificate show about the server on the other end?', ['That the server’s owner has been checked by police.', 'That the server holds a certificate for the name asked.', 'That the server software has no known weaknesses.', 'That the server will never store your data.'], 1, 'The certificate ties a name to a key. It shows you reached the holder of a certificate for that name, not that the server is safe or honest.'],
    ['A request goes out over plain HTTP and its address carries a token. Who could read the token?', ['Only the server that receives the request.', 'Only people who already know the token.', 'Anyone who can see the traffic along the path.', 'No one, because tokens are always encrypted.'], 2, 'Plain HTTP is not encrypted, so any device on the path can read the whole request, including its address. Tokens also end up in logs.'],
    ['Why control outbound traffic as well as inbound?', ['Inbound rules are not able to block anything.', 'Attackers need a way out for stolen data or instructions.', 'Outbound traffic is always faster than inbound traffic.', 'Outbound rules replace the need for any login checks.'], 1, 'An intruder who cannot send data out or reach a control server has far less to gain. Default-deny egress limits what a tricked system can do.'],
    ['A server sends many queries for long, random-looking names under one domain. What is a reasonable first reading?', ['Data may be hidden in the names to slip it out.', 'The server is checking that its clock is correct.', 'The domain’s owner is improving its name service.', 'The queries are harmless because DNS is encrypted.'], 0, 'Long, random labels at a high rate are a known way to carry data out through DNS. It needs investigation, not dismissal.'],
    ['A developer sets certificate verification to off to get past an error. What is the effect?', ['The connection is still protected from interception.', 'The error is fixed and the check keeps running.', 'The certificate becomes valid for a longer time.', 'The client can no longer tell who it is talking to.'], 3, 'Turning verification off removes the proof of who is on the other end, so an interceptor can pose as the server. The error needs fixing at its cause.']
  ],
  sources: [
    'IETF RFC 1035 (DNS), RFC 4033 (DNSSEC), RFC 9293 (TCP), RFC 8446 (TLS 1.3), RFC 9110 (HTTP semantics). Stable references cited without re-reading.',
    'CA/Browser Forum, Ballot SC-081v3, reducing certificate validity and data reuse periods. Page read 2026-12-01 states the end points (398 days to 47 days, March 2026 to March 2029); the intermediate step dates come from secondary coverage.',
    'NIST SP 800-207, Zero Trust Architecture, August 2020. Not re-read for this lesson.',
    'Wireshark and tcpdump documentation for reading captures. Not re-read.'
  ]
},
{
  n: 5, title: 'Cloud fundamentals and shared responsibility',
  lead: 'Most agents run in someone else’s data centre. This lesson shows which parts of security the provider handles, which parts stay with you, and where the usual mistakes are.',
  slides: [
    ['What the cloud changes', 'Describe cloud service models and what is different about them.',
      'In the cloud, infrastructure is created by API calls, so identity and configuration become the security boundary.',
      'NIST SP 800-145 (2011) defines the three service models, software, platform and infrastructure as a service, and five traits: on-demand self-service, broad network access, resource pooling, rapid elasticity and measured service (not re-read). A single mistaken setting can expose a service to the world within seconds.',
      'For each part of your system, note which service model it uses and who can change its configuration.',
      'Why can one wrong setting in a cloud account matter more than one wrong setting on an office server?'],
    ['Shared responsibility is a table, not a slogan', 'Fill in a shared-responsibility table for a service.',
      'The provider secures the cloud itself, and you secure what you put in it and how you configure it.',
      'Microsoft’s shared responsibility page (read 2026-12-01) lists customer data, configuration and identities as the customer’s in every model, while the physical datacentre is the provider’s in every cloud model. The operating system moves to the provider from platform services upward, and network controls move at software services. The page says it is illustrative and your contract governs.',
      'For each service you use, fill a row for data, identities, configuration, operating system, network and physical, and mark provider, you or shared.',
      'You move a database from a virtual machine to a managed database service. Which security tasks stop being yours?'],
    ['Identity is the new perimeter', 'Explain why cloud roles and keys are the first things to check.',
      'Whoever holds a cloud credential holds whatever that credential allows, from anywhere on the internet.',
      'Microsoft’s page says customers always manage accounts and access, including role-based access control, multifactor authentication and conditional access. A role that allows every action on every resource, or a long-lived key left in a file, turns one leak into total access.',
      'List every role and key, narrow each to the actions it needs, prefer short-lived credentials, and require multifactor authentication for people.',
      'A service role allows all actions on all resources. What could an attacker do with a leak, and what is the narrower design?'],
    ['Storage, network and logging defaults', 'Name the three settings that fail most often in a new cloud account.',
      'Defaults are built for convenience, so check that storage is private, networks are closed and logging is on.',
      'Typical failure points are storage set to allow public reads, network rules that open management ports to the internet, and audit logging that nobody turned on, so there is no record when something goes wrong.',
      'Block public access to storage by default, allow only named sources through network rules, and turn on audit logs before you need them.',
      'A storage container holds customer exports and is set to public read. What do you check first, and what do you do?'],
    ['Where agents run, and who else is involved', 'Extend a shared-responsibility table to cover model providers and tool servers.',
      'An agent adds parties to the table: the model provider, the tool servers and the platform that orchestrates them.',
      'A model API receives whatever you put in a prompt, so customer text leaves your boundary and the provider’s terms on storage and use apply. Tool servers run code on someone’s infrastructure. Each is another row in the table, with its own owner and its own contract.',
      'Add rows for the model provider, each tool server and the orchestration platform, and record what data each receives and who can change what it does.',
      'Your agent sends customer emails to a model API. Which row of the table covers that, and what do you need to know about it?']
  ],
  guide: [
    'Cloud security is easier to learn than it looks because most of it reduces to one table. The rows are data, identities, configuration, operating system, network and physical security. The columns are you and the provider. Filling that table in honestly for each service you use is the single most useful cloud security habit.',
    'The provider is very good at the rows it owns, and the cloud’s big security failures are nearly always in the rows you own: a public storage container, an all-powerful role, a key in a repository, logging that was never enabled. These are configuration and identity mistakes, so they are fixed by checking, not by buying something.',
    'Agents widen the table. They call model APIs, run tools on other people’s servers and keep memory in managed stores. Each is a party with its own responsibilities and its own contract, and the table is where you write that down so it is not discovered during an incident.'
  ],
  case: 'Illustrative case. Quayside Repairs runs a hosted helpdesk, one virtual machine for the refund service, a storage container for monthly customer exports and a model API for the support agent. Filling in the table shows three gaps. The container is public, the refund service’s role can do anything in the account, and audit logging is off. The shop assumed the provider handled all three. It did not: they were configuration, identity and logging, which are the customer’s rows. Closing them takes an hour and removes the three easiest ways for a stranger to reach customer data.',
  lab: {
    title: 'Fill the responsibility table and repair two exposures',
    intro: 'Synthetic deployment, all invented. Quayside uses (a) a hosted helpdesk product, (b) one virtual machine running the refund service, (c) a storage container named quayside-exports that holds monthly customer exports and allows public read, (d) a role named refund-service that allows every action on every resource, (e) audit logging turned off for the account, and (f) a model API that receives customer emails as prompts.',
    tasks: [
      'Fill a table with rows data, identities, configuration, operating system, network controls and physical, and columns for services a to f, marking provider, you or shared for each cell.',
      'List every exposure in the deployment and rank them by impact and exposure.',
      'Repair two exposures: write the corrected setting in plain words and the check that proves it.',
      'Add one row for the model provider: what it receives, what you must find out about it, and who owns that question.'
    ],
    evidence: 'The completed table, a ranked list of exposures, two repairs each with a verification check, and the model-provider row.',
    model: '**Table (extract).** Helpdesk (software service): data you; identities you; configuration you; operating system provider; network provider; physical provider. Virtual machine: data you; identities you; configuration you; operating system you; network you; physical provider. Storage: data you; identities you; configuration you; operating system provider; network shared; physical provider. Model API: data you (what you send), identities you, configuration shared, rest provider.\n\n**Exposures, ranked.** 1 public storage with customer data. 2 a role allowing every action. 3 logging off (no trail). 4 customer emails sent to a model API with no known retention terms.\n\n**Repairs and proof.** Storage: block public access and allow only the refund service’s role; proof: an anonymous request now returns denied. Role: allow only read on the exports container and write on the refund queue; proof: a test that tries to delete the container fails.\n\n**Model provider row.** Receives customer email text; find out retention, training use, region and subprocessors; owner: the shop owner, with the answer written into the dossier.'
  },
  rubric: [
    ['Responsibility table', 'Missing or provider assumed for everything', 'Table filled but data, identity and configuration not marked as yours', 'Complete table with data, identity and configuration marked as yours throughout'],
    ['Exposures', 'Fewer than three found', 'Found but not ranked', 'Four found and ranked by impact and exposure'],
    ['Repairs', 'Repairs without a check', 'Repair stated, check is vague', 'Two repairs, each with a check and an expected result'],
    ['Model provider', 'Not considered', 'Named but no questions to ask', 'Data received, questions and an owner recorded']
  ],
  quiz: [
    ['Which part of security stays with the customer in every cloud service model?', ['The physical security of the data centre.', 'The hypervisor that separates virtual machines.', 'The customer’s own data and who can reach it.', 'The power and cooling of the buildings.'], 2, 'The provider secures the physical and virtualisation layers. Data, identities and configuration remain the customer’s whatever the model.'],
    ['A storage container with customer exports is set to public read. What is the best first action?', ['Block public access, then check who accessed it.', 'Rename the container so it is harder to find.', 'Wait until the monthly export has finished.', 'Ask the provider to make it safe for you.'], 0, 'The setting belongs to the customer. Close the exposure first and then review the access logs to see whether anyone reached the data.'],
    ['A service role allows every action on every resource. What is the main risk?', ['The service will run slower on large jobs.', 'The role will be harder to rename later.', 'The provider will bill more for each request.', 'Anyone who leaks the credential gets total access.'], 3, 'A leaked credential is only as powerful as its role. Narrowing the role limits what a leak or a tricked tool can do.'],
    ['Why turn audit logging on before an incident rather than after?', ['It is needed to prove the provider’s own staff are honest.', 'It cannot record events that happened before it was enabled.', 'It makes the account bill lower for the month.', 'It is only required for services that store files.'], 1, 'Logs only record from the moment they are enabled. Without them you cannot tell what happened, who did it or what was reached.'],
    ['An agent sends customer emails to a model provider’s API. What should be recorded about that provider?', ['The colour scheme of the provider’s web console.', 'What data it gets, how long it is kept, and who owns it.', 'The number of employees the provider has this year.', 'Whether the provider offers a free trial for new users.'], 1, 'The provider is another party in the table. Knowing what it receives, how it stores it and who is accountable is what lets you manage the risk.']
  ],
  sources: [
    'Microsoft Learn, Shared responsibility in the cloud. Read 2026-12-01: customer-always items, the responsibility matrix, and the note that the page is illustrative and contracts govern.',
    'NIST SP 800-145, The NIST Definition of Cloud Computing, September 2011. Not re-read for this lesson.',
    'Cloud provider documentation for storage access settings, role policies and audit logging. Details differ by provider; check the provider’s current pages before applying a setting.'
  ]
},
];
