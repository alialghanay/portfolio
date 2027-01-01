# Lect#0 introduction

# Lecture Content

## Historical Evolution

Software Architecture emerged as a vital discipline due to the increasing complexity of software systems.

- 1960s (The Software Crisis): As hardware advanced rapidly, software development struggled to keep pace, leading to budget overruns and severe system failures.
- 1990s (Formalization): Researchers like Mary Shaw and David Garlan formally defined "Software Architecture" as an independent academic and professional discipline.
- 2000s to Present: Evolution from monolithic mainframes to Service-Oriented Architectures (SOA), Cloud Computing, and modern distributed Microservices.

![Screenshot 2026-07-07 at 11.25.33 AM.png](Lect#0%20introduction/Screenshot_2026-07-07_at_11.25.33_AM.png)

# Architecture vs. Design

[https://youtu.be/0tEBv2kAuNY?si=veA6D3m3Wgmoz0fJ](https://youtu.be/0tEBv2kAuNY?si=veA6D3m3Wgmoz0fJ)

## Software Architecture

![Screenshot 2026-07-07 at 11.31.31 AM.png](Lect#0%20introduction/Screenshot_2026-07-07_at_11.31.31_AM.png)

Focuses on the macro-level strategy. It dictates the structural framework, technology stack, and overarching constraints.

- Strategic and High-level
- Deals with non-functional requirements (NFRs).
- Defines components and their communication.
- e.g. Choosing Microservices over a
Monolith.

### Architecture (The Blueprint)

The architect decides where the load-bearing walls go, the plumbing system layout, and the electrical grid. You cannot easily move a load-bearing wall once the house is built.

### Software e.g.

Consider the checkout process of a large e-commerce platform. Architectural decisions are macro-level and structural.

- System Components.
Deciding to split the system into a "Cart Service", "Payment Service", and "Inventory Service" (Microservices architecture).
- Communication.
Choosing an event-driven architecture using Apache Kafka so services communicate asynchronously.
- Database Choice.
Selecting a NoSQL database for the shopping cart (speed) and a relational SQL database for payments (ACID compliance).

#### Primary Goal

Ensuring the system survives the massive traffic spike of Black Friday (Scalability).

## Software Design

![Screenshot 2026-07-07 at 11.31.59 AM.png](Lect#0%20introduction/Screenshot_2026-07-07_at_11.31.59_AM.png)

Focuses on the micro-level implementation. It dictates how individual components are built and function internally.

- Tactical and Low-level.
- Deals with functional requirements.
- Defines classes, interfaces, and algorithms.
- e.g. Applying the Factory Design Pattern.

### Design (Interior Decorating)

The interior designer decides the color of the paint, the type of furniture, and the layout of the living room. You can change the couch without tearing down the house.

### Software e.g.

Now, zoom into just the "Payment Service" from the previous slide. Software Design governs how the code inside this specific service is written.

- Class Structure.
Creating a `PaymentProcessor` interface to handle different transaction types.
- Design Patterns.
Utilizing the Strategy Pattern so developers can easily add "Apple Pay" or "Crypto" later.
- Error Handling.
Designing how a specific "Insufficient Funds" exception is caught and logged within the module.

#### Primary Goal

Ensuring the codebase is readable, maintainable, and follows SOLID object-oriented principles.

## Why a Dedicated Course?

### Bridging the Developer Gap

Writing functional code for a single feature is vastly different from designing a system that can handle millions of users. **This course transitions you from a "coder" to a "systems thinker."**

**Scenario: The E-Commerce Midnight Sale**

**Coder’s Approach**

- **The Task:** Build a "Buy Now" button for a flash sale.
- **The Execution:** Writes a neat, functional script that checks stock in the database and creates an order. It compiles cleanly, passes unit tests, and works perfectly for 10 test users on a local machine.
- **The Crisis:** At midnight, 100,000 users click the button simultaneously. The database locks up, response times spike to 30 seconds, and the server crashes from unhandled concurrent requests.

**Systems Thinker’s Approach**

- **The Task:** Build the same "Buy Now" feature, but for high-volume traffic.
- **The Execution:** Recognizes that 100,000 hit requests will crush a direct database write. Instead of just writing a query, they design an architecture:
    - Place a **Redis cache** in front of the database to handle stock checks in memory at microsecond speeds.
    - Send purchase requests to an asynchronous **message queue** (like RabbitMQ or Kafka) to smooth out traffic spikes.
    - Use a **load balancer** to distribute incoming traffic across multiple stateless microservices.
- **The Result:** The system processes thousands of orders per second without crashing, maintaining low latency and zero data corruption under peak load.

### Meeting Industry Demand

Modern software is exponentially complex. Organizations desperately need professionals who understand how to structure applications to prevent catastrophic failures and technical debt.

# What is Software Architecture?

### **Definition**

“Software architecture refers to the fundamental **structures** of a software system and the **discipline** of creating such structures and systems. It comprises the software ****elements, **relations** among them, and **properties** of both elements and relations.”

— *Bass, Clements, & Kazman (Software Engineering Institute)*

[https://youtu.be/U6rfJjd8714?si=tjC7X5JaeKvhpM-n](https://youtu.be/U6rfJjd8714?si=tjC7X5JaeKvhpM-n)

## Core Architectural Dimensions

- **Foundation / Structure (** **Style / Pattern):
SA** serves as the blueprint for the system, laying the groundwork for all future development, (e.g. monolithic, microservice or event driven).
- **Trade-offs / Architecture Characteristics / Properties (NFRs / QAs):**
SA involves making critical decisions regarding performance, security, and scalability, deciding **Characteristics (QA |** quality attribute**)** is more impotent then other.
- **Hard to Change / Architectural Decisions/ Discipline (Rules):**
Architectural decisions are typically the most difficult and costly to alter later in the project, SA have to defined the “What” and “How” respect changes and control them (e.g. Layered Architecture we deiced that only Business Layer can access the presentation Layer).
- **High-level Structure / Design Principles / Relations (Components, Interface, Dependencies):
SA** defines the core components, how they interact, and the environment they operate in.

<aside>
💡

**Difference between Dimension 1 & 4:** 

**SA Structure (Style | Pattern)** is the known form of Software Architecture (e.g., N-tier, Microservices, or Monolithic) serving as the overall known blueprint in aspects such as **Logical and Physical Views**.

On the other hand, **High-Level Design Principles** define how components, interfaces, and dependencies interact internally in aspects such as the **Development Views**.

</aside>

<aside>
💡

### **Difference between Dimension 2 & 3:**

**Trade-offs / Quality Attributes (NFRs)** focus on defining **how well** the system performs its characteristics (e.g., Scalability, Security, or Availability) and prioritizing which quality attributes matter most to the business context in aspects such as **Process View**.

On the other hand, **Hard to Change / Architectural Decisions** define the strict, mandatory rules and constraints imposed on development teams to enforce those characteristics in aspects such as **Scenarios View**.

</aside>

![image.png](Lect#0%20introduction/image.png)

# Key Components of Software Architecture

| **Components:** 
The modular building blocks that encapsulate specific functionality. e.g.
**Payment Microservice**,
Encapsulates Stripe API integration
and transaction logging as a modular
unit. | **Interfaces:**
Defined points of interaction for external and internal systems. e.g.
**RESTful Endpoints,**
Defined JSON contracts that allow the Frontend to communicate with the Backend. |
| --- | --- |
| Connectors:
Mechanisms that enable communication between components. e.g.
**RabbitMQ Message Bus,**
The asynchronous mechanism enabling decouple messaging between services. | **Configurations:**
The specific arrangement and topology of elements. e.g.
**A Kubernetes,**
deployment configuration mapping three stateless application pods to a shared Load Balancer across multiple availability zones. |
| Constraints
Rules and boundaries that guide the structural organization. e.g.
**Stateless Constraint,**
A rule requiring that no client session data is stored on the server for horizontal scale. | Rationale
The underlying justification for architectural decisions. e.g.
**ADR: Why PostgreSQL?**
Choosing relational storage over NoSQL to ensure ACID compliance for financial data integrity. |

```
 ┌──────────────────────────────────────────────────────────────┐
 │                     SOFTWARE ARCHITECTURE                    │
 └──────────────────────────────┬───────────────────────────────┘
                                │
   ┌────────────────────────────┼───────────────────────────┐
   ▼                            ▼                           ▼
┌──────────────────────┐  ┌──────────────────┐  ┌──────────────────────┐
│  DIMENSION 1 & 4     │  │   DIMENSION 3    │  │     DIMENSION 2      │
│Structure & Relations │  │ Hard Decisions   │  │ Trade-Offs & Quality │
└──────────┬───────────┘  └────────┬─────────┘  └──────────┬───────────┘
           │                       │                       │
 ┌─────────┴──────────┐   ┌────────┴─────────┐   ┌─────────┴──────────┐
 │ • Components       │   │ • Constraints    │   │ • Rationale (ADR)  │
 │ • Interfaces       │   └──────────────────┘   └────────────────────┘
 │ • Connectors       │
 │ • Configurations   │
 └────────────────────┘
```

# Importance of Architecture

|   **1. Communication**
Establishes a common language among developers, testers, project managers, and customers.  | **2. Early Analysis**
Detects performance bottlenecks, security flaws, or reliability risks before coding begins. | **3. Quality Attributes**
Directly enables (or prevents) features like scalability, maintainability, and availability. |
| --- | --- | --- |
| **4. Cost & Schedule**
Reduces costly rework and naturally guides team structure (Conway’s Law). | **5. Reuse**
Proven architectural patterns can be reused across different projects (e.g., MVC, Layered). | **6. Risk Management**
High-risk technical decisions are made early when they can still be safely prototyped. |
1. **Enhancing Communication Across Stakeholders**

Architecture establishes a **common language** (a shared domain vocabulary and structural blueprint) among developers, testers, project managers, security leads, and business executives. It acts as the universal translation bridge across disparate roles.

1. **Enabling Early Analysis & Validation**

Software architecture enables architects, engineering leads, and business stakeholders to **evaluate, model, and simulate system behavior, risks, and trade-offs before writing code**. Catching structural flaws during the design phase is exponentially cheaper than fixing them post-deployment.

1. **Driving Quality Attributes (NFRs)**

Quality Attributes—also known as **Non-Functional Requirements (NFRs)** or system **"-ilities"**—define *how well* the system performs its function rather than *what* it does functionally. Software architecture provides the structural engine to guarantee attributes like **scalability, availability, security, performance, and maintainability**.

1. **Managing Cost & Schedule**

Software architecture directly dictates both the **financial expenditure** (cloud resources, licensing, refactoring efforts) and the **timeline** (development velocity, time-to-market) of a software product. A sound architecture minimizes long-term technical debt, prevents costly re-work, and optimizes resource utilization across the software lifecycle.

1. **Enabling Basis for Reuse**

Software architecture provides the structural framework that allows code, domain patterns, and infrastructure components to be **reused across multiple applications, teams, or business units**. Reusability accelerates development speed, guarantees consistent quality, and prevents engineers from constantly "reinventing the wheel.

1. **Proactive Risk Management**

Software architecture provides a systematic framework to **identify, isolate, and mitigate technical, operational, and business risks** early in the product lifecycle. Rather than reacting to failures after deployment, architectural risk management ensures the system is resilient to traffic surges, component outages, security breaches, and technology obsolescence.

<aside>
💡

"Architecture represents the set of earliest design decisions that are hardest to change."
- Grady Booch.

</aside>

# Architecture in the SDLC

Architecture spans all SDLC phases, serving as the foundation for successful software delivery.

![](https://media.geeksforgeeks.org/wp-content/uploads/20231220113035/SDLC.jpg)

## **Planning & Analysis**

Decisions begin early with technology stack selection, feasibility analysis, business domain alignment, and initial prototyping to prove concepts before heavy investments are made.

- **What is Architecture / Systems Thinking:** This is where the transition from a "coder" to a "systems thinker" happens. Instead of picking technologies based on popularity, the architect performs **Early Analysis** and **Risk Management** to prevent catastrophic failures down the road.
- **Trade-offs & Quality Attributes:** Business drivers are translated into specific Quality Attributes (NFRs). The team evaluates trade-offs (e.g., *Security vs. Latency*, *Consistency vs. Availability*) using early trade-off analysis frameworks.
- **Rationale & ADRs:** Every stack selection (e.g., choosing PostgreSQL over MongoDB for ACID guarantees) is evaluated and recorded in an **Architectural Decision Record (ADR)** to establish clear justification early on.

## **Design Phase**

**High-Level Design (HLD)** defines structural system modules, topology, and external communication contracts. **Low-Level Design (LLD)** zooms into detailed component logic, internal class interfaces, algorithms, and local database schemas.

- Architecture vs. Design Distinction:
    - **HLD = Architecture (Macro Strategy):** Defines load-bearing boundaries, messaging channels, and component deployment layouts.
    - **LLD = Design (Micro Implementation):** Defines internal class hierarchies, algorithms, and design patterns (like Strategy or Factory) within a single component.
- **Structure & High-Level Components:** Establishes the overall Architectural Style (e.g., Microservices vs. Layered) and maps out high-level domain components.
- Key Components (Components, Interfaces, Connectors, Configurations):
    - **Components & Connectors:** Modules are defined alongside their communication bridges (e.g., REST vs. Kafka messaging).
    - **Interfaces:** Rigid API contracts (e.g., OpenAPI / proto files) are established so frontend and backend teams can work concurrently.
    - **Configurations:** Topologies (e.g., Kubernetes deployment setups behind load balancers) are mapped out.

## **Development Phase**

Architecture provides explicit implementation guidelines and guardrails. Developers write functional code inside established structural boundaries to maintain high codebase consistency and prevent structural erosion.

- **Hard Architectural Decisions & Rules:** Architecture acts as an operational enforce-point during coding. It enforces strict structural constraints (e.g., *"Presentation layer cannot bypass Business layers to access Persistence directly"*, or *"Application instances must remain stateless"*).
- **Communication & Team Scale:** Clear component boundaries and decoupled interfaces allow multiple independent engineering teams to build features simultaneously in parallel without code conflicts or blocking bottlenecks.
- **Key Components (Constraints):** Prevents developers from taking quick-and-dirty shortcuts that introduce subtle bugs or ruin long-term scalability under load.

## **Testing Phase**

Validates both system functionality and architectural conformance. Integration testing verifies that isolated components communicate properly, while load and resilience testing verify that non-functional requirements are actually met.

- **Architecture-Based Conformance:** Test plans are designed directly around structural boundaries. Tools inspect the dependency graph to ensure developers haven't violated architectural layer rules during development.
- **Validating Quality Attributes / NFRs:** Stress testing validates the system against Black Friday scenarios to ensure performance, throughput, and low latency targets are hit under load.
- **Key Components (Connectors & Interfaces):** Integration tests heavily target **Connectors** (e.g., RabbitMQ queues, REST/gRPC interfaces) to verify contract compliance, error handling, retries, and circuit-breaker behaviors during network disruptions or heavy traffic bursts.

## **Maintenance Phase**

Enables the system to adapt and evolve continuously over time on top of a stable foundation. Feature changes, third-party library updates, and refactoring remain localized, preventing system-wide breakdowns.

- **The "Hard to Change" Principle:** A strong initial architecture ensures that future requirements do not require tearing down the entire system. Changing a feature is like swapping out a couch in a living room, rather than demolishing a load-bearing wall.
- **Managing Cost & Technical Debt:** Well-separated components mean legacy parts can be refactored or replaced independently without incurring massive rework costs or project delays.
- **Key Components (Components & Interfaces):** Highly cohesive, loosely coupled components allow developers to update or rewrite the internal implementation of a service without breaking downstream consumers, provided the **Interface** contract remains intact.

| **SDLC Phase** | **Core Architectural Focus** | **Applicable Dimension** | **Primary Components Involved** | **Main Value Delivered** |
| --- | --- | --- | --- | --- |
| **1. Planning & Analysis** | Tech stack feasibility, NFR prioritization | **Dimension 2** (Quality Trade-offs) | **Rationale (ADR)** | Early risk reduction, cost estimation, business alignment. |
| **2. Design (HLD / LLD)** | Macro blueprint (HLD) vs. Micro detail (LLD) | **Dimension 1 & 4** (Structure & Components) | **Components, Interfaces, Connectors, Configurations** | Clear component boundaries, swappable contracts, parallel development. |
| **3. Development** | Boundary enforcement & coding rules | **Dimension 3** (Hard Decisions & Constraints) | **Constraints** | Codebase consistency, low technical debt, developer guardrails. |
| **4. Testing** | NFR validation & integration testing | **Dimension 2 & 3** (NFRs & Rules Verification) | **Interfaces & Connectors** | Performance under traffic, fault isolation, contract verification. |
| **5. Maintenance** | System evolution & localized updates | **All Dimensions** (Structural Longevity) | **Components & Interfaces** | Low maintenance costs, simple refactoring, long-term stability. |

### Focus: Non-Functional Requirements (NFRs)

![Screenshot 2026-07-07 at 12.00.11 PM.png](Lect#0%20introduction/Screenshot_2026-07-07_at_12.00.11_PM.png)

<aside>
💡

"Architects spend the majority of their time balancing these competing NFRs. For instance, increasing security often requires a trade-off in raw performance."

</aside>

# Common Architectures

- Layered Architecture.
- Microservices Architecture.
- Event-Driven Architecture.
- Client-Server Architecture.

## Architectural Comparison: Monolith vs. Microservices

### Monolithic Architecture

`The Unit`

**Primary Focus:**
Simplicity and speed of initial development.

**Deployment**:
All or nothing. One change requires a full system redeploy.

**Scalability**:
Vertical (Scale Up). Must replicate the entire stack to handle load.

**Tech Stack**:
Unified. Locked into a single language and framework.

**Ideal For**: Startups, MVPs, and small-scale applications.

### Microservices Architecture

`The Ecosystem`

**Primary Focus**: Scalability and independent team autonomy.

**Deployment**:
Continuous. Independent services deploy without affecting others.

**Scalability**:
Horizontal (Scale Out). Scale only the high-traffic services.

**Tech Stack**:
Polyglot. Each service can use the best tool for its specific job.

**Ideal For**: Complex enterprise systems and high-growth platforms.

[Case Study: E-Commerce System Evolution](Lect#0%20introduction/Case%20Study%20E-Commerce%20System%20Evolution%203961a69c0029803d851dd88b5ef1067a.md)

<aside>
💡

# Discussion: Conway's Law

Any organization that designs a system (defined broadly) will produce a design whose structure is a copy of the organization's communication structure.

“Melvin Conway (1967)”

</aside>

[https://youtu.be/bpm9F2S1898](https://youtu.be/bpm9F2S1898)