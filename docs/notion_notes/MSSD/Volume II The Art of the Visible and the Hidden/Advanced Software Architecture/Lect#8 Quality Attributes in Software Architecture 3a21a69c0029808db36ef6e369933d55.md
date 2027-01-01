# Lect#8 Quality Attributes in Software Architecture

# What are Quality Attributes?

## Definition & The "Ilities”

Quality attributes are the non-functional requirements that characterize the overall operation and behavior of the system, rather than specific features.

Commonly referred to as the "Ilities": Scalability, Reliability, Maintainability, Availability, Usability, and Security.

## The Architectural Perspective

While functional requirements define exactly what the system does (its inputs and outputs), quality attributes define how well the system performs its functions.

Architecture is fundamentally shaped by these invisible forces.

## Functional vs. Non-Functional

- **Functional (The What):** "The system must allow a user to securely add an item to a shopping cart."
- **Non-Functional (The How Well)**: "The process of adding an item to the shopping cart must take less than 200 milliseconds to complete under normal load."
- **The Car Analogy**: A car's primary function is to transport you from point A to B. Its quality attributes are its fuel efficiency, crash safety rating, and 0-60 acceleration time.

## Performance: The Speed of Response

### Defining Performance

Performance measures how well a system executes its functions within specific timing constraints. It is heavily dependent on resource utilization and system architecture.

#### Key Metrics

- Latency: Time taken to process a single request.
- Throughput: Total number of requests processed per unit of time (e.g., requests per second).
- Response Time: Total round-trip time from the user's request to completion.

### Performance Bottlenecks

- **Inefficient** **Algorithms**: Code complexity heavily dictates performance. ($O(n)$ VS. $O(log)$)
- **Database** **I/O & Queries**: Missing indexes, complex joins, and excessive disk.
- **Network Latency**: Limited bandwidth, excessive API calls, and geographical distance between servers and users.
- **Resource** **Contention**: Threads waiting on shared resources, heavy usage of locks, or semaphores causing bottlenecks.

### Strategies for Performance Optimization

- Caching: Store frequently accessed data closer to the user (In-Memory caches like Redis, CDNs for static assets, Database query caching).
- Asynchronous Processing: Offload heavy, non-critical tasks to background workers using Message Queues (e.g., RabbitMQ, Kafka).
- Database Optimization: Implement proper database indexing, query rewriting, and analyze execution plans.
- **Load** **Balancing**: Distribute incoming compute load evenly across multiple backend servers to prevent overloading a single node.

## Scalability: Growing with Demand

- **Definition**: The ability of a system to gracefully handle increased load by adding more resources.
- Performance vs. Scalability:  Scalability is about overall capacity, while Performance is about speed.

> 
> 
> 
> A system can be incredibly fast for 10 users (High Performance) but completely crash when 10,000 users log in (Poor Scalability).
> 

### Vertical vs. Horizontal Scaling

- **Vertical Scaling (Scaling Up)**
Involves adding more raw power (CPU, RAM, Storage) to an existing single machine.
    - Pros: Easy to implement, no architectural changes needed.
    - Cons: Limited by a hard hardware ceiling; creates a massive Single Point of Failure.
- **Horizontal Scaling (Scaling Out)**
Involves adding more individual machines to the resource pool.
    - Pros: Virtually limitless scaling; foundational concept of Cloud Computing and Microservices.
    - Cons: Requires complex architectural design.

### Scaling Patterns & Challenges

- **Statelessness Essential** for horizontal scaling. Individual servers shouldn't "remember" user sessions locally; session data must be stored in a shared, centralized cache or database.
- **Database Sharding** Breaking massive monolithic databases into smaller, manageable chunks (shards) distributed across multiple distinct database servers based on a key.
- **Load Balancing** Deploying specialized software or hardware to intelligently distribute incoming network traffic across multiple processing nodes to ensure no single node is overwhelmed.

## Availability: The Promise of Uptime

### Measuring Availability

Availability is the probability that a system is operational and accessible to users when required. It is famously measured in "Nines":

- 99% (Two Nines): ≈ 3.65 days downtime/year.
- 99.9% (Three Nines): ≈ 8.76 hours downtime/year.
- 99.99% (Four Nines): ≈ 52.6 minutes downtime/year.

### Reliability vs. Availability

- Availability Focuses solely on the system being reachable and responding to requests. Important distinction: A system can be technically "available" (it immediately responds to a ping) but completely fail to execute its purpose.
- Reliability The probability that the system performs its intended function without failure or errors over a specific period. A system returning HTTP 200 with corrupted data is Available, but highly Unreliable.

### Achieving High Availability (HA)

- Redundancy: Actively eliminating any Single Points of Failure (SPOF) by duplicating critical components.
- Failover Mechanisms: Implementing systems that automatically detect failures and switch traffic to a standby/replica server instantly.
- Recovery Time Objective (RTO): A critical business metric determining: "How long can we afford for the system to be down before critical damage occurs?"
- Recovery Point Objective (RPO): Another business metric dictating: "How much recent data can we afford to lose during a catastrophic failure?"

## Security: Protecting the System

- **Definition**: The ability to protect data and infrastructure from unauthorized access, use, or destruction.
- **Confidentiality**: Guaranteeing only authorized users can see sensitive data.
- **Integrity**: Ensuring data is not altered or corrupted by unauthorized parties.
- **Availability**: Ensuring authorized users have uninterrupted access when needed.

### Understanding The Attack Surface

- Authentication: Verifying strictly who you are (Passwords, Biometrics, Multi-Factor Authentication).
- Authorization: Verifying what you are allowed to do once inside (Role-Based Access Control - RBAC).
- Common Threats:
    - SQL Injection: Malicious code inserted into database queries.
    - Cross-Site Scripting (XSS): Injecting client-side scripts into web pages.
    - Man-in-the-Middle (MitM): Intercepting unencrypted communications.

### Security by Design

- Principle of Least Privilege.
Every module, service, and user must access only the information and resources absolutely necessary for its legitimate purpose.
- Robust Encryption.
Data must be encrypted both "At Rest" (on disk/databases) and "In Transit" (over networks using TLS/SSL protocols).
- Defense in Depth
Implementing multiple independent layers of security so if one fails, others stand to thwart the attack. Regular auditing ensures layers function.

## Maintainability: Evolving the System

- Definition: The ease with which a software system can be modified to correct faults,
improve performance, or adapt to a new environment.
- Why it matters immensely: The vast majority of a software product's lifecycle cost is spent in post-release maintenance, not initial development.
- Poor maintainability creates brittle systems that break entirely when tiny changes are introduced.

### Drivers of Maintainability

**Modularity** **Breaking** the architecture down into smaller, self-contained, independent components that can be updated without affecting the whole.

**Low Coupling** Minimizing the dependencies between modules. Changes in module A should ideally have zero side effects on module B.

**High** **Cohesion** Ensuring that a specific module or service does exactly one thing and does it extremely well, rather than being a catch- all utility.

### Technical Debt and Refactoring

**Technical Debt**
The unseen "cost" of choosing an easy, fast, or hacky solution right now instead of designing a better approach that takes longer. Like financial debt, if left unchecked, the "interest (maintenance effort) compounds until the system bankrupts development time.

**Refactoring**
The disciplined process of improving the internal structure of code without altering its external
behavior. Regular refactoring is the primary mechanism for paying down technical debt before it becomes unmanageable.

## Reliability: Error-Free Operation

**Definition**: The ability of a system to perform its required functions under stated conditions for a specified period.

**Fault** **Tolerance**: The critical ability to continue operating gracefully despite the catastrophic failure of one or more sub-components.

**MTBF** (**Mean** **Time** **Between** **Failures**): The statistical average time elapsed between system breakdowns.

### Designing for Failure

Embrace the Mindset: Modern architects assume that components will eventually fail. Design for failure, not perfection.

Circuit Breaker Pattern: Automatically stopping requests to a known failing service to prevent cascading failures across the entire network.

Graceful Degradation: Instead of crashing entirely, providing the user with a limited but still functional experience when backend components go offline.

# The Architect’s Dilemma: Trade-offs

There is no such thing as a "**perfect**" architecture. Every architectural decision involves a fundamental **trade-off**.

Improving one quality attribute almost always degrades another.

## Common Architectural Trade-offs

- Performance vs. Security
Implementing heavy encryption algorithms, TLS handshakes, and deep packet inspection inevitably adds processing latency.
- Availability vs. Consistency
The CAP Theorem dictates that in a distributed system, during a network partition, you must choose between Availability and Consistency.
- Scalability vs. Complexity
Microservices scale brilliantly across teams and servers, but introduce massive deployment, tracing, and network communication complexity.

### Making Architectural Decisions

Architects do not make "guesses"; they make strategic decisions based on constraints.

**Key Decision Drivers:**
• Core Business Goals
• Available Budget & Resources
• Time-to-Market pressure
• Team Engineering Expertise
• Target Quality Attributes

<aside>
💡

The Architect's Mindset

Architecture is the art of balancing competing interests.

Focus on the "Ilities" early in the design phase to avoid massive technical debt.

</aside>