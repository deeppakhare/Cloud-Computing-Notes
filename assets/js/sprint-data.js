/* ==========================================================================
   Cloud Computing · 10-Hour Sprint — shared data
   Single source of truth for the stepper, roadmap and quiz banks.
   - hours:   set unlocked: true and add questions under quizzes[N] when an
              hour page goes live (index.html = Hour 1, hour-N.html = Hour N).
   - quizzes: keyed by hour number. Keys: next, pass, items[{ q, options, answer, why }].
   Read by assets/js/app.js via window.CLOUD_SPRINT.
   ========================================================================== */
(function () {
  'use strict';

  const HOURS = [
    {
      "hour": 1,
      "short": "Foundations",
      "title": "Cloud Foundations",
      "href": "index.html",
      "unlocked": true
    },
    {
      "hour": 2,
      "short": "Security",
      "title": "Security + Networking",
      "href": "hour-2.html",
      "unlocked": true,
      "roadmap": {
        "title": "Security + Networking",
        "desc": "IAM, KMS, VPC, CloudFront, WAF"
      }
    },
    {
      "hour": 3,
      "short": "Services",
      "title": "Storage, Databases, Compute & Integration",
      "href": "hour-3.html",
      "unlocked": true,
      "roadmap": {
        "title": "Storage, Databases, Compute & Integration",
        "desc": "S3, RDS, DynamoDB, Lambda, SQS & more"
      }
    },
    {
      "hour": 4,
      "short": "Module 1",
      "title": "District Module 1 — A01–A30",
      "href": "hour-4.html",
      "unlocked": true,
      "roadmap": {
        "title": "District Module 1",
        "desc": "A01–A30 concept drill"
      }
    },
    {
      "hour": 5,
      "short": "Cases 1–8",
      "title": "Module 2 — B01–B08",
      "href": "hour-5.html",
      "unlocked": true,
      "roadmap": {
        "title": "Module 2 — B01–B08",
        "desc": "Core case-study patterns"
      }
    },
    {
      "hour": 6,
      "short": "Cases 9–15",
      "title": "Module 2 — B09–B15",
      "href": "hour-6.html",
      "unlocked": true,
      "roadmap": {
        "title": "Module 2 — B09–B15",
        "desc": "Databases, caching & networking"
      }
    },
    {
      "hour": 7,
      "short": "Cases 16–23",
      "title": "Module 2 — B16–B23",
      "href": "hour-7.html",
      "unlocked": true,
      "roadmap": {
        "title": "Module 2 — B16–B23",
        "desc": "Messaging, audit & scaling"
      }
    },
    {
      "hour": 8,
      "short": "Cases 24–30",
      "title": "Module 2 — B24–B30",
      "href": "hour-8.html",
      "unlocked": true,
      "roadmap": {
        "title": "Module 2 — B24–B30",
        "desc": "Resilience & operations"
      }
    },
    {
      "hour": 9,
      "short": "Drill",
      "title": "Timed Drill + Review",
      "href": "hour-9.html",
      "unlocked": true,
      "roadmap": {
        "title": "Timed Drill + Review",
        "desc": "25-question simulation"
      }
    },
    {
      "hour": 10,
      "short": "Recall",
      "title": "Final Recall",
      "href": "hour-10.html",
      "unlocked": true,
      "roadmap": {
        "title": "Final Recall",
        "desc": "Cheat sheet + weakest patterns"
      }
    }
  ];

  const QUIZZES = {
    1: {
      next: 'Hour 2',
      pass: 8,
      items: [
        {
          q: 'Which service model gives the customer the most control?',
          options: ['IaaS', 'PaaS', 'SaaS', 'Serverless functions'],
          answer: 0,
          why: 'IaaS gives you raw compute, storage and networking. You manage the OS, runtime, apps and data, so you keep the most control.'
        },
        {
          q: 'Under the shared responsibility model, who secures customer data and IAM permissions?',
          options: ['The provider', 'The customer', 'Both equally', 'External auditors'],
          answer: 1,
          why: 'The provider secures the infrastructure OF the cloud. The customer always owns data, identities, permissions and configurations IN the cloud.'
        },
        {
          q: 'What is the main purpose of deploying across multiple Availability Zones?',
          options: ['Lower storage costs', 'Global content delivery only', 'Fault isolation and high availability within a region', 'Stronger encryption automatically'],
          answer: 2,
          why: 'AZs are isolated data centers inside a region. Spreading workloads across them gives fault isolation and high availability without going multi-region.'
        },
        {
          q: 'What is the difference between vertical and horizontal scaling?',
          options: ['Vertical adds more nodes; horizontal makes one node bigger', 'Vertical makes one node bigger; horizontal adds more nodes', 'Both only add more nodes', 'Vertical is only for serverless; horizontal is only for VMs'],
          answer: 1,
          why: 'Vertical scaling makes one node bigger (more CPU/RAM). Horizontal scaling adds more nodes behind a load balancer.'
        },
        {
          q: 'Which pair correctly defines RTO and RPO?',
          options: ['RTO = max data loss; RPO = max downtime', 'RTO = max downtime; RPO = max data loss', 'RTO = recovery cost; RPO = recovery time', 'RTO = number of regions; RPO = number of replicas'],
          answer: 1,
          why: 'RTO = Recovery Time Objective (maximum acceptable downtime). RPO = Recovery Point Objective (maximum acceptable data loss). Remember: RTO = Time, RPO = data loss.'
        },
        {
          q: 'Which statement about VMs, containers and serverless is correct?',
          options: ['VMs share the host kernel and boot faster than containers', 'Containers provide stronger isolation than VMs', 'Containers share the host kernel and start faster than VMs', 'Serverless functions always run on dedicated servers'],
          answer: 2,
          why: 'Containers share the host OS kernel, so they start faster and are lighter — but VMs provide stronger isolation because each VM has its own OS.'
        },
        {
          q: 'A team has sporadic backend tasks and wants zero server management. Which is the best fit?',
          options: ['Amazon EC2', 'Containers on EC2', 'Serverless functions such as AWS Lambda', 'A self-managed database on EC2'],
          answer: 2,
          why: 'Serverless functions remove server management, scale automatically and charge per execution — ideal for intermittent tasks. Cold starts are possible.'
        },
        {
          q: 'Which storage type is better for a low-latency database volume?',
          options: ['Amazon S3', 'Amazon EBS', 'Amazon CloudFront', 'Amazon Route 53'],
          answer: 1,
          why: 'EBS provides block storage volumes for EC2 — built for low-latency disks, file systems and databases. S3 is object storage.'
        },
        {
          q: 'What does shifting from CapEx to OpEx mean in cloud computing?',
          options: ['Buying more servers upfront', 'Eliminating all IT costs', 'Shifting from upfront hardware purchases to usage-based operating expenses', 'Converting operating expenses back into capital expenses'],
          answer: 2,
          why: 'CapEx is upfront spending on hardware and facilities. Cloud shifts spending to OpEx: pay-as-you-go usage. It does not eliminate costs.'
        },
        {
          q: 'What is the difference between high availability and fault tolerance?',
          options: ['HA aims for zero interruption; fault tolerance only minimizes downtime', 'Fault tolerance only means keeping backups', 'HA minimizes downtime and recovers quickly; fault tolerance keeps the system running through a failure', 'They are identical concepts'],
          answer: 2,
          why: 'HA minimizes downtime and recovers quickly through redundancy/failover. Fault tolerance keeps the system operating through a component failure. DR recovers after a major outage.'
        }
      ]
    },
    2: {
      next: 'Hour 3',
      pass: 8,
      items: [
        {
          q: 'Under the shared responsibility model for an EC2 workload, who is responsible for patching the guest operating system and configuring security groups?',
          options: ['AWS, because it owns the hardware', 'The customer, because those are security IN the cloud', 'Both split every task 50/50', 'An external auditor'],
          answer: 1,
          why: 'The provider secures the infrastructure OF the cloud; the customer secures what runs IN it — guest OS patching, security groups, IAM, data and configurations.'
        },
        {
          q: 'A team wants to reduce the blast radius if credentials are compromised. Which IAM principle should it apply?',
          options: ['Grant administrator access to avoid blocked deployments', 'Share one long-lived access key across services', 'Least privilege — only the permissions needed for each task', 'Disable MFA so automation runs faster'],
          answer: 2,
          why: 'Least privilege limits permissions to the actions required, shrinking what an attacker can do with stolen credentials. Explicit deny overrides allow, and anything not allowed is denied.'
        },
        {
          q: 'A company stores sensitive customer records in S3 and replicates them to another region. How should it protect the records?',
          options: ['Encrypt at rest only, because replication networks are private', 'Encrypt in transit only, because disks are already isolated', 'Use both encryption at rest and encryption in transit', 'Disable encryption to reduce replication latency'],
          answer: 2,
          why: 'Sensitive data needs both: encryption at rest makes stolen disks and backups unreadable, and encryption in transit (TLS) stops interception or tampering on the network.'
        },
        {
          q: 'What is the main benefit of using AWS KMS for encryption keys?',
          options: ['It stores plaintext keys in code repositories for fast deploys', 'It centrally manages keys with rotation, auditing and controlled access', 'It eliminates the need for IAM policies', 'It makes object storage free of charge'],
          answer: 1,
          why: 'KMS is a centralized key management service: rotation, auditing and access control reduce risk and operational complexity. Key policies restrict who can use or decrypt a key.'
        },
        {
          q: 'Instances in a private subnet must install security patches from the internet without receiving public IPs. What is the correct design?',
          options: ['Assign public IPs to every instance and open SSH to the world', 'Route outbound traffic through a NAT Gateway in a public subnet and keep security groups restrictive', 'Move the instances to a public subnet and disable security groups', 'Copy patches manually and disable logging'],
          answer: 1,
          why: 'Private subnets reach the internet outbound through a NAT Gateway in a public subnet. The instances keep no public IPs and stay unreachable from inbound internet traffic.'
        },
        {
          q: 'Which statement correctly compares security groups and network ACLs?',
          options: ['Security groups are stateless subnet firewalls; NACLs are stateful instance firewalls', 'Security groups are stateful and allow-only at the instance level; NACLs are stateless with allow and deny rules at the subnet level', 'Both are stateful and support deny rules at the subnet level', 'NACLs protect individual instances; security groups protect subnets'],
          answer: 1,
          why: 'Security groups attach to instances/ENIs, are stateful and allow-only. NACLs guard subnets, are stateless (return traffic must be allowed explicitly) and support allow and deny rules evaluated in order.'
        },
        {
          q: 'A static website is served from S3 through CloudFront with S3 Block Public Access enabled. What keeps the S3 origin private while allowing CloudFront to read content?',
          options: ['Disable Block Public Access and make the bucket public-read', 'Use ACLs set to public while denying bucket policies', 'Use CloudFront Origin Access Control (OAC) and a bucket policy that allows the distribution', 'Create presigned URLs for every asset request from browsers'],
          answer: 2,
          why: 'Keep Block Public Access ON, let CloudFront authenticate with OAC, and grant access in the bucket policy only to that distribution. Presigned URLs are for temporary private-object access, not public websites.'
        },
        {
          q: 'The security team sees SQL injection attempts against a web app and wants to reduce risk while minimizing false positives. What should it do?',
          options: ['Apply AWS WAF managed rules, tune custom rules with logging, and monitor false positives', 'Block all traffic with a default deny and whitelist customers until complaints stop', 'Rely only on ALB security groups and network ACLs', 'Use one generic regex for every vulnerability pattern'],
          answer: 0,
          why: 'WAF operates at Layer 7. Start with managed rule groups, add tuned custom rules, enable logging, and monitor false positives while keeping protections current.'
        },
        {
          q: 'An audit requires tamper-evident logs of API activity across all accounts. Which setup is correct?',
          options: ['Enable CloudTrail only during incidents and store trails locally', 'Rotate S3 buckets frequently and rely on manual reviews', 'Enable an organization CloudTrail trail with log file validation, deliver to a centralized account, and monitor integrity checks', 'Keep trails in the same account with no validation and spot-check occasionally'],
          answer: 2,
          why: 'CloudTrail logs API activity. Log file validation lets you verify log integrity after delivery; an organization trail with a centralized, restricted account makes tampering much harder and supports audit.'
        },
        {
          q: 'A backup policy must survive both a regional outage and compromise of the production account. What should be done?',
          options: ['Keep versioning in the same bucket only', 'Replicate to a separate backup account and another region, keep versioning on, and use ownership override', 'Disable versioning and rely on lifecycle expiration', 'Store copies on instance disks in one Availability Zone'],
          answer: 1,
          why: 'Cross-region replication survives a regional failure; a separate backup account with ownership override protects copies from production-account compromise. Versioning guards against overwrites and deletions.'
        }
      ]
    },
    3: {
      next: 'Hour 4',
      pass: 8,
      items: [
        {
          q: 'A database on EC2 shows latency spikes; its gp2 volumes rely on burst credits. Which change gives predictable IOPS within budget?',
          options: [
            'Move the database to instance store volumes and rely on them for durability',
            'Provision gp3 volumes with the required baseline IOPS and throughput, then monitor and adjust',
            'Use magnetic volumes because rotational media gives predictable database latency',
            'Overprovision capacity tenfold and accept idle costs for predictability'
          ],
          answer: 1,
          why: 'gp3 lets you provision baseline IOPS and throughput independently of volume size, so performance is predictable under load. Instance store is ephemeral; gp2 burst credits can run out; overprovisioning wastes money.'
        },
        {
          q: 'Log archives are rarely read but must be kept for a year. The team wants lower storage cost after 30 days. Which lifecycle approach is best?',
          options: [
            'Keep everything in S3 Standard and delete manually after a year',
            'Transition to a colder tier such as Glacier Flexible Retrieval after 30 days, choose a retrieval class that fits restore needs, and expire after 365 days — documenting restore windows',
            'Transition to Deep Archive after 30 days and promise instant retrieval',
            'Disable versioning and delete previous versions immediately'
          ],
          answer: 1,
          why: 'Lifecycle rules lower long-term storage cost, but cold tiers add retrieval time and fees. Choose a tier that matches how quickly restores are needed, and plan expiration and restore windows explicitly.'
        },
        {
          q: 'Mobile clients upload 5 GB files over unreliable cellular networks. Which approach improves reliability while conserving server resources?',
          options: [
            'Proxy uploads through application servers, storing parts in RAM before writing to S3',
            'Use single PUT operations; retries on failures eventually succeed for multi-gigabyte objects',
            'Use multipart uploads with presigned part URLs, checksums and resume of failed parts',
            'Disable checksums because TCP guarantees integrity on unreliable networks'
          ],
          answer: 2,
          why: 'Multipart upload splits large objects into parts; presigned part URLs let clients upload directly to S3, checksums verify integrity and failed parts can be resumed. Single PUT over cellular is fragile and RAM proxying wastes server memory.'
        },
        {
          q: 'During peak hours, analytics queries slow the OLTP primary. Which design protects production writes while enabling read-heavy analytics safely?',
          options: [
            'Route reads to a read replica, monitor replication lag, throttle analytics if lag grows, and keep Multi-AZ on the primary',
            'Promote the read replica permanently and point all reads and writes at it',
            'Use the Multi-AZ standby to serve analytics queries',
            'Disable Multi-AZ and backups to reduce load on the primary'
          ],
          answer: 0,
          why: 'Read replicas offload read-only and analytics traffic asynchronously; monitor lag and throttle analytics if it grows. Multi-AZ is a synchronous standby for failover, not read scaling — and it must remain on the primary.'
        },
        {
          q: 'A serverless API using API Gateway, Lambda and DynamoDB suffers hot partitions under heavy writes. Which mitigation improves distribution and throughput?',
          options: [
            'Throttle client requests randomly and rely on retries when writes stall',
            'Redesign partition keys with higher cardinality, adopt adaptive capacity, batch writes and use on-demand throughput prudently',
            'Switch to a single fixed partition key and add GSIs to guarantee perfect balance',
            'Move to one normalized relational instance to simplify scaling'
          ],
          answer: 1,
          why: 'Hot partitions come from low-cardinality or uneven keys. Redesign keys for high cardinality (or shard writes), use adaptive capacity and batch writes, and consider on-demand capacity. Random throttling and a single key make the problem worse.'
        },
        {
          q: 'A relational MySQL-compatible workload varies sharply and the team wants minimal operational overhead. Which configuration balances cost and performance?',
          options: [
            'Self-manage a single-node database and scale it manually',
            'Use Aurora Serverless v2 with an appropriate capacity range, monitor scaling events and tune connections and timeouts for bursts',
            'Provision the largest fixed instance permanently and avoid autoscaling',
            'Replace the relational database with DynamoDB and emulate joins'
          ],
          answer: 1,
          why: 'Aurora Serverless v2 scales relational capacity within a configured range for variable workloads. Monitor scaling and tune connection pools/timeouts. It preserves relational joins and transactions; DynamoDB is not a drop-in relational replacement.'
        },
        {
          q: 'Batch S3 uploads create spikes that overwhelm Lambda workers capped at concurrency five. Which design manages backpressure within the limit?',
          options: [
            'Add an SQS queue between S3 and Lambda, keep reserved concurrency at five, tune visibility timeout, add DLQ + redrive and alarm on queue age',
            'Have Lambda poll S3 directly with long polling to bypass SQS and simplify error handling',
            'Raise Lambda concurrency to unlimited during spikes and remove reserved concurrency',
            'Push notifications to clients to retry uploads faster and accept occasional data loss'
          ],
          answer: 0,
          why: 'A queue buffers spikes so Lambda drains at a controlled rate. Keep reserved concurrency at five, tune the visibility timeout, send poison messages to a DLQ with redrive, and alarm on queue age. Polling S3 or unlimited concurrency overloads downstream.'
        },
        {
          q: 'A legacy web tier keeps sessions in local files. Which approach enables horizontal scaling without sticky sessions?',
          options: [
            'Keep local session files and replicate them periodically with cron',
            'Enable sticky sessions permanently and scale instances manually',
            'Externalize sessions to a shared store such as ElastiCache or DynamoDB so any instance can serve any request',
            'Disable sessions and ask clients to resend credentials on every request'
          ],
          answer: 2,
          why: 'Putting session state in a shared store keeps the web tier stateless, so load balancers can send any request to any instance. Sticky sessions and local files couple users to instances and break easy failover/scaling.'
        },
        {
          q: 'A backend occasionally overloads and the business wants fair limits for API clients. What should be configured?',
          options: [
            'API Gateway usage plans with API keys, method and burst throttling, and clear quota communication to clients',
            'Disable throttling and rely solely on backend autoscaling to absorb all traffic',
            'Use network ACLs to rate-limit HTTP API requests at the packet level',
            'Replace API Gateway with S3 static website hosting for better throttling'
          ],
          answer: 0,
          why: 'Usage plans + API keys identify clients and apply per-client quotas and rates; method/burst throttling protects the backend while giving fair limits. Network ACLs are packet-level and cannot enforce API quotas; S3 cannot host dynamic APIs.'
        },
        {
          q: 'A nightly cleanup job overruns and sometimes misses items. Which improvement provides predictability and visibility without overprovisioning?',
          options: [
            'Increase the function timeout and hope nightly variations finish',
            'Run cleanup in parallel heavy functions at maximum concurrency',
            'Use an EventBridge scheduled rule to invoke a lightweight idempotent Lambda with detailed metrics and alarms',
            'Replace scheduling with manual scripts executed by operators'
          ],
          answer: 2,
          why: 'EventBridge scheduled rules reliably trigger work; keep the function lightweight and idempotent, and add detailed metrics and alarms to spot overruns. Manual scripts are error-prone, and heavy parallel functions overprovision and create unexpected charges.'
        }
      ]
    },
    4: {
      "next": "Hour 5",
      "pass": 8,
      "items": [
        {
          "q": "Under the shared responsibility model, which task belongs to the customer for an application running on cloud virtual machines?",
          "options": [
            "Configuring IAM permissions, securing data and patching the guest OS",
            "Patching the hypervisor layer",
            "Physical security of the data-centre buildings",
            "Maintaining the provider backbone network"
          ],
          "answer": 0,
          "why": "The provider secures security OF the cloud (facilities, hardware, core network). The customer owns security IN the cloud: data, identities, permissions, configurations and the guest OS on IaaS."
        },
        {
          "q": "A business can tolerate at most two hours of downtime but no more than 15 minutes of lost transactions. Which statement is correct?",
          "options": [
            "RTO is 15 minutes and RPO is 2 hours",
            "RTO is 2 hours and RPO is 15 minutes",
            "RTO and RPO are both 15 minutes",
            "RPO is 2 hours and RTO is 15 minutes"
          ],
          "answer": 1,
          "why": "RTO (Recovery Time Objective) is the maximum acceptable downtime — 2 hours. RPO (Recovery Point Objective) is the maximum acceptable data loss — 15 minutes."
        },
        {
          "q": "Which statement best contrasts fault tolerance with high availability?",
          "options": [
            "They are identical; only the names differ",
            "High availability keeps operating through a component failure without interruption; fault tolerance recovers quickly after downtime",
            "Fault tolerance keeps the system operating through component failure using redundancy; high availability minimizes downtime and recovers quickly",
            "Fault tolerance relies on nightly backups; high availability relies on manual restarts"
          ],
          "answer": 2,
          "why": "Fault tolerance absorbs a failure and keeps running using redundant components and graceful degradation. High availability aims to minimize downtime and recover quickly, accepting a brief interruption."
        },
        {
          "q": "During a flash sale, an online store automatically adds capacity during the spike and removes it afterwards. Which property is this?",
          "options": [
            "Fault tolerance",
            "Observability",
            "Stateless design",
            "Elasticity"
          ],
          "answer": 3,
          "why": "Elasticity is automatic addition and removal of capacity as demand changes, avoiding overprovisioning while maintaining service quality. Manual ticket-based capacity changes are the opposite."
        },
        {
          "q": "A team replaces a single large virtual machine with several identical smaller instances behind a load balancer. Which scaling approach is this?",
          "options": [
            "Horizontal scaling",
            "Vertical failover",
            "Elastic storage tiering",
            "Vertical scaling"
          ],
          "answer": 0,
          "why": "Horizontal scaling (scale out) adds more nodes behind a load balancer. Vertical scaling (scale up) makes one node bigger. Stateless services scale out easily."
        },
        {
          "q": "Why are stateless web tiers preferred for horizontal scaling?",
          "options": [
            "They keep session data locally so each instance is independent",
            "They externalize session state so any instance can serve any request",
            "They prevent load balancers from distributing traffic",
            "They eliminate the need for monitoring"
          ],
          "answer": 1,
          "why": "With sessions in a shared store, any replica can serve any request. Local session files or in-memory state force stickiness and break scaling and failover."
        },
        {
          "q": "A finance team moves from buying servers upfront to paying monthly for cloud usage. Which shift does this describe?",
          "options": [
            "Fixed to variable costs with no capital expense ever",
            "OpEx to CapEx",
            "CapEx to OpEx with usage-based spending",
            "CapEx to free services with no costs"
          ],
          "answer": 2,
          "why": "Cloud shifts much of IT spending from upfront capital expense (CapEx) to pay-as-you-go operating expense (OpEx), aligning cost with usage. It does not make cloud free."
        },
        {
          "q": "Why do enterprises often federate cloud access with their corporate identity provider?",
          "options": [
            "Federation disables least privilege automatically",
            "Federation removes the need for audit logging",
            "Federation requires separate local passwords for every cloud account",
            "Federation provides single sign-on and central lifecycle management, reducing credential sprawl"
          ],
          "answer": 3,
          "why": "Federation lets users sign in with corporate identities: single sign-on, central joiner/mover/leaver handling and fewer local cloud passwords. It complements logging and least privilege; it does not replace them."
        },
        {
          "q": "Which statement correctly contrasts containers with virtual machines?",
          "options": [
            "Containers share the host kernel and start quickly; VMs provide stronger isolation but take longer to boot",
            "Containers each include a full guest OS kernel; VMs share the host kernel",
            "VMs start faster than containers because they skip the OS",
            "Containers provide stronger isolation than VMs because they virtualize hardware"
          ],
          "answer": 0,
          "why": "Containers package the app and dependencies and share the host kernel, so they are lightweight and fast. Each VM runs its own OS, giving stronger isolation with slower startup."
        },
        {
          "q": "Two VPCs both use 10.0.0.0/16 and peering between them fails. What is the root cause and prevention lesson?",
          "options": [
            "Peering needs overlapping CIDRs to translate routes",
            "VPC peering requires non-overlapping CIDR blocks; plan address ranges up front",
            "Peering only works inside one Availability Zone",
            "Security groups block all peering traffic permanently"
          ],
          "answer": 1,
          "why": "VPC peering cannot route between overlapping address ranges. Plan non-overlapping CIDRs for every VPC and future peer before deployment; fixing overlaps later requires renumbering and updating routes and security groups."
        }
      ]
    },
    5: {
      "next": "Hour 6",
      "pass": 8,
      "items": [
        {
          "q": "A documentation site served from S3 fails to load assets while Block Public Access must stay enabled. What is the correct fix?",
          "options": [
            "Attach a public-read ACL to every object and keep the bucket policy private",
            "Use CloudFront with Origin Access Control and a bucket policy that allows only that distribution, keeping Block Public Access on",
            "Generate a new presigned URL for every asset request from the browser",
            "Disable Block Public Access and make all objects public-read"
          ],
          "answer": 1,
          "why": "CloudFront can read a private S3 bucket through OAC plus a bucket policy that permits only that distribution. Block Public Access stays enabled. Making objects public or disabling BPA removes the guardrail."
        },
        {
          "q": "A retail site struggles during sales events due to heavy read traffic. It needs better read scalability without a major refactor. What should it do?",
          "options": [
            "Only enlarge the primary instance",
            "Disable synchronous replication and accept eventual consistency for failover",
            "Add read replicas and route read traffic to them, keeping Multi-AZ for writes",
            "Put a cache before all queries, including writes, and promise linear scalability"
          ],
          "answer": 2,
          "why": "Read replicas offload read-heavy traffic while Multi-AZ keeps a synchronous standby for automatic failover. It scales reads with minimal application change; disabling Multi-AZ or only resizing the primary does not solve the pattern."
        },
        {
          "q": "Batch uploads create spikes while the upload-processing Lambda must run with at most five concurrent workers. Which design manages back-pressure correctly?",
          "options": [
            "Raise Lambda concurrency to unlimited during spikes",
            "Poll S3 directly from Lambda instead of using a queue",
            "Push retry notifications to clients and accept occasional data loss",
            "Buffer events in SQS with a visibility timeout, set Lambda reserved concurrency to 5, and use a DLQ with redrive"
          ],
          "answer": 3,
          "why": "SQS absorbs the burst so Lambda drains at a controlled rate. Reserved concurrency caps workers at five, visibility timeout hides in-flight messages, and a DLQ with redrive isolates poison messages."
        },
        {
          "q": "A DynamoDB-backed serverless API suffers hot partitions under heavy writes. Which mitigation improves distribution and throughput?",
          "options": [
            "Redesign partition keys with high cardinality, use adaptive capacity, batch writes and on-demand throughput prudently",
            "Throttle clients randomly and rely on retries",
            "Use a single fixed partition key for every item",
            "Switch to one normalized relational instance with stronger constraints"
          ],
          "answer": 0,
          "why": "Hot partitions come from low-cardinality or uneven keys. High-cardinality keys spread items, adaptive capacity and batching smooth bursts, and on-demand absorbs unpredictable spikes. A single key makes hotspots worse."
        },
        {
          "q": "EC2 instances in private subnets must download security patches but must not have public IP addresses. What should be configured?",
          "options": [
            "Manual package copying by operators from a bastion host",
            "A NAT Gateway in a public subnet with a route from the private subnet, keeping security groups restrictive",
            "An Internet Gateway attached directly to the private subnet route table",
            "Public IPs on each instance with SSH open to the world"
          ],
          "answer": 1,
          "why": "Private subnet route tables send outbound traffic to a NAT Gateway in a public subnet. Instances reach updates without public IPs or unsolicited inbound access. Restrictive security groups limit outbound destinations."
        },
        {
          "q": "Operations needs timely, actionable alerts when the load balancer returns server errors. Which setup is best?",
          "options": [
            "CPU-only alarms that make responders infer HTTP failures indirectly",
            "Context-free SMS for every metric spike",
            "An alarm on ALB 5XX responses routed through SNS to email and chat, including runbook links and dashboards",
            "Weekly aggregated summaries of all metrics"
          ],
          "answer": 2,
          "why": "ALB 5XX alarms track real server-side request failures. SNS fans out to email and chat, while runbook links and dashboards give responders context so they can act quickly."
        },
        {
          "q": "Log archives move to Glacier after 30 days and expire after 365 days. Which statement best captures the trade-off?",
          "options": [
            "Lifecycle rules guarantee instant retrieval from all archive tiers",
            "Lifecycle rules disable versioning and delete previous versions automatically",
            "Archiving removes the need for separate backups and disaster recovery",
            "Storage cost drops but retrieval latency and fees rise; plan restore windows and choose a retrieval class that fits"
          ],
          "answer": 3,
          "why": "Colder S3 tiers lower storage cost but add retrieval latency and fees. Match retrieval class and restore window to the business need. Lifecycle is retention, not backup or DR."
        },
        {
          "q": "A latency-sensitive microservice has predictable daily traffic swings. Which scaling configuration keeps latency steady while controlling cost?",
          "options": [
            "Target tracking on p95 latency with a modest floor and ceiling, plus a capacity provider for cost-aware balancing",
            "Manual capacity changes triggered by chat commands",
            "Scaling only on average CPU while ignoring latency",
            "Fixed capacity sized for the daily peak"
          ],
          "answer": 0,
          "why": "Target tracking on p95 latency reacts to the user-perceived signal. The floor protects baseline traffic, the ceiling caps spend, and a capacity provider balances tasks across the cluster within cost constraints."
        },
        {
          "q": "What does setting reserved concurrency to 5 on the upload-processing Lambda achieve?",
          "options": [
            "It makes the Lambda run five times faster per message",
            "It caps the function at five concurrent invocations, protecting downstream systems and guaranteeing capacity for that function",
            "It disables the dead-letter queue automatically",
            "It guarantees exactly-once processing of every SQS message"
          ],
          "answer": 1,
          "why": "Reserved concurrency limits the function to at most five simultaneous executions and reserves that capacity for it. It does not provide exactly-once processing; idempotency and a DLQ handle duplicates and failures."
        },
        {
          "q": "What does a NAT Gateway allow for instances in a private subnet?",
          "options": [
            "Automatic assignment of public IP addresses to instances",
            "Unsolicited inbound connections from the internet",
            "Outbound-initiated internet access while blocking unsolicited inbound connections",
            "Direct peering with every VPC in the region"
          ],
          "answer": 2,
          "why": "Instances in a private subnet route outbound traffic through a NAT Gateway in a public subnet. Return traffic is allowed for initiated connections, but the internet cannot initiate new inbound connections to the instances."
        }
      ]
    },
    6: {
      "next": "Hour 7",
      "pass": 8,
      "items": [
        {
          "q": "Analytics queries are slowing the production OLTP database. Which approach protects production while enabling analytics safely?",
          "options": [
            "Disable Multi-AZ and backups to free capacity for analytics",
            "Promote a read replica permanently and send all reads and writes to it",
            "Route analytics reads to a read replica, keep Multi-AZ on the primary, retain backups and monitor replica lag",
            "Use the Multi-AZ standby as an analytics endpoint"
          ],
          "answer": 2,
          "why": "Read replicas isolate read-only analytics from the OLTP primary. Multi-AZ stays in place for automatic failover, backups remain, and monitoring replica lag shows when analytics reads are stale."
        },
        {
          "q": "A media site serves large assets from S3 and wants to cut origin load and raise the cache hit ratio. Which configuration is best?",
          "options": [
            "Serve assets directly from S3 over the public internet",
            "Expose the bucket publicly and skip CloudFront caching",
            "Use presigned URLs for every asset request and leave default TTLs unchanged",
            "CloudFront with OAC to the private bucket, compression enabled, cache behaviours and TTLs tuned, and regional edge caching"
          ],
          "answer": 3,
          "why": "CloudFront caches assets at edge locations and shields the S3 origin; OAC keeps the bucket private; compression cuts bytes; tuned cache behaviours/TTLs raise the hit ratio; the regional edge cache catches more misses."
        },
        {
          "q": "After two VPCs with overlapping CIDR ranges are connected, inter-service traffic fails. What is the most reliable fix?",
          "options": [
            "Renumber one VPC to a non-overlapping CIDR and update routes and security groups",
            "Use DNS-only routing to bypass the routing conflict",
            "Add more peering connections to translate the overlapping ranges",
            "Keep the overlap and add static routes between subnets"
          ],
          "answer": 0,
          "why": "VPC peering cannot route between overlapping address ranges. Renumbering one VPC and updating subnets, route tables and security groups resolves the conflict deterministically. DNS tricks and extra peers cannot."
        },
        {
          "q": "A legacy web app keeps sessions in local files, and the team wants to scale horizontally without sticky sessions. What should it do?",
          "options": [
            "Enable sticky sessions permanently and scale instances manually",
            "Externalize sessions to a shared store such as ElastiCache or DynamoDB and keep the app tier stateless",
            "Replicate local session files periodically with cron jobs",
            "Disable sessions and force clients to re-authenticate on every request"
          ],
          "answer": 1,
          "why": "A shared session store lets any instance serve any request, so load balancing, rolling deploys and failover no longer depend on stickiness. Local files with cron sync are racy and brittle."
        },
        {
          "q": "A nightly cleanup Lambda sometimes overruns its time limit. Which improvement gives predictability and visibility without overprovisioning?",
          "options": [
            "Run many heavy cleanup functions in parallel at maximum concurrency",
            "Increase the timeout and hope variations finish in time",
            "Use an EventBridge schedule, keep the function lightweight and idempotent with bounded increments, and add detailed metrics and alarms",
            "Replace scheduled automation with manual operator scripts"
          ],
          "answer": 2,
          "why": "EventBridge reliably triggers the job. Small idempotent increments resume safely after partial runs, while metrics and alarms expose overruns without paying for oversized always-on compute."
        },
        {
          "q": "Security mandates tighter control over a KMS customer managed key. Which practice follows least privilege?",
          "options": [
            "Share one CMK across all teams with broad permissions",
            "Store plaintext data keys in code repositories for faster startup",
            "Disable automatic rotation to reduce complexity",
            "Define strict key policies, enable rotation, and restrict decrypt permissions to the required principals"
          ],
          "answer": 3,
          "why": "Strict key policies define who may use the key, rotation limits the lifetime of key material, and restricting decrypt to required principals shrinks the blast radius if a role is compromised."
        },
        {
          "q": "A team wants to prevent data exfiltration by limiting S3 access to private networks. Which configuration meets the goal?",
          "options": [
            "An S3 VPC gateway endpoint with a bucket policy that allows access only from the VPC and denies direct internet paths",
            "Public S3 endpoints with strict bucket ACLs",
            "Allowlisting corporate IP ranges for developer uploads over the internet",
            "Disabling bucket encryption so network isolation is the only control"
          ],
          "answer": 0,
          "why": "A gateway endpoint routes S3 traffic privately from the VPC. A bucket policy conditioned on the VPC/endpoint and explicitly denying non-VPC access blocks public internet paths. Encryption is separate from network reachability."
        },
        {
          "q": "Which AWS feature lets workloads in a VPC reach S3 over a private path without traversing the public internet?",
          "options": [
            "NAT Gateway",
            "S3 VPC gateway endpoint",
            "An S3 bucket ACL set to private",
            "Internet Gateway"
          ],
          "answer": 1,
          "why": "A VPC gateway endpoint provides a private route from the VPC to S3. NAT Gateways provide outbound internet egress; an Internet Gateway connects public subnets to the internet; a private ACL does not create a private network path."
        },
        {
          "q": "Why should a team keep Multi-AZ enabled when it adds a read replica to handle analytics?",
          "options": [
            "Multi-AZ replaces the need for backups",
            "The Multi-AZ standby is used to serve analytics queries",
            "Multi-AZ provides the synchronous standby and automatic failover for the primary, while the replica handles read scale",
            "Multi-AZ automatically converts the replica into the primary for analytics"
          ],
          "answer": 2,
          "why": "Multi-AZ is a synchronous standby for failover and is not a read-scaling endpoint. Read replicas serve read-heavy traffic asynchronously. Keeping Multi-AZ and backups preserves resilience while analytics use the replica."
        },
        {
          "q": "Sessions are moved to a shared store, but one service still writes session data to local disk. What is the likely consequence?",
          "options": [
            "Load balancing becomes impossible because the shared store rejects requests",
            "Replication lag automatically heals the local files",
            "No effect — local disk writes are replicated by the load balancer",
            "Users become tied to specific instances, so scaling in or instance failure loses their sessions"
          ],
          "answer": 3,
          "why": "Any local session state recouples users to a single instance. Without stickiness those requests fail on other instances; with stickiness scaling and failover break. All session reads and writes must go to the shared store."
        }
      ]
    },
    7: {
      "next": "Hour 8",
      "pass": 8,
      "items": [
        {
          "q": "Standard SQS delivers some messages more than once and a few messages keep failing. What should the consumer do?",
          "options": [
            "Increase the visibility timeout to zero to retry faster",
            "Delete messages before processing so duplicates never occur",
            "Assume standard SQS guarantees exactly-once delivery",
            "Use idempotent processing with deduplication keys, delete after success, and send failures to a DLQ with redrive"
          ],
          "answer": 3,
          "why": "Standard queues are at-least-once, so consumers must be idempotent using dedupe keys and only delete after success. A DLQ captures poison messages for inspection and later redrive."
        },
        {
          "q": "Product wants near real-time KPIs from application logs while controlling cost. Which design is best?",
          "options": [
            "Subscribe CloudWatch Logs to Lambda to aggregate metrics, sample prudently, and publish custom metrics with alarms on critical thresholds",
            "Ship every log line at full fidelity to an external analytics system",
            "Rely on CPU metrics only and estimate product KPIs from instance count",
            "Write logs only to instance disks and run a shell script nightly"
          ],
          "answer": 0,
          "why": "A Logs subscription invokes Lambda as new records arrive, turning them into custom metrics in near real time. Sampling controls volume and cost; alarms watch critical thresholds rather than everything."
        },
        {
          "q": "An A/B test must shift traffic to a new version while limiting the blast radius of a bad release. Which strategy fits?",
          "options": [
            "Flip 100% of traffic at once and roll back only if complaints arrive",
            "Start with a small weight on the new version, gate promotion on health checks and KPIs, increase gradually, and keep fast rollback",
            "Send 50% random traffic immediately and ignore health checks",
            "Split traffic by source IP forever with static ratios"
          ],
          "answer": 1,
          "why": "A small starting weight limits exposure. Health checks and KPIs gate each step up, and a fast rollback path returns traffic to the last known-good version if metrics regress."
        },
        {
          "q": "One instance behind a load balancer intermittently fails health checks. What is the best operational response?",
          "options": [
            "Raise the unhealthy threshold to delay detection",
            "Send all traffic to a healthy instance permanently and ignore the root cause",
            "Remove the instance from the target group, capture diagnostics, fix it, and re-register only when health checks pass consistently",
            "Disable health checks so the flapping stops"
          ],
          "answer": 2,
          "why": "Removing the failing target stops traffic reaching it. Diagnostics preserve evidence for root-cause analysis, and only consistently healthy instances should return to the target group."
        },
        {
          "q": "Mobile clients upload 5 GB files over unreliable cellular networks. Which approach improves reliability and conserves server resources?",
          "options": [
            "Proxy uploads through application servers and buffer parts in RAM",
            "Retry single PUT uploads until the whole object succeeds",
            "Disable checksums because TCP guarantees integrity",
            "Multipart uploads with presigned part URLs, checksums and resume of only failed parts"
          ],
          "answer": 3,
          "why": "Multipart upload splits the object into parts; presigned part URLs let clients upload directly to S3; checksums verify integrity; only failed parts need retrying after a drop. Servers never buffer the file in memory."
        },
        {
          "q": "Which statement correctly describes security groups and network ACLs?",
          "options": [
            "Security groups are stateful allow-only instance controls; NACLs are stateless subnet controls with ordered allow/deny rules that need return traffic allowed",
            "Security groups are stateless; NACLs automatically allow return traffic",
            "NACLs attach to instances and security groups attach to subnets",
            "Both are stateless and evaluated in numbered order"
          ],
          "answer": 0,
          "why": "Security groups attach to ENIs/instances, are stateful and allow-only. NACLs attach to subnets, are stateless, evaluated in rule order, and require explicit rules for return traffic including ephemeral ports. Troubleshoot both layers together."
        },
        {
          "q": "Audit requires tamper-evident API activity logs that survive a compromised member account. What is the best setup?",
          "options": [
            "Enable CloudTrail only during incidents and turn it off afterwards",
            "Use an organization trail with log file validation that delivers to a centralized restricted logging account and monitor integrity checks",
            "Keep trails only in each member account with occasional spot checks",
            "Rotate S3 bucket names frequently and assume attackers cannot follow them"
          ],
          "answer": 1,
          "why": "CloudTrail with log file validation produces digest files that detect modification or deletion. Writing to a centralized restricted account makes tampering harder and survives compromise of a member account."
        },
        {
          "q": "A relational workload with joins and transactions spikes unpredictably and the team wants minimal operational overhead. Which option fits?",
          "options": [
            "Fixed oversized instances with autoscaling disabled",
            "A self-managed single-node database on one VM",
            "Aurora Serverless v2 with an appropriate capacity range, monitoring scaling events and query performance along with connection tuning",
            "DynamoDB with joins emulated in application code"
          ],
          "answer": 2,
          "why": "Aurora Serverless v2 scales relational capacity in fine increments within a configured range while keeping SQL joins and transactions. Monitor scaling and query performance, and tune connection pools for bursts."
        },
        {
          "q": "A NACL allows inbound HTTPS from the internet but responses never reach clients. What is the likely cause?",
          "options": [
            "Security groups are stateless and are blocking the return traffic",
            "HTTPS cannot traverse a NAT Gateway",
            "The Internet Gateway requires an explicit NACL deny rule",
            "NACLs are stateless, so outbound return traffic to ephemeral client ports must also be allowed"
          ],
          "answer": 3,
          "why": "NACLs are stateless: every flow needs rules in both directions, including outbound traffic to ephemeral ports for return packets. Security groups are stateful and automatically allow return traffic for permitted connections."
        },
        {
          "q": "Which scenario is the strongest fit for Aurora Serverless v2?",
          "options": [
            "A variable relational workload needing SQL joins and transactions with minimal operations overhead",
            "Static website assets accessed by URL at internet scale",
            "A strict key-value workload on a single fixed partition key",
            "Archival storage read once a year"
          ],
          "answer": 0,
          "why": "Aurora Serverless v2 is a relational engine (MySQL/PostgreSQL compatible) that scales capacity within a range, so it suits variable SQL workloads needing joins and transactions without permanently oversized instances. Static assets belong in S3; archival storage is S3 cold tiers."
        }
      ]
    },
    8: {
      "next": "Hour 9",
      "pass": 8,
      "items": [
        {
          "q": "Backups must survive both production-account compromise and a regional outage. Which design is best?",
          "options": [
            "Cross-region replicate to a separate backup account with a bucket policy protecting replicas, enable ownership override and keep versioning on",
            "Rely on lifecycle expiration to move objects out of production",
            "Keep replicated copies inside the same production account and region",
            "Disable versioning to simplify replication of current objects only"
          ],
          "answer": 0,
          "why": "CRR to another region survives regional failure; a separate backup account survives production-account compromise; ownership override keeps replica ownership in the backup account; versioning protects against overwrites and deletions."
        },
        {
          "q": "An API backend is overwhelmed by traffic from a few heavy clients, and the business wants fair limits for everyone. What should be configured?",
          "options": [
            "Use network ACLs to rate-limit HTTP API requests at packet level",
            "API Gateway usage plans and API keys, method throttling and burst limits, with clear quota communication to clients",
            "Disable throttling so clients never see rate-limit errors",
            "Rely only on backend autoscaling during sudden spikes"
          ],
          "answer": 1,
          "why": "Usage plans and API keys identify clients and apply quotas; method throttling and burst limits cap request rates to protect downstream services. Clear quota communication keeps limits fair. NACLs are packet-level and cannot enforce API quotas."
        },
        {
          "q": "Security reports SQL injection attempts against a web application. Which step reduces risk while preserving legitimate traffic?",
          "options": [
            "Rely only on ALB security groups and NACLs to block SQL injection",
            "Use a single regular expression intended to cover every exploit class",
            "Apply WAF managed rules, tune custom rules with logging, and monitor false positives while keeping protections updated",
            "Default-deny all traffic, then whitelist customers as they complain"
          ],
          "answer": 2,
          "why": "AWS WAF inspects HTTP requests at Layer 7. Managed rule groups cover common SQLi patterns immediately, tuned custom rules close application-specific gaps, and logging plus false-positive review keeps legitimate users unblocked."
        },
        {
          "q": "Customers report intermittent failures in the checkout journey before dashboards show problems. What improves early detection and triage?",
          "options": [
            "Waiting for more customer support tickets before investigating",
            "Nightly screenshots of the home page only",
            "Disabling distributed tracing to reduce cost",
            "Scheduled Synthetics canaries for key journeys, capturing screenshots and HAR files on failure, with alerts linked to traces"
          ],
          "answer": 3,
          "why": "Canaries proactively exercise key journeys and capture screenshots and HAR files on failure. Trace links connect the failure to distributed traces so responders can diagnose intermittent issues before customers report them."
        },
        {
          "q": "A database on gp2 volumes shows latency spikes under sustained load even though storage capacity is large. Which change gives predictable IOPS within budget?",
          "options": [
            "Switch to gp3 volumes with the required baseline IOPS and throughput provisioned, then monitor and adjust",
            "Keep gp2 everywhere because burst credits always guarantee sustained performance",
            "Overprovision capacity tenfold on gp2 and accept idle cost",
            "Move to magnetic volumes for lower cost per GB"
          ],
          "answer": 0,
          "why": "gp3 lets you provision IOPS and throughput independently of volume size, so baseline performance stays predictable under sustained load. gp2 relies on burst credits that can deplete; magnetic volumes are unsuitable for databases."
        },
        {
          "q": "An analytics job needs two columns from very large CSV objects in S3 and currently downloads whole objects. What reduces data scanned and network transfer?",
          "options": [
            "Download full objects and filter locally",
            "Use S3 Select to filter the needed rows and columns server-side",
            "Copy objects to a temporary bucket before filtering",
            "Export objects to local disks first"
          ],
          "answer": 1,
          "why": "S3 Select pushes simple SQL-style filtering into S3 and returns only the required subset. Less data is scanned, transferred and processed downstream, cutting cost and pipeline work."
        },
        {
          "q": "Twelve small VPCs each run their own NAT Gateway for occasional outbound traffic. How can the team lower cost while keeping availability?",
          "options": [
            "Create a NAT Gateway in every subnet regardless of traffic",
            "Move all workloads into public subnets with unrestricted internet access",
            "Centralize NAT Gateways in a shared-services VPC with route sharing and balance gateways across Availability Zones",
            "Disable egress and manually sideload packages"
          ],
          "answer": 2,
          "why": "Consolidating underused per-VPC NAT Gateways into a shared-services VPC removes idle hourly charges and management overhead. Gateway-per-AZ balances availability if a zone has a problem."
        },
        {
          "q": "Which statement correctly contrasts gp2 and gp3 EBS volumes?",
          "options": [
            "Both have fixed performance that cannot be adjusted",
            "gp3 is magnetic storage intended for archives",
            "gp2 IOPS and throughput are provisioned independently of size; gp3 relies on burst credits",
            "gp2 baseline performance is tied to volume size plus burst credits, while gp3 lets you provision IOPS and throughput independently"
          ],
          "answer": 3,
          "why": "gp2 performance scales with volume size and can burst using credits, which may deplete under sustained load. gp3 provides a baseline plus independently provisioned IOPS and throughput."
        },
        {
          "q": "Why can’t security groups and NACLs replace AWS WAF for stopping SQL injection?",
          "options": [
            "Security groups and NACLs operate at Layers 3/4 and cannot inspect HTTP request payloads; WAF operates at Layer 7",
            "Security groups can inspect HTTP bodies but only in one region",
            "NACLs only block SQL keywords in encrypted traffic",
            "WAF is a packet-level firewall for TCP ports"
          ],
          "answer": 0,
          "why": "Security groups and NACLs filter by IP, protocol and port. SQL injection hides inside HTTP requests at Layer 7, which is where WAF evaluates managed and custom rules."
        },
        {
          "q": "What does S3 Select primarily reduce for an analytics job?",
          "options": [
            "The need for IAM permissions on the bucket",
            "The amount of data scanned, transferred and processed downstream by filtering server-side",
            "The retrieval latency of Glacier archives",
            "The durability of the source objects"
          ],
          "answer": 1,
          "why": "S3 Select filters rows and columns inside S3 and returns only the needed subset, so less data crosses the network and downstream compute does less work. It does not change durability, permissions or archive restore times."
        }
      ]
    },
    9: {
      "next": "Hour 10",
      "pass": 20,
      "items": [
        {
          "q": "A company uses a managed email and CRM suite where the provider runs everything and users only configure settings. Which service model is this?",
          "options": [
            "PaaS",
            "SaaS",
            "Serverless functions",
            "IaaS"
          ],
          "answer": 1,
          "why": "SaaS delivers finished applications managed by the provider. Customers configure and use the software but do not manage servers, runtimes or the underlying platform."
        },
        {
          "q": "Who is responsible for patching the guest operating system on a cloud virtual machine (IaaS)?",
          "options": [
            "External auditors",
            "The provider",
            "The customer",
            "The hardware vendor"
          ],
          "answer": 2,
          "why": "In IaaS the provider secures the infrastructure OF the cloud, while the customer secures everything IN the cloud: guest OS patching, applications, data, identities and configurations."
        },
        {
          "q": "Which statement best describes an Availability Zone?",
          "options": [
            "A global cache location used only by CDNs",
            "A single rack inside a provider data center",
            "A separate continent-level billing boundary",
            "One or more physically separate data centers within a region, connected to other AZs by low-latency links"
          ],
          "answer": 3,
          "why": "AZs are isolated data centers (or groups of them) inside a region with low-latency links between them. Deploying across AZs limits the blast radius of a failure without going multi-region."
        },
        {
          "q": "Which design improves application availability without going multi-region?",
          "options": [
            "Deploy multiple instances across AZs behind a load balancer",
            "Disable health checks so instances stay registered",
            "Store sessions only on each instance’s local disk",
            "Run one large instance in one AZ"
          ],
          "answer": 0,
          "why": "Spreading instances across AZs removes single points of failure and lets the load balancer route around a failed zone or instance. One instance or one AZ is a single point of failure."
        },
        {
          "q": "An application needs read access to one specific S3 bucket only. Which identity choice follows least privilege?",
          "options": [
            "A user with full S3 access across every account",
            "An IAM role scoped to the required read actions on that bucket",
            "An administrator access key stored in application configuration",
            "A shared root account credential rotated yearly"
          ],
          "answer": 1,
          "why": "Least privilege grants only the actions and resources needed. A scoped IAM role limits the blast radius if compromised; broad admin keys or root credentials multiply the damage."
        },
        {
          "q": "What makes a subnet “public” in a VPC?",
          "options": [
            "Its instances have no route to the internet",
            "An Internet Gateway is attached to the VPC, but no route table entry is needed",
            "Its route table has a route to an Internet Gateway (and instances can have public IPs)",
            "It has more IP addresses than a private subnet"
          ],
          "answer": 2,
          "why": "A public subnet’s route table routes internet-bound traffic to an Internet Gateway, allowing instances with public IPs to communicate with the internet. A private subnet routes outbound traffic through a NAT Gateway instead."
        },
        {
          "q": "Which network control is stateful and supports only allow rules?",
          "options": [
            "Route table",
            "Internet Gateway",
            "Network ACL",
            "Security group"
          ],
          "answer": 3,
          "why": "Security groups attach to ENIs/instances, are stateful and allow-only: return traffic for an allowed request is automatically permitted. NACLs attach to subnets, are stateless, and support ordered allow and deny rules."
        },
        {
          "q": "Which AWS service caches content at edge locations close to users to reduce latency and origin load?",
          "options": [
            "CloudFront",
            "VPC Peering",
            "NAT Gateway",
            "Route 53"
          ],
          "answer": 0,
          "why": "CloudFront is a content delivery network that caches content at edge locations near users, cutting round-trip time and shielding the origin from repeated requests."
        },
        {
          "q": "A team needs to store millions of image files and serve them by URL with virtually unlimited scale. Which storage fits best?",
          "options": [
            "EBS volumes",
            "S3 object storage",
            "ElastiCache",
            "Instance store"
          ],
          "answer": 1,
          "why": "S3 is object storage for whole objects plus metadata, served via API/URL at virtually unlimited scale. EBS is block storage for filesystems and databases; instance store is ephemeral; ElastiCache is an in-memory cache."
        },
        {
          "q": "When is an instance store volume the right choice?",
          "options": [
            "For durable database backups copied across regions",
            "For a static website origin accessed by URL",
            "For temporary high-speed scratch data that can be lost when the instance stops",
            "For retaining audit logs for years"
          ],
          "answer": 2,
          "why": "Instance store is local block storage tied to the host: fast but ephemeral. Data is lost if the instance stops or terminates, so it is only suitable for temporary scratch, buffers and caches."
        },
        {
          "q": "Which AWS service is a managed relational database that supports Multi-AZ failover?",
          "options": [
            "S3",
            "SNS",
            "DynamoDB",
            "RDS"
          ],
          "answer": 3,
          "why": "RDS is a managed relational database service with a Multi-AZ option that maintains a synchronous standby for automatic failover. DynamoDB is key-value NoSQL; S3 is object storage; SNS is pub/sub messaging."
        },
        {
          "q": "Which service is a fully managed key-value NoSQL database designed for consistent single-digit millisecond performance at any scale and hit by hot partitions in case studies?",
          "options": [
            "DynamoDB",
            "CloudFront",
            "CloudTrail",
            "RDS"
          ],
          "answer": 0,
          "why": "DynamoDB is a managed key-value NoSQL database. Hot partitions come from low-cardinality keys and are fixed with high-cardinality keys, adaptive capacity, batching and on-demand throughput."
        },
        {
          "q": "Which managed service is commonly used as an in-memory cache or shared session store?",
          "options": [
            "Route 53",
            "ElastiCache",
            "S3",
            "CloudTrail"
          ],
          "answer": 1,
          "why": "ElastiCache provides managed in-memory caches (such as Redis or Memcached) used to accelerate read-heavy workloads or hold shared session state so app tiers stay stateless."
        },
        {
          "q": "S3 upload bursts overwhelm a Lambda function that must run at most five workers concurrently. Which design is correct?",
          "options": [
            "Send client retries and accept occasional data loss",
            "S3 events invoke Lambda directly with unlimited concurrency",
            "Buffer events in SQS with a visibility timeout, set reserved concurrency to 5 and add a DLQ with redrive",
            "Poll S3 from Lambda with long polling and ignore failures"
          ],
          "answer": 2,
          "why": "SQS buffers the burst so Lambda drains at a controlled rate. Reserved concurrency caps workers at five, visibility timeout hides in-flight messages, and a DLQ with redrive isolates poison messages."
        },
        {
          "q": "A payment system must keep processing transactions even while a component fails, using redundant components and graceful degradation. This design goal is:",
          "options": [
            "Elasticity",
            "Observability",
            "High availability",
            "Fault tolerance"
          ],
          "answer": 3,
          "why": "Fault tolerance keeps the system operating through component failure via redundancy and graceful degradation. High availability accepts a brief interruption and aims to recover quickly."
        },
        {
          "q": "A disaster plan says the business can tolerate 30 minutes of downtime and no more than 5 minutes of lost transactions. Which pair is correct?",
          "options": [
            "RTO = 30 minutes, RPO = 5 minutes",
            "RTO = 30 minutes, RPO = 30 minutes",
            "RTO = 5 minutes, RPO = 5 minutes",
            "RTO = 5 minutes, RPO = 30 minutes"
          ],
          "answer": 0,
          "why": "RTO (Recovery Time Objective) is maximum acceptable downtime — 30 minutes. RPO (Recovery Point Objective) is maximum acceptable data loss — 5 minutes. They drive backup, replication and failover design."
        },
        {
          "q": "A store automatically adds capacity during a traffic spike and removes it afterwards. Which property does this describe?",
          "options": [
            "Data residency",
            "Elasticity",
            "Fault tolerance",
            "Least privilege"
          ],
          "answer": 1,
          "why": "Elasticity automatically adds and removes capacity to match demand, avoiding overprovisioning while preserving service quality."
        },
        {
          "q": "A team wants environments to be repeatable, version-controlled and free of configuration drift. Which practice should it adopt?",
          "options": [
            "Horizontal scaling behind a load balancer",
            "Manual console changes documented in a spreadsheet",
            "Infrastructure as Code (IaC) with templates in version control",
            "Nightly database backups"
          ],
          "answer": 2,
          "why": "IaC stores infrastructure definitions in version control so environments are reproducible and configuration drift becomes visible. It does not replace application testing or runtime monitoring."
        },
        {
          "q": "A documentation site served from S3 fails to load assets while Block Public Access must stay on. What is the best fix?",
          "options": [
            "Attach public-read ACLs to objects",
            "Generate presigned URLs for every asset request",
            "Disable Block Public Access and make objects public",
            "Use CloudFront with OAC and a bucket policy allowing only that distribution, keeping Block Public Access on"
          ],
          "answer": 3,
          "why": "CloudFront reads the private bucket via Origin Access Control plus a bucket policy scoped to the distribution. Block Public Access stays enabled. Public objects or ACLs break the guardrail."
        },
        {
          "q": "Analytics queries are degrading production order processing. Which approach is best?",
          "options": [
            "Route analytics reads to a read replica, keep Multi-AZ and backups on the primary, and monitor replica lag",
            "Promote a read replica and move all writes to it",
            "Use the Multi-AZ standby to serve analytics queries",
            "Disable Multi-AZ and backups to free capacity"
          ],
          "answer": 0,
          "why": "Read replicas isolate read-only analytics from the OLTP primary; Multi-AZ remains for failover; backups are retained; lag monitoring shows when analytics reads are stale."
        },
        {
          "q": "Users lose shopping-cart contents whenever an application instance is replaced. The app runs on several instances behind an ALB. What should change?",
          "options": [
            "Store sessions in local memory on each instance and enable sticky sessions",
            "Externalize sessions to a shared store such as ElastiCache or DynamoDB and make the app tier stateless",
            "Replicate local session files between instances with cron jobs",
            "Reduce the fleet to one instance so sessions never move"
          ],
          "answer": 1,
          "why": "A shared session store lets any healthy instance serve any request, so scaling, rolling deployments and failover no longer lose carts. Sticky sessions and local files couple users to specific instances."
        },
        {
          "q": "Audit wants tamper-evident API activity logs that remain trustworthy even if a member account is compromised. What should be done?",
          "options": [
            "Rename log buckets often so attackers cannot find them",
            "Enable CloudTrail only during suspected incidents",
            "Deliver an organization trail with log file validation to a centralized restricted logging account and monitor integrity checks",
            "Keep separate trails only in each member account with spot checks"
          ],
          "answer": 2,
          "why": "Log file validation produces digest files that detect modification or deletion. A centralized restricted logging account protects evidence from compromise of the member account. Trails should always be on, not only during incidents."
        },
        {
          "q": "An API backend is overloaded by a few heavy clients and the business wants fair per-client limits. Which setup fits?",
          "options": [
            "Move the API to S3 static website hosting",
            "Disable throttling and let autoscaling handle every spike",
            "Network ACLs that drop packets from heavy clients",
            "API Gateway usage plans and API keys with method and burst throttling, plus clear quota communication"
          ],
          "answer": 3,
          "why": "Usage plans and API keys identify clients and apply quotas; method and burst throttling protect downstream services; communicating quotas keeps limits fair. NACLs are packet-level and S3 static hosting cannot serve a dynamic API."
        },
        {
          "q": "Which step best reduces the risk of SQL injection against a web app while keeping legitimate users working?",
          "options": [
            "Apply WAF managed rules, tune custom rules with logging, and monitor false positives",
            "Default-deny all traffic and whitelist customers after complaints",
            "Rely only on security groups and NACLs",
            "Use one regular expression intended to match every exploit class"
          ],
          "answer": 0,
          "why": "WAF inspects HTTP requests at Layer 7. Managed rule groups cover common SQLi patterns, tuned custom rules address app-specific gaps, and logging plus false-positive monitoring avoids blocking legitimate traffic."
        },
        {
          "q": "An analytics job downloads entire multi-gigabyte CSV objects from S3 just to read two columns. Which change cuts data scanned and network transfer?",
          "options": [
            "Download full objects and filter them on an analyst laptop",
            "Use S3 Select to filter the needed rows and columns server-side",
            "Move the objects to Glacier before every query",
            "Copy each object to a temporary bucket before filtering"
          ],
          "answer": 1,
          "why": "S3 Select pushes simple SQL-style filtering into S3 and returns only the required subset, reducing bytes scanned, transferred and processed downstream. Copying objects or downloading everything keeps the cost and delay; Glacier adds restore latency."
        }
      ]
    },
    10: {
      "next": "the exam",
      "pass": 8,
      "items": [
        {
          "q": "Under the shared responsibility model, which task belongs to the cloud provider?",
          "options": [
            "Patching the guest operating system",
            "Configuring customer IAM permissions",
            "Physical security of data centers and the underlying hardware",
            "Encrypting customer data at rest"
          ],
          "answer": 2,
          "why": "The provider secures security OF the cloud: facilities, hardware and core infrastructure. Customers secure everything IN the cloud — data, identities, configurations and guest OS."
        },
        {
          "q": "Which statement correctly distinguishes RTO and RPO?",
          "options": [
            "Both measure storage throughput and latency",
            "RTO applies only to backups; RPO applies only to scaling",
            "RTO is maximum acceptable data loss; RPO is maximum acceptable downtime",
            "RTO is maximum acceptable downtime; RPO is maximum acceptable data loss"
          ],
          "answer": 3,
          "why": "RTO (Recovery Time Objective) = how long the service may be down. RPO (Recovery Point Objective) = how much data loss is acceptable. Together they set backup, replication and failover design."
        },
        {
          "q": "Which statement about security groups is correct?",
          "options": [
            "They are stateful, allow-only, and return traffic for allowed requests is automatically permitted",
            "They support explicit deny rules before allow rules",
            "They are stateless and require explicit return-traffic rules",
            "They attach to subnets and are evaluated in numbered order"
          ],
          "answer": 0,
          "why": "Security groups are stateful, allow-only controls attached to ENIs/instances. Return traffic for an allowed connection is automatically allowed. NACLs are stateless, subnet-level and ordered with allow and deny rules."
        },
        {
          "q": "A team wants to store large immutable files with metadata and serve them via API at scale. Which service fits?",
          "options": [
            "EBS",
            "S3",
            "ElastiCache",
            "RDS"
          ],
          "answer": 1,
          "why": "S3 is object storage for whole objects and metadata. EBS is block storage for filesystems/databases, ElastiCache is in-memory caching, and RDS is a relational database."
        },
        {
          "q": "What is the primary purpose of read replicas in a relational database design?",
          "options": [
            "To encrypt data at rest automatically",
            "To provide synchronous failover for the primary",
            "To offload read traffic and scale reads, while Multi-AZ remains the failover mechanism",
            "To replace backups and disaster recovery"
          ],
          "answer": 2,
          "why": "Read replicas are asynchronous copies used to scale reads and offload reporting/analytics. Multi-AZ is the synchronous standby for automatic failover; replicas do not replace Multi-AZ or backups."
        },
        {
          "q": "A site’s S3 assets fail to load through CloudFront while Block Public Access must remain enabled. What is the correct pattern?",
          "options": [
            "Bypass CloudFront and serve assets directly from public S3 URLs",
            "Generate a presigned URL for every browser asset request",
            "Disable Block Public Access and make objects public-read",
            "Keep Block Public Access on, use Origin Access Control, and allow only the distribution in the bucket policy"
          ],
          "answer": 3,
          "why": "CloudFront accesses a private bucket using OAC plus a bucket policy scoped to the distribution. Block Public Access stays on; public ACLs, disabling BPA or bypassing CloudFront all weaken the design."
        },
        {
          "q": "Standard SQS may deliver the same message twice. What must the consumer do to get exactly-once effects?",
          "options": [
            "Make processing idempotent with dedupe keys and send poison messages to a DLQ with redrive",
            "Set visibility timeout to zero so duplicates arrive faster",
            "Assume standard queues deliver exactly once",
            "Delete the message before processing to avoid duplicates"
          ],
          "answer": 0,
          "why": "Standard queues are at-least-once, so consumers must be idempotent using dedupe keys and delete messages only after success. A DLQ with redrive isolates poison messages for inspection."
        },
        {
          "q": "Which backup design survives both production-account compromise and a regional failure?",
          "options": [
            "Keeping object versions in the same bucket and account",
            "Cross-region replication to a separate backup account with ownership override and versioning enabled",
            "Lifecycle expiration after 365 days",
            "A second bucket in the same region of the same account"
          ],
          "answer": 1,
          "why": "Another region survives regional failure; a separate backup account survives production-account compromise; ownership override keeps replica ownership in the backup account; versioning protects against overwrites and deletions."
        },
        {
          "q": "A relational workload with joins and transactions spikes unpredictably and must stay low-ops. Which option fits best?",
          "options": [
            "A permanently oversized fixed instance",
            "A self-managed single-node database on one VM",
            "Aurora Serverless v2 with an appropriate capacity range, monitoring scaling and query performance",
            "DynamoDB with joins emulated in application code"
          ],
          "answer": 2,
          "why": "Aurora Serverless v2 scales relational capacity within a configured range while preserving SQL joins and transactions. Monitor scaling events and query performance and tune connections for bursts."
        },
        {
          "q": "Which statement about AWS WAF is correct?",
          "options": [
            "It only protects S3 buckets from public access",
            "It enforces per-client API quotas and throttling in place of API Gateway usage plans",
            "It is a packet-level firewall that replaces security groups and NACLs",
            "It inspects HTTP requests at Layer 7, so it can block SQL injection patterns while security groups and NACLs handle IP/protocol/port filtering"
          ],
          "answer": 3,
          "why": "WAF operates at Layer 7 and evaluates HTTP requests against managed and custom rules, including SQLi patterns. Security groups and NACLs filter at Layers 3/4; API quotas and throttling belong to API Gateway usage plans."
        }
      ]
    }
  };

  window.CLOUD_SPRINT = { hours: HOURS, quizzes: QUIZZES };
})();
