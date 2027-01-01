# Lect#5 Event-Driven Architecture

[Event-Driven Architecture: A Deep Exploration of Modern Distributed Systems](Lect#5%20Event-Driven%20Architecture/Event-Driven%20Architecture%20A%20Deep%20Exploration%20of%20Mo%203971a69c002980af976bed21d04dcf56.md)

![image.png](Lect#5%20Event-Driven%20Architecture/image.png)

# Fundamental Concepts

## **What is Event-Driven Architecture (EDA)?**

In request-driven architectures (like REST or RPC), systems are bound by **temporal coupling**—Service A calls Service B and must wait synchronously for a response. Event-Driven Architecture fundamentally shifts this mental model: systems stop asking for things to happen and start **announcing when things have occurred**. This simple pivot turns rigid call chains into highly scalable, asynchronously reactive ecosystems.

[https://www.youtube.com/watch?v=3bxAm3XIFmk](https://www.youtube.com/watch?v=3bxAm3XIFmk)

**Core Definition**

A software architectural style where state changes or business occurrences—known as **events**—drive communication and coordination.

In standard architecture (like REST), services talk to each other directly. Service A calls Service B and waits for a response. This is request-driven.
In Event-Driven Architecture (EDA), services talk to each other by announcing when things happen.

**Decoupled Interaction**

Components publish events to a channel instead of making direct, synchronous calls, allowing systems to remain independent.

**Asynchronous Reaction**

Consumers detect and react to events asynchronously, enabling highly scalable and responsive system behavior.

## **Why Did Event-Driven Architecture (EDA) Emerge?**

**Scale & Real-Time Demands**

Driven by the rise of internet-scale applications and big data. Systems needed to handle high-throughput, real-time data streams and react to continuous change.

**Solving Tight Coupling**

Traditional request-response architectures created dependencies that hindered independent evolution. EDA enables loosely coupled systems that evolve independently.

**Resilience & Elasticity**

Monolithic structures struggled with fault tolerance. EDA provides a paradigm shift toward resilient architectures that maintain elasticity under heavy load.

## **The Evolution Toward Distributed Systems**

**1. Monolithic Architecture**

Single unified codebase and deployment unit. Easy to develop initially but creates scaling and maintenance bottlenecks as complexity grows.

**2. Service-Oriented Architecture (SOA)**

Introduced services via ESB orchestration. While modular, it often suffered from centralized bottlenecks and complex coupling.

**ESB orchestration** is **the process where an Enterprise Service Bus ([ESB](https://www.google.com/url?sa=i&source=web&rct=j&url=https://www.confluent.io/learn/enterprise-service-bus/&ved=2ahUKEwj537X3u8OVAxVdzgIHHZIJGE0Qy_kOegoIAggACAAICRAE&opi=89978449&cd&psig=AOvVaw27SKrhZbwNlXL6Xl0_kE4M&ust=1783613427601000)) coordinates multiple backend services to fulfill a single business process (mostly related to SOA)**

**3. Microservices**

Independent services deployable on business capabilities. Often relies on synchronous REST communication between decoupled units.

**4. Event-Driven Microservices**

Interaction via asynchronous events. Achieves maximum decoupling, extreme scalability, and high system resilience.

### **Real-World Applications of Event-Driven Architecture**

**E-commerce**

Order placement triggers inventory, payment, and shipping events seamlessly without blocking the customer journey.

**Banking & Financial Systems**

Real-time fraud detection analyzes transaction event streams, correlating complex patterns within milliseconds.

**Ride-sharing Platforms**

Location and request events are processed asynchronously to instantly connect drivers and riders in a dynamic network.

**IoT Systems**

Analytics engines ingest continuous sensor reading events to detect anomalies and aggregate global data patterns.

**Social Media**

A single "like" event triggers background updates for post counters, news feeds, and notifications asynchronously.

## **Fundamental Concepts**

### **The Event**

**Defining the Event**

An event is an **immutable record** of a fact that occurred in the past. It represents a state change or significant business occurrence relevant to the system.

```java
OrderPlaced Event Structure
{
orderId: 1234,
customerId: 567,
amount: 99.95,
timestamp: "2026-06-10T13:04:07Z"
}
```

### **The Event Producer**

**Defining the Producer**

An **event producer** is an application or service that detects a state change and publishes a corresponding event to a channel.

```java
// Order Service as Producer
// The Order service publishes events after persistence.
OrderService.save(newOrder);
EventBus.publish(new OrderPlaced(newOrder.id));
```

### **The Event Consumer**

**Defining the Consumer**

**Event consumers** are applications or services that subscribe to a channel, receive events, and react by updating data, triggering processes, or sending notifications.

```java
// Shipping Service as Consumer
// The Shipping service consumes OrderPlaced events.
@EventListener
public void onOrderPlaced(OrderPlaced event) {
	shipmentService.createShipment(event.getOrderId());
}
```

> 
> 
> 
> **Producer:** The service that does an action and throws (publishes) the event.
> 
> **Consumer:** The service that listens for that event and reacts to it.
> 

### **The Event Channel**

**Defining the Channel**

An **event channel** is a logical conduit that decouples producers and consumers. It can be implemented as a message queue, a topic, or an event stream.

```
# Apache Kafka Implementation
# A Kafka topic named 'orders' where events are published.
# Kafka Topic Configuration
topic.name=orders
partitions=3
replication.factor=2
retention.ms=604800000
```

https://youtu.be/lwMjjTT1Q-Q?si=o02QsqDmLeCapgCh

### **The Event Broker**

**Defining the Broker**

An **event broker** is an intermediary service that manages the distribution of events. It acts as middleware that handles routing, persistence, and delivery from producers to consumers.

<aside>
💡

think of it as **queue system manger which sites between all services and holds all events and it’s destination i.e. route.**

</aside>

```
# Apache Kafka Cluster
# A distributed system with multiple broker nodes.
# Distributed Broker Configuration
broker.id=1
listeners=PLAINTEXT://kafka-1:9092
num.network.threads=3
num.io.threads=8
log.dirs=/var/lib/kafka/data
```

### **The Event Stream**

**Defining the Event Stream**

An **event stream** is an ordered, append-only, and durable sequence of events, often partitioned by a key. Consumers can read from any point in the stream.

durable meaning: events are written directly to a permanent disk (hard drive), not just stored in volatile RAM memory

<aside>
💡

think of it as a **continuous, unchangeable timeline or log file** stored on a hard drive, with set of rules e.g. order, append-only, Durable, Partitioned and Consumers can read from any point.

</aside>

```powershell
Banking Transaction Stream
Replayable stream for audit or reprocessing.
// Stream: account-transactions-topic
offset: 102 | {id: "tx-1", type: "DEBIT", amt: 50.00}
offset: 103 | {id: "tx-2", type: "CREDIT", amt: 120.00}
offset: 104 | {id: "tx-3", type: "DEBIT", amt: 25.00}
// Consumers can seek to offset 102 to replay facts
```

### **The Event Topic**

**Defining the Topic**

A **topic** is a named category or feed to which events are published. In Kafka, a topic is split into partitions for parallelism, allowing distributed processing across a cluster.

<aside>
💡

In a **Relational Database**, you group related rows inside a **Table** (e.g., the ⁠orders⁠ table).

In an **Event-Driven Broker**, you group related events inside a **Topic** (e.g., the ⁠orders-topic⁠).

</aside>

```powershell
User Registration Feed
Centralized category for all new user sign-ups.
// Topic: user-signup-events
{id: "user_001", action: "SIGNUP", timestamp: "1718025327"}
{id: "user_002", action: "SIGNUP", timestamp: "1718025355"}
// Distributed across 3 partitions for high-throughput scaling
```

### **The Event Queue**

**Defining the Queue**

A **point-to-point channel** where each event is delivered to exactly one consumer (or one consumer group). It enables load balancing and competing consumers.

<aside>
💡

The Event Queue (The Data Structure)

A queue is just a line of messages waiting to be processed, following the **FIFO** (First-In, First-Out) rule.

The Event Broker (The Management Server)

The broker is the actual running server application (like RabbitMQ, Apache Kafka, ActiveMQ). It is the middleware engine.

</aside>

```
RabbitMQ Implementation
Background image processing queue.
// Queue: image-resize-queue
// Exchange: fanout.images
routing_key: "process.image"
// Each task handled by exactly one worker
```

# Architectural Principles.

## **Loose Coupling**

**Defining Loose Coupling**

Producers and consumers have **no direct knowledge** of each other. They depend only on the **schema of the event** and the channel, enabling independent evolution.

**Independent Development**

**Autonomy across the lifecycle.**

- **Independent Scaling: Deploy more consumers without impact**
- **Contract-First: Depend only on the JSON/Avro Schema**
- **Fault Tolerance: Producer works even if Consumer is down**
- **Tech Diversity: Producer in Java, Consumer in Python**

## **Asynchronous Communication**

**Non-Blocking Interactions**

A producer **does not wait** for the consumer’s response. This avoids blocking, reduces latency from the producer’s perspective, and enables **higher throughput**.

**Performance & Scalability**

**Fire-and-forget paradigm for efficiency.**

- **Reduced Latency: Instant acknowledgment for producer**
- **High Throughput: Parallel processing of event streams**
- **Resource Optimization: Non-blocking I/O threads**
- **Resilience: System remains responsive under heavy load**

## **Scalability & Partitioning**

**Defining Event Partitioning**

Event channels can be **partitioned**, allowing data streams to be split into parallel sub-channels. Consumer groups scale horizontally to process these partitions in parallel.

**STRATEGY**

**Horizontal Scaling Logic**

**Handling spikes via parallel consumption.**

- **Parallelism: Distribute load across N consumers**
- **Partitioning: Ordered processing within a shard**
- **Elasticity: Spin up new instances dynamically**
- **Throughput: Near-linear performance growth**

## **Resilience**

**Defining Fault Tolerance**

If a consumer fails, events remain **safely stored in the broker** and can be processed once the consumer recovers. This decoupling prevents system-wide outages.

**RECOVERY**

**Preventing Cascading Failures**

**Producer-consumer isolation ensures stability.**

- **Durable Storage: Message logs persist through outages**
- **Error Handling: Dead-letter queues for poison pills**
- **Backpressure: Consumers process at their own pace**
- **Self-Healing: Instant recovery upon service restart**

Dead-letter : Instead of crashing, the system is configured to catch the error, rip the bad message out of the main queue, and throw it into a special separate queue called a Dead-Letter Queue (DLQ). The main queue keeps moving smoothly, and developers can inspect the DLQ later to debug the bad data.

**What is a "Poison Pill"?
 This is a corrupted or badly formatted event message. When a consumer tries to process it, the code throws an exception (e.g., a 
⁠NullPointerException
⁠
 or parsing error). If the consumer retries it forever, it gets stuck, blocking all the healthy messages behind it.**

**Backpressure** means the consumer controls the flow. The broker holds the millions of events, acting as a buffer. The consumer service pulls only 100 messages at a time, processes them safely, and then grabs the next 100. It works at its own comfortable pace without ever getting overwhelmed.

**Self-Healing:  Because consumers track their own progress using pointers/bookmarks (offsets
), recovery is seamless. If a consumer crashes at event #500, when the container orchestrator (like Kubernetes) automatically restarts the service, the consumer simply asks the broker:**

***"Where did I leave off?"***

**It reads event #501 and continues processing right where it died, with zero manual intervention required**

## **Fault Tolerance**

**Log Replication & Durability**

Replication of event logs across **multiple brokers** ensures durability even if individual nodes fail. This guarantees that no data is lost during infrastructure instability.

**RELIABILITY**

**Exactly-Once Semantics**

**Achieving precision through idempotency.**

- **Idempotency: Duplicate events yield same results**
- **Transactional Writes: Atomic log append + state update**
- **Leader Election: Automatic failover to sync replicas**
- **High Availability: Zero data loss during node reboots**

**idempotency,** An operation is **idempotent** if running it multiple times produces the exact same result as running it once. **Non-idempotent:** wallet.balance += 10⁠ (If executed twice by mistake, the user gets 20 credits instead of 10). **Idempotent:** wallet.setBalance(10)⁠ or tracking by a unique identifier like ⁠executeTransaction(transactionId: "TX-999", amount: 10)⁠. If the consumer receives ⁠TX-999⁠ again, it checks its database, sees it already processed that ID, and ignores it.

In database theory, **Atomic** means "all or nothing." A transactional write guarantees that two things happen together as a single unit of work:
  1. The consumer updates its internal state/database.
  2. The consumer tells the broker it has finished reading the event (commits the offset).

Leader Election :  **Imagine you have a topic called  orders-topic with 1 Partition , and a replication factor of 3. This means that partition exists on three different server machines (Nodes) in your cluster.
If all three nodes allowed reads and writes at the same time, the data would quickly become un-synchronized and corrupted due to network delays.
The Leader (Node 1):**

This is the master node for that specific partition

**The Followers (Node 2 & Node 3):**

These nodes do not interact with your application code. Their only job is to constantly clone (replicate) the data from the Leader over the internal network. They are backup mirrors.

**High Availability** in software engineering, **High Availability (HA)** is measured in "Nines" (e.g., $99.99\%$ uptime). It means designing a system so that it remains operational and accessible even during hardware failures, routine maintenance, or network splits. maintenance, or network splits.
Without the architecture we just discussed, a single server reboot means downtime. If you need to update the Operating System on your server, you have to turn it off, which takes your entire app offline.

## **Eventual Consistency**

**Defining Time-Based Convergence**

In an EDA, there is **no global transaction** that synchronizes state instantly. The system becomes consistent **over time** as events are processed across distributed services.

**STRATEGY**

**Managing Temporal Inconsistency**

**Designing for convergence in distributed state.**

- **State Alignment: Eventual truth across all service boundaries**
- **Process Tolerance: UI/UX design for temporary data lag**
- **Compensating Actions: Reversing side effects on failure**
- **Versioning: Deterministic ordering via sequence offsets**

## **High Availability**

**Distributed Redundancy**

By distributing **brokers and consumers**, the system remains operational even during partial failures. This redundancy ensures that no single point of failure can take down the entire event stream.

**CONTINUITY**

**Failover Mechanisms**

**Continuous service via automated recovery.**

- **Leader Election: Automatic promotion of healthy nodes**
- **Cluster Quorum: Maintaining consensus during partitions**
- **State Sync: Real-time replication across regions**
- **Health Probes: Instant detection of node degradation**

# Event-Driven Architecture Patterns

## **Event Notification**

**Lightweight State Signaling**

In this pattern, events contain minimal data—typically just an ID or a link. Consumers are notified that "something happened" and must request additional state from the producer to take action.

**Mechanism & Trade-offs**

**Reference-based coordination for specific context.**

- **Components:** Producer, Event Channel (topic), Consumer, and Producer's API for details.
- **Sequence:** 1. Change occurs → 2. Send ID via Event → 3. Consumer receives → 4. Call API for full state.
- **Advantage: Low bandwidth; data ownership stays with producer**
- **Disadvantage: "Chatty" network calls; tight API coupling**
- **Use Case:** Real-time UI alerts, messaging apps ("New message arrived").

## **Event-Carried State Transfer**

**Complete Data Payload Integration**

The event contains the complete data required by consumers, eliminating callbacks. Consumers maintain a local projection of the data they need to act autonomously.

**PATTERN: STATE TRANSFER**

**Autonomy & Data Consistency**

Self-sufficient consumers with local state replication.

- **Components:** Producer, Event Channel, and Consumer with local state.
- **Advantages:** High autonomy; zero callbacks; fewer network calls; offline processing.
- **Disadvantage:**
    - **Larger payloads; data duplication; eventual consistency**
    - **Schema evolution is significantly harder**
- **Real-world:** Shipping service stores addresses from OrderPlaced events without calling Order service.
- *Use Cases: Microservice sync, CQRS updates, materialized views.*

## **Competing Consumers**

**Parallel Processing & Load Balancing**

Multiple consumer instances read from a single queue or shared consumer group to process events concurrently. Each event is strictly handled by exactly one consumer.

**PATTERN: COMPETING CONSUMERS**

**Scalability & Distribution Mechanics**

High-throughput distribution via shared messaging infrastructure.

- **Components:** Queue/Topic with partitions, Consumer Group.
- **Advantages:** High throughput; easy horizontal scaling; automatic failure redistribution.
- **Disadvantage:**
    - **Ordering may be lost without partitioning logic**
    - **Exactly-once processing adds implementation overhead**
- **Real-World:** AWS SQS queue with multiple EC2 workers processing upload jobs.
- *Use Cases: Image processing workers, order fulfillment pipelines.*

## **Publisher-Subscriber (Pub-Sub)**

**One-to-Many Message Fan-out**

Producers (publishers) push events to a logical topic without knowing who receives them. Multiple subscribers independently receive a copy of every event broadcast to the topic.

**PATTERN: PUB-SUB**

**Decoupled Broadcast Mechanics**

Asynchronous information distribution across independent services.

- **Components:** Publisher, Topic, Subscribers.
- **Advantages:** Native fan-out; extremely decoupled; add new subscribers with zero impact on producers.
- **Disadvantage:**
    - **Subscribers must handle idempotency**
    - **Schema changes can cause unintended coupling**
- **Real-World:** Ride-sharing LocationUpdate topic consumed by Dispatch, Analytics, and Fraud services.
- *Use Cases: Broadcast config changes, notifications, monitoring event propagation.*

## **Event Sourcing**

**Immutable Sequence of State Changes**

Instead of storing current state, all changes are persisted as an immutable sequence of events. The current state is derived by replaying these events.

**PATTERN: EVENT SOURCING**

**Auditability & Temporal Resilience**

Reconstruct state at any point in time.

- **Components: Event Store, Aggregate, Command Handler, Projections.**
- **Advantages: Complete audit trail; temporal queries; reliable state rebuild; fits CQRS.**
- **Disadvantage:**
    - **Learning curve; schema evolution complexity**
    - **Eventual consistency; large storage growth**
- **Real-World: LMAX Disruptor for high-performance trading; Bank account transactions.**
- ***Use Cases: Financial ledgers, version control, collaborative editing.***

## **CQRS Pattern**

**Command Query Responsibility Segregation**

Separate models for reading and writing. The command side uses events to update the system; the query side maintains optimized read models.

**PATTERN: CQRS**

**Structural Independence & Read Optimization**

- **Components:** Command Model, Event Store, Query Model (Projection), Event Bus.
- **Advantages:** Optimized reads/writes; independent scaling; fits event sourcing.
- **Disadvantage:**
    - **Added complexity; eventual consistency between sides**
- **Real-World:** Amazon's product page uses optimized read models; inventory writes go to command services.
- *Use Cases: E-commerce product search, complex query load patterns.*

## **Saga Pattern**

https://youtu.be/xGNGqMLDYI4?list=PLdsOZAx8I5umhnn5LLTNJbFgwA3xbycar

**Distributed Transactions via Local Events**

Sequence of local transactions where each step publishes events to trigger the next. If failure occurs, compensating transactions undo previous steps to ensure consistency.

**PATTERN: SAGA**

**Consistency Management & Failure Recovery**

- **Types:** Choreography (decentralized events) or Orchestration (centralized controller).
- **Components:** Participants, Events/Commands, Compensating Transactions.
- **Advantages:** High scalability; no distributed locks; maintains cross-service integrity.
- **Disadvantage:**
    - **Complex failure handling logic; eventual consistency**
    - **Requirement for idempotent consumer logic**
- **Real-World:** E-commerce order saga (Create Order → Reserve Stock → Pay). If Pay fails, Release Stock is triggered.
- *Use Cases: Multi-service bookings, financial transfers, supply chain steps.*

## **Transactional Outbox Pattern**

**Atomic State Changes & Event Publishing**

To reliably publish events after a database transaction without 2-phase commit, the event is stored in an outbox table within the same transaction. A separate process polls the outbox and publishes events.

**PATTERN: TRANSACTIONAL OUTBOX**

**Reliability & Atomicity Mechanics**

- **Components:** Outbox table, Publisher process, Event Broker.
- **Advantages:** Atomicity of state change and event publishing; avoids dual-write problems.
- **Disadvantage: Additional infrastructure; possible latency**
- **Real-World:** Debezium on top of a PostgreSQL outbox table (or log-based CDC) publishes events to Kafka.
- *Use Cases: Microservices using relational databases needing guaranteed event publishing after local state updates.*

## **Change Data Capture (CDC)**

**Database as an Event Producer**

Capture row-level changes in a database and emit them as events. This turns the database into a first-class event source by tapping into the transaction log.

**PATTERN: CDC**

**Non-Intrusive Event Streaming**

- **Components:** Database transaction log (Binlog/WAL), CDC Connector (e.g. Debezium), Event Broker.
- **Advantages:** Non-intrusive capture; existing databases become event sources; 100% reliable capture of all changes.
- **Disadvantage:**
    - **Tight coupling with database schema**
    - **Not business-friendly raw events; requires transformation**
- **Real-World:** Debezium capturing changes from MySQL binlog and streaming to Kafka for microservices.
- *Use Cases: Legacy system modernisation, real-time data synchronisation, cache invalidation.*

## **Event Processing Models**

| **Model** | **Description** | **Example Use Case** | **Complementary Architectural Patterns** |
| --- | --- | --- | --- |
| **Simple EventProcessing (SEP)** | A single event triggers an immediate action. No correlation or aggregation. | Email notification on new 
registration | Event Notification, Competing Consumers, Saga |
| **Event StreamProcessing (ESP)** | Continuous processing of event streams with windows, filters, and aggregations. | Real-time dashboard of website clicks per minute | CDC, CQRS, Event-Carried State Transfer |
| **Complex EventProcessing (CEP)** | Detect complex patterns across multiple event streams, temporal relationships, and sequences. | Fraud detection: "three failed login attempts followed by password change” | Event Sourcing, Pub-Sub |
- SEP is straightforward but limited.
- ESP introduces stateful operations and can be implemented with Kafka Streams or Apache Flink.
- CEP requires an event processing language (EPL) or pattern-matching engine like Siddhi or Esper.

# Messaging Infrastructure

## **Core Concepts**

**Brokers: Message vs. Event**

Message Broker: Intermediary routing (queues/topics/rules). Example: RabbitMQ. Event Broker: High-throughput streams with persistence and replay. Example: Apache Kafka.

**Message Queue**

- Point-to-point channel with competing consumers. Typically ensures at-least-once delivery.

**Event Stream**

- A durable, partitioned log where consumers read at their own pace and can replay historical data.

## **Data Consistency**

### **Distributed Transactions & CAP Theorem**

**CAP THEOREM**

States that distributed systems cannot simultaneously achieve **Consistency, Availability, and Partition Tolerance**.

**STRATEGIC CHOICE**

Since partition tolerance is mandatory, architects must choose between **CP (Consistency)** or **AP (Availability)**.

**EDA FAVORING**

Event-Driven Architecture often favors **AP** models, relying on **eventual consistency** to ensure high availability.

### **Practical Example: Idempotency in Payment Processing**

**ORDER ACCEPTED EVENT**

In a food delivery platform, the **OrderAccepted** event triggers payment capture. This event-driven trigger must handle network failures gracefully.

**FAILURE SCENARIO**

If the payment service fails **after capture** but before acknowledging, the message broker may re-deliver the event to ensure delivery.

**IDEMPOTENT SOLUTION**

Using an idempotency key (**orderId**) ensures that redundant events do not result in the customer being charged twice.

### **Industrial Case Studies: Amazon's Architectural Evolution**

**THE CHALLENGE**

Monolithic e-commerce platform facing extreme **database bottlenecks** and an inability to scale to global demand.

**EVENT-DRIVEN SOLUTION**

Decomposed into **autonomous services** using CQRS and event-carried state to ensure data isolation.

**DATA ORCHESTRATION**

OrderCreated events trigger fulfillment services independently; each service stores its own local data view.

**BUSINESS BENEFITS**

Massive scalability and resilience during peak loads like **Prime Day**.

#### References

- **Fundamentals of Software Architecture (Richards & Ford)**
    - *Chapter 14: Event-Driven Architecture Style:* Covers topologies (Broker/Mediator), asynchronous capabilities, error handling, etc.
    - *Top-Level Partitioning:* Mentions "Event Storming" as a discovery technique in Chapter-8.
- **Clean Architecture** *(Robert C. Martin)*
    - **Chapter 6: Functional Programming:** Includes a significant section on **Event Sourcing**, explaining it as a strategy where transactions are stored instead of state to avoid mutable variables.
    - **Chapter 23: Presenters and Humble Objects:** Mentions "Service Listeners" as a detail for handling inputs from external services

[https://youtu.be/WCoLXZkc33Q?si=Y-dNSHLLzKpK_ZS9](https://youtu.be/WCoLXZkc33Q?si=Y-dNSHLLzKpK_ZS9)