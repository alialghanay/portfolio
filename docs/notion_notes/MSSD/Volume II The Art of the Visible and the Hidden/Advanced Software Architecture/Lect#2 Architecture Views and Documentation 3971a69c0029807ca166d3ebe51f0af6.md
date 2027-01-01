# Lect#2 Architecture Views and Documentation

[https://youtu.be/wgpSdpny-0c?si=Ca-rtHMANlhSNMv-](https://youtu.be/wgpSdpny-0c?si=Ca-rtHMANlhSNMv-)

# Mastering the 4+1 View Model

Architecture cannot be captured in a single diagram. Formulated by **Philippe Kruchten** (Rational Software, 1995), the **4+1 View Model** solves "The Single Blueprint Fallacy" by breaking system design into 4 distinct structural views driven and validated by 1 central set of Scenarios.

<aside>
💡

### The Originator: Philippe Kruchten

**Rational Software (1995)**
Kruchten recognized that architecture is not a single document. He proposed the 4+1 model to bridge stakeholder communication gaps. His model became a fundamental building block for modern software engineering and UML-based design.

![](https://i.ytimg.com/vi/AAQqfWNMp6w/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGHIgSihDMA8=&rs=AOn4CLDHUvfzuR6f7KPrGoZjM1foR9cvbA)

</aside>

## **The Single Blueprint Fallacy & Stakeholder Alignment**

Early software architecture suffered from "The Single Blueprint Fallacy"—trying to explain everything with one diagram.

Attempting to create one diagram for everyone leads to failure:

- **Developers** find all-in-one diagrams too abstract.
- **Business Owners** find them too technical.
- **Infrastructure/Systems Engineers** lack physical network & hardware context.
****

## Overview of the 4+1 Views

![image.png](Lect#2%20Architecture%20Views%20and%20Documentation/image.png)

| View  | Focus  | Primary Stakeholder |
| --- | --- | --- |
| Logical | Functional Requirements  | End-Users / Analysts |
| Process | Runtime & Concurrency  | Integrators, system engineers |
| Development | Implementation Structure  | Programmers, software managers |
| Physical | Hardware Deployment  | System administrators, network engineers |
| Scenarios | Validation & Examples | All Stakeholders |

### The Logical View

This view describes the what of the system. It focuses on the functional requirements—the services provided to end-users.

It decomposes the system into a set of abstractions, identifying key classes and objects within the domain.

```mermaid
classDiagram
    class Customer {
        -customerID: Int
        -name: String
    }
    
    class Account {
        -accountNo: Int
        -balance: Float
    }
    
    class Transaction {
        -transactionID: Int
        -amount: Float
    }
    
    Account --> Customer : 1..* has
    Account --> Transaction
```

#### Logical View: Deep Dive

🌐

Static Structure

Captures the classes, objects, and the inheritance/aggregation relationships between them.

🐈‍⬛

Domain Modeling

Identifies key entities like "Customer," "Account," and "Transaction" that exist in the business space.

🧩

UML Choice

Primary diagrams include Class Diagrams and Object Diagrams.

### Case Study: ATM Logical View

Key Entities 🏛️

- BankCard: Encapsulates chip data and PIN.
- ATM_Terminal: The physical interface logic.
- Account: Represents the user's funds.

These entities form a static hierarchy that defines how the software understands the "Banking" world.

### The Development View

The Development view (also called Implementation view) describes the software's organization in its development environment.

It focuses on modules, libraries, and subsystems, addressing software management, reuse, and partitioning.

![image.png](Lect#2%20Architecture%20Views%20and%20Documentation/image%201.png)

<aside>
⚠️

This should be component diagram but mermaid dose n’t supports component digram like other UML diagrams.

</aside>

#### Development View: Structure

Layering

Defining strict hierarchies (e.g., UI Layer, Business Logic Layer, Data Access Layer).

Subsystems

Grouping related modules into larger, independently developable units.

UML Choice

Primary diagrams include Component Diagrams and Package Diagrams.

### The Process View

This view describes the runtime and communication aspects of the system. It addresses non-functional requirements like concurrency and scalability.

It maps the static classes to active threads and processes that execute the code.

![image.png](Lect#2%20Architecture%20Views%20and%20Documentation/image%202.png)

#### Process View: Deep Dive

Concurrency

Handling multiple users/tasks simultaneously without data corruption or deadlocks.

Synchronization

Mechanisms (mutexes, semaphores) to ensure threads interact safely.

UML Choice

Primary diagrams include Sequence Diagrams and Activity Diagrams.

### The Physical View

The Physical view (also called Deployment view) describes the mapping of software onto hardware.

It addresses system topology, network configuration, and physical distribution of artifacts across nodes.

```mermaid
architecture-beta
    group clients(cloud)[Client Zone]
        service browser(internet)[Web Browser] in clients
        service mobile(internet)[Mobile App] in clients

    group dmz(server)[DMZ]
        service lb(server)[Nginx Load Balancer] in dmz

    group cluster(server)[App Cluster K8s]
        service node1(server)[App Node 1 with 4 CPU and 8 GB] in cluster
        service node2(server)[App Node 2 with 4 CPU and 8 GB] in cluster
        service node3(server)[App Node 3 with 4 CPU and 8 GB] in cluster

    group datalayer(database)[Data Layer]
        service db(database)[PostgreSQL with 16 CPU and 32 GB] in datalayer
        service usersdb(database)[Users DB] in datalayer
        service booksdb(database)[Books DB] in datalayer
        service transdb(database)[Transactions DB] in datalayer

    group external(cloud)[External Services]
        service email(server)[SendGrid SMTP] in external
        service sms(server)[Twilio SMS] in external

    browser:B -- T:lb
    mobile:B -- T:lb

    lb:B -- T:node1
    lb:B -- T:node2
    lb:B -- T:node3

    node1:B -- T:db
    node2:B -- T:db
    node3:B -- T:db

    node1:R -- L:email
    node2:R -- L:sms
```

#### Physical View: Topology

Hardware Nodes

Defining CPUs, servers, load balancers, and specialized hardware (e.g., GPS chips).

Connectivity

Mapping LAN, WAN, and cloud protocols (HTTP, TCP, WebSocket) between nodes.

Failover

Designing for high availability through redundant physical nodes.

### The "+1" Scenarios: The System Glue

The **Scenarios View** (+1) consists of key Use Cases that illustrate how the four architectural views work together in unison.

**Validation Rule:** The "+1" scenarios act as the ultimate architectural test. If a key scenario (e.g., "Place Order") cannot be traced continuously across all four views—from a domain class in Logical, through a module in Development, onto an active thread in Process, and onto physical server nodes in Physical—the architecture is incomplete or broken.

- Validates consistency between views
- Serves as the starting point for design
- Uses Use Case Diagrams

<aside>
✅

#### Validation

If a scenario doesn't flow through all four views consistently, the architecture is broken.

</aside>

### Applied Case Study: E-Commerce System

**Logical**

**Functionality**: Classes like "Cart", "User", and "Payment" define what the system does for the customer.

**Process**

**Runtime**: Handles concurrent checkout requests and real-time inventory updates across threads.

**Development**

**Organization**: Java microservices for Auth and Orders, organized into distinct GitHub repositories.

**Physical**

**Infrastructure**: Deploying Docker containers on AWS EC2 nodes with an RDS database cluster.

**The "+1": Scenarios**

"Place Order" This single scenario triggers the Logical classes, starts the Process threads, utilizes the Development code, and runs on Physical hardware.

| **View** | **Applied Architectural Dimension** |
| --- | --- |
| **Logical** | Domain classes: `Cart`, `User`, `Order`, `Payment`. Defines business rules and static entities. |
| **Development** | Java/Spring Boot microservices split into distinct GitHub repos (`auth-service`, `order-service`). Clean layered architecture. |
| **Process** | Non-blocking Event-Driven processing for payment gateway callbacks, handling 1,000 concurrent checkouts via thread pools. |
| **Physical** | Docker containers deployed on AWS EKS (Kubernetes) with an Nginx Load Balancer in the DMZ and AWS RDS PostgreSQL cluster. |
| **+1 Scenarios** | **"Place Order" Use Case:** Triggers `Order` logic (Logical), compiled in `order-service` (Development), spawning async execution threads (Process), running on AWS EKS Worker Nodes (Physical). |

<aside>
💡

**Wrap-Up: 4+1 View Model (Q&A Review)**

- **Q1: What is "The Single Blueprint Fallacy," and how does Kruchten's 4+1 Model solve it?**
    
    The Single Blueprint Fallacy is the mistake of trying to represent a complex system with a single architectural diagram. It fails because different stakeholders need different details (e.g., developers need code structure, while sysadmins need network topology). The 4+1 Model solves this by separating design into four distinct structural views tailored to specific stakeholder needs, unified by a 5th view (Scenarios).
    
- **Q2: Which stakeholders primary utilize the Development View vs. the Physical View?**
    - **Development View:** Used by **programmers and dev leads** to understand code organization, module boundaries, layering, and package dependencies.
    - **Physical View:** Used by **DevOps, sysadmins, and network engineers** to understand hardware topology, server clusters, load balancing, and deployment boundaries.
- **Q3: How does the Process View address Non-Functional Requirements (NFRs)?**
    
    While the Logical View focuses on functional "what," the Process View addresses operational qualities like performance, scalability, and concurrency. It details how the system handles multiple tasks simultaneously using active threads, processes, synchronization mechanisms (mutexes/locks), and asynchronous messaging.
    
- **Q4: Why is the Scenarios View referred to as the "+1" or the "Glue" of the architecture?**
    
    The Scenarios View consists of core Use Cases that bring the static and dynamic views together. It validates architectural integrity: if a primary scenario (such as "Process ATM Withdrawal") cannot execute smoothly through the Logical classes, Development packages, Process threads, and Physical hardware nodes, the architecture has a critical defect.
    
</aside>

# Architecture Views and Documentation

Architecture that is not documented does not effectively exist. Architectural documentation bridges communication across teams, enables early design analysis before writing code, and preserves critical decision rationale against **"architectural amnesia."**

## The "Why" of Documentation

Communication

Bridges the gap between technical teams and non-technical stakeholders.

Analysis

Allows architects to analyze system quality before a single line of code is written.

Preservation

Records the rationale for critical decisions, preventing knowledge loss.

```
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                          PURPOSES OF ARCHITECTURAL DOCUMENTATION                        │
└────────────────────────────────────────────┬────────────────────────────────────────────┘
                                             │
      ┌──────────────────────────────────────┼──────────────────────────────────────┐
      ▼                                      ▼                                      ▼
┌───────────────────────────┐  ┌───────────────────────────┐  ┌───────────────────────────┐
│       COMMUNICATION       │  │         ANALYSIS          │  │       PRESERVATION        │
├───────────────────────────┤  ├───────────────────────────┤  ├───────────────────────────┤
│ Bridges the gap between   │  │ Evaluates system quality  │  │ Records decision rationale│
│ technical engineers and   │  │ attributes & trade-offs   │  │ so future maintainers know│
│ non-technical stakeholders│  │ BEFORE writing code.      │  │ WHY choices were made.    │
└───────────────────────────┘  └───────────────────────────┘  └───────────────────────────┘
```

### ISO 42010: Standardized Descriptions

The **ISO/IEC/IEEE 42010** standard formalizes how software architecture is described and communicated across the industry, establishing strict definitions for **View** versus **Viewpoint**:

| **Term** | **Definition (ISO 42010)** | **Analogy / Example** |
| --- | --- | --- |
| **Viewpoint** | The **template, pattern, or set of rules** used to construct a view. Defines the perspective, audience, and modeling techniques. | The *blueprint specification guide* (e.g., "The Logical Viewpoint Rules"). |
| **View** | The **actual concrete representation** or diagram of a specific system created by applying a Viewpoint. | The *actual drawing of your specific app* (e.g., "The Logical View of System X"). |

Standardizing these terms ensures that all documentation is interoperable across industry teams.

```
┌──────────────────────────────┐                ┌──────────────────────────────┐
│          VIEWPOINT           │ ─────────────► │             VIEW             │
│   (Template / Frame / Rules) │   Creates      │ (Concrete System Blueprint)  │
└──────────────────────────────┘                └──────────────────────────────┘
```

## Architecture Artifacts: The SAD & ADRs

[https://youtu.be/LMBqGPLvonU?si=TwlX4FkUPo2nVmkv](https://youtu.be/LMBqGPLvonU?si=TwlX4FkUPo2nVmkv)

### The Software Architecture Document (SAD)

The SAD is the master technical artifact—the comprehensive **"Blueprint Book"**—that collects the system's architectural drivers, view models (e.g., 4+1 views), C4 diagrams, and key structural guardrails.

If the source code is the **'How'**, the Software Architecture Document (SAD) is the **'Why'** and the **'Where'**

### Architecture Decision Records (ADR)

An ADR is a short text file (often stored directly in the git repository alongside code) that captures a single significant architectural choice.

#### Anatomy of an ADR

Context

What problem are we solving? (e.g., "Need sub-millisecond location tracking").

Decision

The chosen path. (e.g., "We will use Redis for hot location storage").

Consequences

The trade-offs. (e.g., "Increased memory costs, but lower latency").

```
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ ADR-005: Use Redis for Hot Location Tracking                                            │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ 1. CONTEXT                                                                               │
│    What problem are we solving?                                                          │
│    "System requires sub-millisecond location tracking for 50,000 active delivery drivers."│
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ 2. DECISION                                                                              │
│    The chosen technical path.                                                            │
│    "We will store active driver coordinates in an In-Memory Redis Cluster using Geospatial│
│     indexes, syncing asynchronously to PostgreSQL."                                      │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ 3. CONSEQUENCES                                                                          │
│    The trade-offs & side effects (positive & negative).                                  │
│    " Positive: Extremely low write/read latency (< 2ms).                                 │
│    " Negative: Increased RAM infrastructure costs and risk of data loss on hard crash.   │
└──────────────────────────────────────────────────────────────────────────────────────────┘
```

<aside>
💡

**Wrap-Up: Architecture Views & Documentation (Q&A Review)**

- Q1: Why is architectural documentation described as answering the "Why" and "Where," while source code answers the "How"?
    
    Source code shows the exact implementation details (how a function calculates a value or queries a database). However, code rarely explains **where** components fit into the macro system structure or **why** a specific database/pattern was chosen over alternatives. Documentation (SAD & ADRs) preserves this structural context and decision rationale.
    
- Q2: What is the precise distinction between a "View" and a "Viewpoint" under ISO 42010?
    - A **Viewpoint** is the template, rules, and perspective guidelines (e.g., "The Security Viewpoint").
    - A **View** is the concrete artifact or diagram produced when those rules are applied to represent a specific system (e.g., "The Security View of the Payment Subsystem").
- Q3: What are the three core sections of an Architecture Decision Record (ADR)?
    1. **Context:** The problem statement, business goals, and constraints driving the decision.
    2. **Decision:** The concrete architectural path, pattern, or technology selected.
    3. **Consequences:** The resulting benefits, negative trade-offs, and risk mitigations accepted by the team.
</aside>