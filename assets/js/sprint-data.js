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
      "unlocked": false,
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
      "unlocked": false,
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
      "unlocked": false,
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
      "unlocked": false,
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
      "unlocked": false,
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
      "unlocked": false,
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
      "unlocked": false,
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
    }
  };

  window.CLOUD_SPRINT = { hours: HOURS, quizzes: QUIZZES };
})();
