# Lect#7 Microservice Architecture

# **The Evolution of Architecture**

## Historical Milestones

Software architectures have adapted dynamically to support shifting business needs, transitioning from massive compute engines to decentralized services.

| Era | Style | Focus |
| --- | --- | --- |
| 1960s | Mainframe | Centralized Computation |
| 1990s | Client-Server | N-Tier / 3 Tier |
| 2000s | SOA | Enterprise Integration |
| 2010s+ | Mincroservices | Cloud-Native / Scalability |

## What is a Monolith?

DEFINITION
"A single, unified unit where all business logic, data access, and UI are bundled together."

in a monolithic structure, even a minor change to a core function requires rebuilding and redeploying the entire application software system.

## The Pain Points of Monoliths

While straightforward to initiate, monolithic applications present clear structural risks and operations bottlenecks as software solution scale up.

<aside>
⚠️

The “Big Ball of Mud”

uncontrolled complexity where modules blend, leading to unpredictable failure paths. 

</aside>

- Scaling Issues: Forced to scale the entire architecture simply to support a single resource-heavy module.
- Deployment Bottlenecks: High deployment risk, massive regression cycles, and required coordination across various teams.
- Technology Lock-in: Highly difficult or impossible to upgrade single components or try modern alternatives.

# What is Microservice?

An architectural style that structures an application as a collection of small, autonomous services.

## Deconstructing Microservices

![image.png](Lect#7%20Microservice%20Architecture/image.png)

- Highly Maintainable & Testable: Each service is scoped closely, facilitating easier automated QA.
- Loosely Coupled: Services communicate over API standards, shielding direct dependencies.
- Independently Deployable: Safe rollouts without cross-boundary lifecycle coordination.

## The "Golden Rules" of Design

1. Single responsibility
A service should prioritize doing one job particularly well based on business domains.
2. full Autonomy
Complete execution sandbox containing its unique deployment and run cycles.
3. decentralization
Decoupled coordination across architecture schemas and domain ownership.
4. polyglotism
Selecting unique tech stacks suited precisely to specific business requirements.

### Single Responsibility (SRP)

> Do One Thing, Do It Well
> 

Applying SRP means partitioning systems according to bounded contexts. This isolates logical risks and allows developers to focus on specific, crisp models.

Practical Example:

- Order Service manages cart transitions and transaction metadata.
- Payment Service solely process integrations with processors.

### Autonomy & Governance

**Empowering Engineering Teams**

- **Autonomy**: Independent teams execute updates, deploy configurations, and scale components directly without external approval pipelines.
- **Decentralized** Governance: Teams choose optimal architecture styles, run environments, and frameworks best suited for their respective microservices.

| Service | Tech Stack  | Database |
| --- | --- | --- |
| Search  | Python | ElasticSearch |
| Orders  | Java | PostgreSQL |
| Chat | Node.js  | MongoDB |

### Polyglot Persistence

**Database-per-Service Paradigm**
A monolithic pattern forces a singular, standardized database format. In modern microservice platforms, different models benefit from customized engines.

**The Right Tool for the Data:**
Transactional systems use Relational Databases (SQL). High-speed semi-structured messaging systems leverage Document Stores (NoSQL). Connected networks are mapped via Graph Databases.

# **Communication & Networking**

> 
> 
> 
> "In a monolith, functions call functions in-memory. In microservices, services call services over a network."
> 

## Communication Dynamics

**The Fallacy of the Network**

Unlike reliable local machine memory, network layers are fundamentally unpredictable.

- Latency Overhead.
Serial network requests multiply round-trip delays quickly.
- Partitions & Outages.
Failure detection, timeouts, and fallback modes are essential designs.

## Synchronous vs. Asynchronous

**Choosing the Right Paradigm**

Selecting synchronous versus asynchronous styles significantly impacts architectural resilience and processing speed.

- Metaphor: A phone call (Sync) forces both parties online together.
- Sending Mail to a post office mailbox (Async) decouples processing speeds.

| Feature  | Synchronous | Asynchronous |
| --- | --- | --- |
| **Example** | HTTP / REST / gRPC  | RabbitMQ / Kafka |
| Wait?  | Yes (Client waits)  | No (Fire and forget) |
| Coupling  | Tighter temporal coupling  | Loose spatial coupling |

## The API Gateway Pattern