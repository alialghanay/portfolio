# Lect#1 Architectural Design Process

[https://youtu.be/xooTDKG4FiI?list=PLdsOZAx8I5umhnn5LLTNJbFgwA3xbycar](https://youtu.be/xooTDKG4FiI?list=PLdsOZAx8I5umhnn5LLTNJbFgwA3xbycar)

# The Design Process

Software Architecture defines the fundamental **organization** of a system (its macro structural style), its **components** (modular building blocks and interfaces), their **relationships** (connectors and governing rules/constraints), and its **environment** (the operational context driving Quality Attributes and trade-offs).

![Screenshot 2026-07-07 at 1.24.28 PM.png](Lect#1%20Architectural%20Design%20Process/Screenshot_2026-07-07_at_1.24.28_PM.png)

```
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                                  SOFTWARE ARCHITECTURE                                  │
└────────────────────────────────────────────┬────────────────────────────────────────────┘
                                             │
      ┌──────────────────────┬───────────────┴───────────────┬──────────────────────┐
      ▼                      ▼                               ▼                      ▼
┌──────────────────┐   ┌───────────────────┐   ┌───────────────────────────┐  ┌───────────────────┐
│   ORGANIZATION   │   │    COMPONENTS     │   │       RELATIONSHIPS       │  │    ENVIRONMENT    │
│  (Dimension 1)   │   │   (Dimension 4)   │   │       (Dimension 3)       │  │   (Dimension 2)   │
├──────────────────┤   ├───────────────────┤   ├───────────────────────────┤  ├───────────────────┤
│ Macro Structural │   │ Modular Building  │   │ Communication Connectors  │  │ Operational       │
│ Style & Patterns │   │ Blocks            │   │ (REST, RabbitMQ)          │  │ Context           │
│ (Monolith vs.    │   │                   │   │                           │  │                   │
│ Microservices)   │   │ System Interfaces │   │ Governing Rules &         │  │ Quality Attributes│
│                  │   │ & Configurations  │   │ Structural Constraints    │  │(NFRs) & Trade-offs│
└──────────────────┘   └───────────────────┘   └───────────────────────────┘  └───────────────────┘
```

SA serves as the conceptual bridge translating the Problem Space (Requirements) into the Solution Space (Implementation).

```
                  ┌─────────────────────────────────────────┐
                  │              PROBLEM SPACE              │
                  │   • Stakeholder & Business Needs        │
                  │   • Functional Requirements             │
                  │   • Architectural Drivers (NFRs / QAs)  │
                  └────────────────────┬────────────────────┘
                                       │
                                       ▼
                  ┌─────────────────────────────────────────┐
                  │          SOFTWARE ARCHITECTURE          │
                  │         (The Conceptual Bridge)         │
                  │   • Structural Design & Trade-offs      │
                  │   • Architectural Decisions (ADRs)      │
                  │   • Enforced Rules & Guardrails         │
                  └────────────────────┬────────────────────┘
                                       │
                                       ▼
                  ┌─────────────────────────────────────────┐
                  │             SOLUTION SPACE              │
                  │   • Technology Stack & Frameworks       │
                  │   • Low-Level Design (LLD / Classes)    │
                  │   • Concrete Implementation & Code      │
                  └─────────────────────────────────────────┘
```

## The Evolution of Architecture

**Why Do We Need a Process?**

Historically, early software development operated on a code-first mindset centered strictly on algorithms and feature implementation. As applications grew, this ad-hoc approach produced fragile, tightly coupled "spaghetti code" that made systems impossible to scale, expensive to maintain, and prone to catastrophic runtime failures under load. The software industry formally established Software Architecture in the 1990s as a structured discipline to eliminate this costly guesswork, replacing unstructured coding with a predictable, repeatable design process.

> 
> 
> - **The Problem:** In early software engineering, developers jumped straight into writing code ("code-first"). As applications grew in complexity and traffic, this ad-hoc design caused:
>     - **Spaghetti Code:** Entangled codebases where changes break unrelated features.
>     - **Technical Debt:** Costly rework forced by bad early decisions.
>     - **System Failures:** Outages caused by an inability to scale under heavy load.
> - **The Solution:** In the **1990s**, Software Architecture formally emerged as an engineering discipline to establish a systematic design blueprint before writing code.

```
┌──────────────────────────────────────┐       ┌────────────────────────────────────────┐
│        PRE-1990s: "CODE-FIRST"       │       │       1990s–PRESENT: DESIGN PROCESS    │
├──────────────────────────────────────┤  ───► ├────────────────────────────────────────┤
│ • Focus: Algorithms & quick features │       │ • Focus: System structure & scalability│
│ • Approach: Ad-hoc development       │       │ • Approach: Structured engineering     │
│ • Result: "Spaghetti Code" & crash   │       │ • Result: Maintainable, stable systems │
└──────────────────────────────────────┘       └────────────────────────────────────────┘
```

## The Core Steps

The Design Process is a systematic transformation that bridges the **Problem Space** (Stakeholder Needs AKA requirements) to the **Solution Space** (Concrete Architecture AKA implementation) to avoid historic structural failures.

The architectural design process follows a sequential 4-stage pipeline (conceptually matching methodologies like *Attribute-Driven Design / ADD*): 

1. **Requirement Analysis**: Understanding stakeholder needs and context.
2. **Driver Identification:** Identifying architectural drivers.
3. **Design Synthesis:** Selecting architectural patterns and tactics.
4. **Architecture Evaluation**: Evaluating and refining the architecture.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                             THE 4-STEP DESIGN PIPELINE                           │
└────────────────────────────────────────┬─────────────────────────────────────────┘
                                         │
 ┌──────────────────────┐      ┌─────────┴────────────┐      ┌─────────────────────┐
 │ 1. REQUIREMENT ANALYSIS     │2. DRIVER IDENTIFICATION│    │3. DESIGN SYNTHESIS  │
 │Understanding Context │      │Finding Key Drivers   │      │    Choosing Patterns│
 └──────────┬───────────┘      └─────────┬────────────┘      └──────────┬──────────┘
            │                            │                              │
            │  What are business &       │  Which QAs (NFRs)            │  Which patterns   │
            │  user needs?               │  shape the system?           │  & tactics solve  │
            │                            │                              │  these drivers?   │
            └────────────────────────────┼──────────────────────────────┘
                                         │
                                         ▼
                               ┌──────────────────┐
                               │ 4. ARCHITECTURE  │
                               │    EVALUATION    │
                               │ Refine & Validate│
                               └──────────────────┘
```

| **Step** | **Phase** | **Key Action & Objective** | **Output / Artifact** |
| --- | --- | --- | --- |
| **1** | **Requirement Analysis** | Analyze stakeholder needs, domain context, constraints, and functional requirements. | Raw Requirements & Context Model |
| **2** | **Driver Identification** | Isolate **Architectural Drivers**—the critical Quality Attributes (NFRs, e.g., security, latency) that dictate system shape. | Prioritized Architectural Drivers |
| **3** | **Design Synthesis** | Select higher-level architectural patterns (e.g., Microservices, Event-Driven) and tactics to address the drivers. | Architectural Draft & Topology |
| **4** | **Architecture Evaluation** | Assess trade-offs, stress-test design choices against failure scenarios, and refine decisions. | Validated Blueprint & ADRs |

```
 ┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
 │                               SDLC PHASE 1: PLANNING & ANALYSIS                                  │
 └────────────────────────────────────────────────┬─────────────────────────────────────────────────┘
                                                  │
                       ┌──────────────────────────┴──────────────────────────┐
                       ▼                                                     ▼
     ┌───────────────────────────────────┐                 ┌───────────────────────────────────┐
     │ 1. REQUIREMENT ANALYSIS           │                 │ 2. DRIVER IDENTIFICATION          │
     │    (Understanding Context)        │ ──────────────► │    (Finding Key Drivers)          │
     ├───────────────────────────────────┤                 ├───────────────────────────────────┤
     │ What are business, domain,        │                 │ Which NFRs/QAs (Security, Scale)  │
     │ and functional needs?             │                 │ heavily shape macro choices?      │
     └───────────────────────────────────┘                 └───────────────────────────────────┘
                                                                             │
 ┌───────────────────────────────────────────────────────────────────────────┼──────────────────────┐
 │                               SDLC PHASE 2: DESIGN (HIGH-LEVEL DESIGN)    │                      │
 └───────────────────────────────────────────────────────────────────────────┼──────────────────────┘
                                                                             ▼
                       ┌─────────────────────────────────────────────────────┴──────────────────────┐
                       ▼                                                     ▼
     ┌───────────────────────────────────┐                  ┌───────────────────────────────────┐
     │ 3. DESIGN SYNTHESIS               │                  │ 4. ARCHITECTURE EVALUATION        │
     │    (Choosing Patterns & Tactics)  │ ──────────────►  │    (Refine, Validate & Document)  │
     ├───────────────────────────────────┤                  ├───────────────────────────────────┤
     │ Which architectural styles        │                  │ Assess trade-offs, run ATAM/tests,│
     │ and connectors solve drivers?     │                  │ and formalize decisions (ADRs).   │
     └───────────────────────────────────┘                  └───────────────────────────────────┘
                                                                             │
                                                                             ▼
 ┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
 │                           SDLC NEXT PHASES: DEVELOPMENT, TESTING, MAINTENANCE                    │
 │• LLD / Class Design  ──►  • Enforce Guardrails  ──►  • Verify NFR Contracts  ──►  • Low-Debt Ops │
 └──────────────────────────────────────────────────────────────────────────────────────────────────┘
```

# Iterative Cycle

**Not a Linear Path, Architecture is not a one-shot**, linear event. It is a continuous, **iterative, feedback loop** executed during early SDLC design to ensure the blueprint is fully stress-tested before committing to expensive code implementation ("laying bricks").

[https://youtu.be/gYW_88YYo0c?si=QydGwTPgXmDOI74m](https://youtu.be/gYW_88YYo0c?si=QydGwTPgXmDOI74m)

> 
> 
> 
> A key principle is that the process is highly iterative, not linear.
> 

> 
> 
> 
> Architects cycle through planning, building, and evaluating, refining as they learn more about the constraints.
> 

> 
> 
> 
> It is common to expect 3 to 5 full iterations before reaching a stable architectural blueprint.
> 

The 4-step design process (Requirements $\rightarrow$ Drivers $\rightarrow$ Synthesis $\rightarrow$ Evaluation) cycles repeatedly. Discoveries made during **Evaluation** or **Synthesis** often reveal hidden constraints, forcing a refinement loop back to earlier steps.

```
                  ┌─────────────────────────────────────────────────────────┐
                  │                 SDLC PHASE: DESIGN (HLD)                │
                  └────────────────────────────┬────────────────────────────┘
                                               │
               ┌───────────────────────────────┴───────────────────────────────┐
               ▼                                                               ▼
  ┌──────────────────────────┐                                   ┌──────────────────────────┐
  │  1. REQUIREMENT ANALYSIS │                                   │  2. DRIVER IDENTIFICATION│
  │  & Domain Context        │                                   │  (Prioritizing NFRs)     │
  └────────────┬─────────────┘                                   └────────────┬─────────────┘
               │                                                              │
               │                                                              │
               │         ┌──────────────────────────────────────────┐         │
               └────────►│         3. DESIGN SYNTHESIS              │◄────────┘
                         │       (Selecting Styles & Components)    │
                         └────────────────────┬─────────────────────┘
                                              │
                                              ▼
                         ┌──────────────────────────────────────────┐
                         │       4. ARCHITECTURE EVALUATION         │
                         │    (Risk Analysis & Trade-offs)          │
                         └────────────────────┬─────────────────────┘
                                              │
                                              │◄──────── Iteration Loop ───────┐
                                              │  (Expected 3 to 5 cycles until │
                                              │   blueprint stability)         │
                                              └────────────────────────────────┘
```

## Blueprint Before Bricks

**The "Civil Engineering" Metaphor**

> Case Study: E-Commerce Platform Architecture
> 
> 
> "You do not lay a single foundation brick without a approved architectural blueprint; similarly, you do not write production code without a validated system architecture.”
> 
- In software, designing an E-Commerce Platform requires major decisions before a single line of code is written.
- Teams must evaluate microservices vs. monolith and define payment integrations based on traffic projections.
- Where the Analogy Holds True:
    - **Cost of Change:** Fixing a foundation flaw on paper costs minutes; fixing it after concrete is poured (or after 100k lines of code are written) costs millions.
    - **Upfront Planning:** Critical decisions—like structural load boundaries in a building or monolith vs. microservices in software—must be settled before execution begins.
- Where the Analogy Breaks Down:
    - Physical buildings are rigid once built. Software blueprints, while hard to change, are built over iterative cycles and designed with strategic extension points to evolve over time.

<aside>
💡

### Design Process: Summary & Q&A Review

- Q1: Why is architectural design described as intentional rather than accidental?
    
    Architectural design relies on a structured, deliberate process (the 4-step pipeline) rather than ad-hoc, code-first development. This ensures system boundaries, non-functional requirements (QAs/NFRs), and tech stack trade-offs are explicitly engineered before writing code, preventing accidental "spaghetti code" and costly structural debt.
    
- Q2: What is the primary role of the "Master Blueprint" in the software development lifecycle?
    
    The Master Blueprint (High-Level Design / HLD) serves as the authoritative structural contract for engineering teams. It bridges the **Problem Space** (requirements) and the **Solution Space** (implementation) by defining:
    
    - System topology and architectural styles (e.g., Microservices vs. Monolith).
    - Interfaces and interaction contracts (APIs, connectors).
    - Strict structural guardrails and layer constraints.
- **Q3: Why is the architectural design process iterative rather than linear?**
    
    Architecture is an evolutionary cycle. During the **Architecture Evaluation** step, architects frequently uncover hidden risks, trade-offs, or new constraints. This requires returning to earlier steps (Driver Identification or Design Synthesis) to re-evaluate and refine decisions. A stable architectural blueprint typically requires **3 to 5 full iterations** before code implementation begins.
    
- Q4: How does the "Blueprint Before Bricks" concept apply specifically to the SDLC?
    
    Just as civil engineers do not lay foundation bricks without an engineered building plan, software teams must not write feature code without an evaluated architectural design. Making structural decisions (like choosing database paradigms or message queue connectors) on paper costs minutes; changing them post-implementation requires rebuilding core system foundations.
    
</aside>

## Requirements & Architecture: The Foundation of Structure

Architecture cannot exist in a vacuum. It is the structural bridge that translates business goals and requirements into technical reality. Every major architectural decision must be directly **traceable** back to a business requirement.

### What Connects Needs to Solutions?

- Requirements are the **absolute foundation** of architectural design, defining what the system must do and how well it must perform. **Requirements = What & How Well:** Requirements define both the functional expectations (*what* the system does) and the operational constraints (*how well* it must perform under load).
- Architecture **translates** these raw requirements into major structural decisions, **Architecture = How:** Architecture defines the macro structural decisions that make fulfilling those requirements possible.
- The Goal is to understand why architecture **cannot exist in a vacuum** without clear requirements

```
┌─────────────────────────────────────────┐
│           REQUIREMENTS (WHAT)           │
│   • Functional Capabilities             │
│   • Quality Attributes (NFRs)           │
│   • Business & Domain Constraints       │
└────────────────────┬────────────────────┘
                     │
                     │  ◄── TRACEABILITY BRIDGE
                     │      (Every decision links back)
                     ▼
┌─────────────────────────────────────────┐
│           ARCHITECTURE (HOW)            │
│   • Macro Styles & Patterns             │
│   • Layer Rules & Guardrails            │
│   • Component & Connector Selection     │
└─────────────────────────────────────────┘
```

### The Cost of Disconnect

Driving the Design, A mismatch between requirements and architecture is the **single leading cause of software project failure**. An architecture built on false assumptions leads to over-engineering, performance bottlenecks, or complete system rewrites.

1. **Requirements Engineering** dictates what the system must do, while **Architecture** defines how.
2. Architecture must be **deliberately designed** to satisfy requirements in modern practice.

### The Concept of the Bridge

To prevent a disconnect between requirements and implementation, architects follow a strict **Traceability Pipeline.**

1. **Architecture** serves as the critical bridge connecting business requirements to technical implementation.
2. **Traceability**: It is vital that every architectural decision can be traced directly back to a specific requirement.
3. Not all requirements are equal; some drive broad structural decisions while others are details.

```
┌──────────────────────────┐
│  1. Business Requirement │  "System must process payments securely with sub-second latency."
└────────────┬─────────────┘
             ▼
┌──────────────────────────┐
│ 2. Architectural Driver  │  Isolate Drivers: Latency (< 500ms) + Security (PCI-DSS compliance).
└────────────┬─────────────┘
             ▼
┌──────────────────────────┐
│ 3. Structural Decision   │  Decide: Event-Driven architecture with an In-Memory Cache (Redis).
└────────────┬─────────────┘
             ▼
┌──────────────────────────┐
│ 4. ADR & Constraint      │  Document: ADR-004 + Enforce rule "No direct database writes during peak."
└──────────────────────────┘
```

#### **Not All Requirements Are Equal**

To understand why requirements drive architecture, consider the **"Skyscraper Blueprint"**:

- **Architectural Requirements (Load-Bearing):** Specifying that the building must withstand a Category 5 hurricane or accommodate 10,000 residents determines the foundational steel frame, elevator topology, and concrete density (**Macro Structure**).
- **Non-Architectural Requirements (Cosmetic Details):** Specifying the wall paint color or door handle design is important for the user, but it does *not* alter the load-bearing frame (**Implementation Detail**).

**Architectural Insight:** The architect’s job is to filter raw requirements and isolate the few **Architectural Drivers** that act as "load-bearing pillars" for the system.

## Bidirectional Influence

Requirements do not simply flow one way into architecture. Instead, requirements and architecture exist in a **continuous feedback loop**, shaping each other through technical discovery, negotiation, and strategic trade-offs.

1. **Requirements drive decisions**, but architecture also reveals missing or conflicting requirements through the process.
2. e.g. Proposing a strict client-server split might expose latency constraints stakeholders hadn't originally stated.
3. Requirements and architecture **evolve together** through continuous negotiation and strategic trade-offs.

```
┌─────────────────────────────────────────┐
│              REQUIREMENTS               │
│      (Business Needs & Drivers)         │
└────────────────────┬────────────────────┘
                     │  ▲
   Requirements      │  │  Discovers Technical Limits,
   Drive Structure   │  │  Conflicts & Missing Needs
                     ▼  │
┌─────────────────────────────────────────┐
│              ARCHITECTURE               │
│     (Structural Choices & Patterns)     │
└─────────────────────────────────────────┘
```

## **High Stakes in Real-Time Systems**

 **📊 Case Study: Traffic Routing App (Evidence & Analogy)**

| **Dimension** | **Scenario / Action** | **Impact on System** |
| --- | --- | --- |
| **Requirement (Driver)** | Reroute users within **2 seconds** of a detected traffic incident to ensure safety and efficiency. | Establishes a strict low-latency Non-Functional Requirement (NFR). |
| **Architectural Choice** | Implement an **Event-Driven, Asynchronous Architecture** using stream processing (e.g., Apache Kafka / WebSockets). | Bypasses slow batch-processing or periodic polling to achieve microsecond event processing. |
| **Architectural Trade-off** | Running complex stream calculations on **legacy hardware** spikes CPU and exceeds latency limits. | **Strategic Negotiation:** Architects negotiate with business stakeholders to either upgrade infrastructure or downgrade the rerouting target (e.g., 2s $\rightarrow$ 5s). |

```
┌──────────────────────────┐
│  1. Identify Conflict    │  Architecture evaluation reveals 2s latency impossible on current budget.
└────────────┬─────────────┘
             ▼
┌──────────────────────────┐
│ 2. Evaluate Trade-Offs   │  Compare costs: Upgrade cloud hardware ($$) vs. lower target to 5s ($0).
└────────────┬─────────────┘
             ▼
┌──────────────────────────┐
│ 3. Stakeholder Alignment │  Present trade-offs to business leads; negotiate acceptable balance.
└────────────┬─────────────┘
             ▼
┌──────────────────────────┐
│ 4. Update Requirements   │  Refine requirements document and log decision in ADR.
└──────────────────────────┘
```

<aside>
💡

Wrap-Up: Requirements & Architecture (Q&A Review)

- Q1: Why are requirements considered the absolute foundation of software architecture?
    
    Requirements define both *what* the system must do functionally and *how well* it must perform operationally (Quality Attributes / NFRs). Architecture cannot exist in a vacuum; its sole purpose is to translate those raw requirements into a macro structural design capable of satisfying business goals.
    
- Q2: Why is a disconnect between requirements and architecture considered the leading cause of project failure?
    
    A disconnect means the architecture is built on wrong assumptions. This leads to either:
    
    1. **Catastrophic runtime failures** under real-world load because critical Quality Attributes (like 99.99% availability or low latency) were ignored during structural design.
    2. **Wasted capital and over-engineering** by building complex distributed systems when a simple monolith would have fulfilled the actual business needs.
- Q3: What is "Traceability" in system design, and why is it critical?
    
    Traceability is the clear, direct mapping between every structural choice (e.g., introducing an asynchronous message bus or Redis cache) and a specific stakeholder requirement or architectural driver. It prevents arbitrary tech-stack decisions and ensures every design element serves a documented business goal.
    
- Q4: Are all functional requirements considered "Architectural Drivers"?
    
    No. Most functional requirements (e.g., adding a form field or changing button colors) are localized implementation details (LLD/Code). Only requirements that impact system-wide properties—such as peak concurrency, data consistency, security boundaries, or latency targets—act as **Architectural Drivers** that shape the macro structure.
    
- Q5: Why is the relationship between requirements and architecture bidirectional rather than a one-way path?
    
    While requirements initially drive design decisions, the process of modeling an architecture exposes technical realities, missing requirements, and conflicting goals (e.g., real-time performance vs. legacy hardware limits). The architecture feeds these discoveries back to stakeholders, forcing requirements to be refined, re-prioritized, or negotiated.
    
- Q6: How did the Traffic Routing case study demonstrate strategic trade-offs and negotiation?
    
    The strict business requirement of rerouting users within 2 seconds forced an **Event-Driven, Asynchronous Architecture**. However, technical constraints (legacy hardware) created a performance bottleneck. This forced a **strategic trade-off and negotiation**: stakeholders had to either invest in upgraded hardware infrastructure or adjust the SLA requirement to a realistic latency target.
    
</aside>

[https://www.youtube.com/watch?v=9SSvdLnmDiI](https://www.youtube.com/watch?v=9SSvdLnmDiI)

# Quality Attributes

## Features vs. Qualities

While **Functional Requirements** define *what* a system does, **Non-Functional Requirements (NFRs / Quality Attributes)** define *how well* it performs. Functional code delivers features, but Quality Attributes dictate whether the architecture succeeds or crashes under real-world conditions.

**Understanding the Distinction:**

1. We must understand the **critical distinction** between what a system does and how well it does it.
2. **Functional**: behaviors and services. **Non-functional**: qualities and constraints.
3. Our goal is to clearly **differentiate** and **categorize** these essential system needs.

## What Causes Systems to Crash?

**The Hidden Danger (Historical Context):** Recognized since the 1970s, stakeholders naturally focus on visible features (FRs). However, ignoring NFRs like concurrency capacity or recovery times is the primary cause of system crashes and catastrophic post-launch failures.

## The "What": Functional Requirements

Main Concept: Defining System Capabilities

- **Definition**:
Specific behaviors, features, or functions the system must perform.
- **Format & Examples**:
Often "The system shall `[do X]` ,” such as depositing funds or calculating tax.
- **Impact**:
Drives component identification and code logic, but usually not the overall structure.

## The "How Well": Non-functional Requirements

Main Concept: Constraints on System Performance (NFR)

- **Definition**:
Constraints on how the system performs its functions, focusing on qualities like speed and security.
- **Format:** 
Often states performance constraints:
"Response time shall be under 2 seconds".
- **Impact:**
NFRs dictate the overall architecture. A single NFR can force a complete change of the entire system.

```
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                                SYSTEM REQUIREMENTS                                      │
└────────────────────────────────────────────┬────────────────────────────────────────────┘
                                             │
                      ┌──────────────────────┴──────────────────────┐
                      ▼                                             ▼
┌──────────────────────────────────────────┐   ┌──────────────────────────────────────────┐
│       FUNCTIONAL REQUIREMENTS (FR)       │   │     NON-FUNCTIONAL REQUIREMENTS (NFR)    │
│            "What the system does"        │   │          "How well it does it"           │
├──────────────────────────────────────────┤   ├──────────────────────────────────────────┤
│ • Specific behaviors, capabilities, &    │   │ • Operational constraints & system traits│
│   services.                              │   │   (Quality Attributes / "-ilities").     │
│ • Drives component logic & classes (LLD).│   │ • Dictates macro system architecture.    │
│ • Example: "The system shall calculate   │   │ • Example: "Response time shall be under │
│   tax at checkout."                      │   │   500ms for 100,000 concurrent users."   │
└──────────────────────────────────────────┘   └──────────────────────────────────────────┘
```

## Case Study: The Unusable Cash Machine

Example: ATM Requirements Failure

Consider an Automated Teller Machine (ATM):

- **Functional Requirements**: The machine must dispense cash, accept deposits, and print receipts.
- **Non-functional Requirements**:
    - *Latency:* Takes 5 minutes to validate a transaction.
    - *Security:* Transmits customer PINs in clear text over the network.
    - *Availability:* Crashes every time 3 users attempt withdrawals simultaneously.

<aside>
⚠️

**Key Architectural Takeaway:** A system that satisfies 100% of its functional requirements but fails its non-functional requirements is a **totally failed system**.

</aside>

## **The "-ilities" of Software:**

**What are Quality Attributes**?
Measurable or testable properties that evaluate how well a system satisfies stakeholder needs.

**Formalizing the Vague**
They translate vague non-functional requirements into precise, quantifiable architectural drivers.

<aside>
🎯

Learning Objectives

- Specify critical quality attributes.
- Measure system performance & reliability.
- Balance trade-offs between "ilities”.
</aside>

### Formalizing Quality Attributes (**P**rocedural & **E**vidence)

**Moving Past the "Subjectivity Trap"**

Vague goals like *"the system must be fast"* or *"the platform must be secure"* are useless for architectural planning. Quality Attributes translate ambiguous business desires into **precise, quantifiable, and testable architectural drivers**.

- **Standardized Roots:** Derived from international software engineering quality models such as **ISO/IEC 9126** and **ISO/IEC 25010**.
- A Concrete Vocabulary, Quality attributes provide a concrete vocabulary for architects to discuss non-functional requirements precisely.

## The Core Quality Taxonomy

Main Concept: Key System Properties

- **Performance:** Responsiveness, throughput, and latency**.**
- **Availability:** Uptime percentage and fault tolerance.
- **Security**: Confidentiality, integrity, and preventing unauthorized access.
- **Modifiability**: The ease and cost of making changes to the system.

| **Quality Attribute** | **Core Focus** | **Key Metrics / Elements** |
| --- | --- | --- |
| **Performance** | System responsiveness and resource usage. | Latency, response time, throughput, memory consumption. |
| **Availability** | Operational uptime when needed by users. | Uptime percentage (e.g., 99.99%), mean time between failures (MTBF). |
| **Security** | Protecting system assets and data integrity. | Confidentiality, integrity, authentication, defense against attacks. |
| **Modifiability** | Ease and cost of making future changes. | Coupling, cohesion, refactoring friction, maintainability. |

**Inherent Tensions & Trade-Offs**

Quality attributes frequently conflict with one another. Elevating one attribute often degrades another:

```
┌─────────────────────────────────┐               ┌─────────────────────────────────┐
│     INCREASE SECURITY           │               │     INCREASE PERFORMANCE        │
│ • Multi-factor authentication   │   VS.         │ • Strip validation layers       │
│ • End-to-end encryption         │               │ • In-memory unencrypted caches  │
│ └──► INCREASES LATENCY (SLOWER) │               │ └──► LOWERS SECURITY & CONTROL  │
└─────────────────────────────────┘               └─────────────────────────────────┘
```

**Architectural Law:** Every architecture represents a set of deliberate trade-offs. You cannot maximize all "-ilities" simultaneously.

<aside>
💡

Wrap-Up: Quality Attributes (Q&A Review)

- Q1: What is the fundamental difference between a Functional Requirement and a Quality Attribute?
    
    Functional Requirements define **what** services or features a system performs (e.g., "dispense cash"), whereas Quality Attributes (NFRs) define **how well** the system performs those services under operational constraints (e.g., "dispense cash within 3 seconds under a 99.99% availability target").
    
- Q2: Why do non-functional requirements (NFRs) drive macro architecture more than functional requirements?
    
    Functional requirements typically drive localized business logic, class designs, and component interfaces (LLD). In contrast, a single NFR—such as sub-millisecond response times or handling 100,000 concurrent writes—forces global architectural choices like introducing distributed caches, message queues, database sharding, or event-driven topologies.
    
- **Q3: What is the "Subjectivity Trap," and how do Quality Attributes solve it?**
    
    The Subjectivity Trap occurs when stakeholders specify requirements using ambiguous terms like "fast," "secure," or "scalable," which cannot be measured or tested. Quality Attributes solve this by using standardized frameworks (ISO 25010) to transform vague statements into quantifiable, testable metrics (e.g., "Latency < 200ms at 1,000 requests/sec").
    
- Q4: Why are architectural trade-offs inevitable when addressing Quality Attributes?
    
    Quality attributes exist in natural tension with one another. For example, adding heavy encryption and authentication mechanisms enhances **Security** but increases processing latency, impacting **Performance**. An architect's job is not to maximize every attribute, but to balance trade-offs based on prioritized business drivers.
    
</aside>

# Architectural Driver

While a system may have thousands of functional requirements, only a **"vital few"** forces dictate its high-level design. **Architectural Drivers** act as the steering wheel of the design process, narrowing infinite possibilities down to a single viable technical architecture.

## **Identifying the Vital Few**

What Shapes the System?

Architectural drivers are the key forces that shape, constrain, and guide high-level design decisions.

Prioritization & Focus

- While projects have thousands of requirements, only a "vital few" dictate the high-level architecture.
- The goal is to prioritize these to avoid over or under-engineering the system.

**Focus on the subset that truly matters.**

## The Danger of the Vacuum

Background: Narrowing the Infinite

Design Constraints

Architecture cannot be designed in a vacuum; every decision must respond to a driving concern.

Narrowing the Infinite:

- There are infinite ways to build a software system; drivers narrow these down to a finite set of viable solutions.
- Without clear drivers, an architecture becomes completely arbitrary.

**Strategy: Define or Fail.**

## The Three Pillars of Drivers

Architectural Drivers fall into three distinct categories that shape and constrain the high-level system structure:

- **High-priority Functional Requirements**, Core system capabilities critical to business success.
- **Critical Quality Attributes**, The non-functional "ilities" (Performance, Security) that the system must satisfy.
- **Constraints**, Non-negotiable technical or business boundaries.

```
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                                ARCHITECTURAL DRIVERS                                    │
└────────────────────────────────────────────┬────────────────────────────────────────────┘
                                             │
      ┌──────────────────────────────────────┼──────────────────────────────────────┐
      ▼                                      ▼                                      ▼
┌───────────────────────────┐  ┌───────────────────────────┐  ┌───────────────────────────┐
│  CORE FUNCTIONAL DRIVERS  │  │ CRITICAL QUALITY ATTR.    │  │       CONSTRAINTS         │
│  (High-Priority FRs)      │  │ (Non-Functional QAs)      │  │ (Zero-Degree-of-Freedom)  │
├───────────────────────────┤  ├───────────────────────────┤  ├───────────────────────────┤
│ Core business processes   │  │ Key "-ilities" that shape │  │ Non-negotiable boundaries │
│ critical to system success│  │ macro design (e.g., peak  │  │ imposing strict limits    │
│ (e.g., Processing         │  │scale, 99.999% uptime).    │  │ (e.g., GDPR, legacy RDBMS)│
   transactions)
└───────────────────────────┘  └───────────────────────────┘  └───────────────────────────┘
```

## Zero-Degree-of-Freedom Decisions

Constraints are non-negotiable rules or boundaries that **must** be respected. Unlike Quality Attributes (which involve trade-offs and spectrums), constraints leave **zero degrees of freedom**—you must design around them.

**Definition of Constraints:** Limitations that must be respected; you have no choice but to design around them.

**Common Constraint Types:**

| **Constraint Type** | **Description** | **Real-World Examples** |
| --- | --- | --- |
| **Technical Constraints** | Mandatory technologies, legacy platforms, or physical hardware limits. | Must run on low-power ARM microcontrollers; must integrate with a 20-year-old COBOL mainframe. |
| **Business Constraints** | Financial, time, or organizational boundaries. | Strict 3-month launch deadline; fixed $50k cloud budget; development team skill limits. |
| **Legal / Regulatory** | Compliance laws and mandatory safety standards. | GDPR data privacy, HIPAA medical storage, PCI-DSS payment encryption. |

## Medical Monitoring Device (**E**vidence & **A**nalogy)

Case Study: Life or Death Constraints

Consider an embedded ECG Heart-Rate Monitor where life-safety is involved:

```
                        PROBLEM SPACE                                         SOLUTION SPACE
┌──────────────────────────────────────────────────────────┐      ┌──────────────────────────────────────────────────┐
│ • FR Driver: Real-time processing of heart signals       │      │ • Deterministic Real-Time OS (RTOS)              │
│ • QA Driver: Ultra-high availability & zero data loss    │ ───► │ • Heavy hardware redundancy                      │
│ • Constraint: Low-power embedded ARM processor           │      │ • Trade-off: Absolute Reliability over           │
└──────────────────────────────────────────────────────────┘      │   Modifiability or Developer Velocity            │
                                                                  └──────────────────────────────────────────────────┘
```

- **Engineering Strategy:** The constraint (low-power ARM processor) combined with the primary QA driver (reliability) forced the team to use a **Deterministic RTOS** and cut out heavy frameworks.
- **The Strategic Trade-off:** The team deliberately sacrificed **modifiability and developer velocity** to guarantee **absolute fault tolerance**.

**Strategy: Reliability Over Flexibility.**

## 📑 Key Terminology (**R**eference)

- **Architectural Drivers:** The prioritized subset of functional requirements, quality attributes, and constraints that determine a system's macro structure.
- **The "Vital Few":** The Pareto principle applied to architecture: ~5% of all project requirements dictate ~95% of major architectural decisions.
- **Zero-Degree-of-Freedom:** A situation where a constraint eliminates all alternative technical options, dictating a mandatory design choice.

<aside>
💡

Wrap-Up: Architectural Drivers (Q&A Review)

- Q1: What are Architectural Drivers, and why are they called the "Vital Few"?
    
    Architectural Drivers are the high-priority functional requirements, critical quality attributes, and constraints that shape a system's macro design. Out of thousands of functional user stories in a project, only a "vital few" (the primary drivers) actually force structural architecture decisions.
    
- **Q2: What happens when an architecture is designed in a "vacuum"?**
    
    Designing in a vacuum means making structural choices without clear, documented architectural drivers. This results in arbitrary technology choices, over-engineering (e.g., choosing complex microservices for a low-traffic app), or complete system failure when unaddressed load/security requirements hit production.
    
- **Q3: What are the three pillars of Architectural Drivers?**
    1. **High-Priority Functional Requirements:** Core capabilities critical to business success.
    2. **Critical Quality Attributes:** Key non-functional "-ilities" (e.g., latency, availability).
    3. **Constraints:** Non-negotiable technical, business, or regulatory boundaries.
- **Q4: How does a "Constraint" differ from a "Quality Attribute"?**
    
    Quality Attributes represent desirable system properties that can be negotiated and balanced through trade-offs (e.g., tuning latency vs. security). Constraints represent **zero-degree-of-freedom decisions**—rigid boundaries (such as legal regulations or legacy hardware limits) that architects have no choice but to strictly obey.
    
- **Q5: In the Medical Monitoring case study, what strategic trade-off was made?**
    
    To satisfy the constraint of running on a low-power ARM processor while achieving ultra-high reliability (QA driver), the engineers chose a deterministic Real-Time OS (RTOS) with heavy redundancy. They explicitly sacrificed **modifiability** and **ease of development** in favor of **absolute system reliability**.
    
</aside>

# Attribute-Driven Design (ADD) Framework: From Theory to Blueprint

Architecture is not created by magic or guesswork. **Attribute-Driven Design (ADD)** is a systematic, repeatable 5-step methodology that converts prioritized **Architectural Drivers** into concrete technical blueprints while preventing architectural erosion.

## From Theory to Blueprint

Introduction: The Structured Methodology

Deep Dive Overview
This deep dive looks at the concrete methodology used to create the architecture, moving from identified drivers to logical structures.

The Structured Journey:

- Transform abstract requirements into a concrete technical blueprint.
- Systematically bridge the gap between business needs and system design.
- Apply rigorous design patterns to ensure scalability and reliability.

## Avoiding the Vacuum (Formalizing the Steps)

Architecture is not created by magic; it relies on repeatable, logical methodologies that ground design in evidence.

The Methodology Framework

- Utilize frameworks like Attribute-Driven Design (ADD) and the 4+1 View Model.
- Structured approaches prevent architectural erosion as complex systems scale.
- Ensure alignment between stakeholders through standardized visualization.

**Why a Structured Framework?**

- **Grounding Design in Evidence:** ADD prevents architects from picking trends or technologies arbitrarily. Patterns are chosen solely based on their proven ability to satisfy prioritized quality attribute drivers.
- **Avoiding Architectural Erosion:** As systems grow, ad-hoc decisions cause the codebase to decay. Structured approaches (ADD + C4 visualization + ATAM evaluation) preserve design integrity over time.

## The ADD Framework Steps

The ADD process follows a precise iterative cycle:

1. Review Inputs: Confirm and analyze the prioritized architectural drivers.
2. Establish Iteration Goal: Determine which part of the system is being designed right now. 
3. Establish Structures: Select architectural patterns and tactics that satisfy the drivers.
4. Define Interfaces: Determine how the distinct components will interact.
5. Verify & Refine: Assess if the structure meets the drivers; iterate if needed.

```
┌─────────────────────────────────────────┐
│        STEP 1: REVIEW INPUTS            │  Confirm & analyze prioritized Drivers
└────────────────────┬────────────────────┘  (FRs, Quality Attributes, Constraints)
                     ▼
┌─────────────────────────────────────────┐
│     STEP 2: ESTABLISH ITERATION GOAL     │  Select specific system scope or boundary
└────────────────────┬────────────────────┘  (e.g., "Design Checkout & Payment Engine")
                     ▼
┌─────────────────────────────────────────┐
│     STEP 3: ESTABLISH STRUCTURES        │  Choose Architectural Styles, Patterns &
└────────────────────┬────────────────────┘  Tactics (e.g., Saga Pattern, Circuit Breakers)
                     ▼
┌─────────────────────────────────────────┐
│       STEP 4: DEFINE INTERFACES         │  Specify API endpoints, schemas, events &
└────────────────────┬────────────────────┘  data flow contracts between components
                     ▼
┌─────────────────────────────────────────┐
│       STEP 5: VERIFY & REFINE           │  Evaluate structure against Step 1 inputs;
└─────────────────────────────────────────┘  Iterate loop if gaps/risks remain
```

## Case Study: Online Bookstore Checkout Engine (**E**vidence & **A**nalogy)

| **ADD Pipeline Step** | **Real-World Application** |
| --- | --- |
| **1. Review Inputs** | **QA Driver:** Handle 500 concurrent users with $< 2\text{s}$ perceived response time. Must handle third-party payment gateway slowdowns/outages. |
| **2. Iteration Goal** | Design the core Checkout Subsystem and Payment Processing Pipeline. |
| **3. Establish Structures** | • **Saga Orchestrator Pattern:** Asynchronous messaging for distributed transactions.

• **Circuit Breaker Pattern:** Fallback logic when external payment APIs fail. |
| **4. Define Interfaces** | • **REST API:** `POST /api/v1/checkout`

• **Async Event:** `PaymentRequested` payload on message broker. |
| **5. Verify & Refine** | **Simulations:** Show perceived completion $< 2\text{s}$ via async processing. Circuit breaker trips correctly during simulated 3rd-party outage.

**Refinement:** Added status-polling endpoint and 10-second request timeouts. |

## Validating & Documenting the Blueprint (**P** & **R**)

Creating the design is only half the job; formal validation and record-keeping guarantee long-term stability:

```
DESIGN (ADD)                    EVALUATE (ATAM)                  DOCUMENT (ADR / C4)
┌──────────────────┐             ┌────────────────────┐             ┌─────────────────────┐
│ 5-step pipeline  │ ──────────► │ Architecture       │ ──────────► │ Architectural       │
│ builds structural│             │ Tradeoff Analysis  │             │ Decision Records    │
│ blueprint.       │             │ Method workshop.   │             │ & C4 Diagrams.      │
└──────────────────┘             └────────────────────┘             └─────────────────────┘
```

- **ATAM (Architecture Tradeoff Analysis Method):** A structured, scenario-based workshop where stakeholders and architects evaluate the design to expose hidden risks and trade-offs *before writing code*.
- **ADRs (Architecture Decision Records):** Short text documents capturing **what** was decided, **why** (context/drivers), and **what trade-offs** were accepted for future maintainers.
- **C4 Model / Standard Notation:** Hierarchical diagramming framework (Context, Containers, Components, Code) that replaces messy, ambiguous "boxes and arrows."

<aside>
💡

**Wrap-Up: ADD Framework (Q&A Review)**

- **Q1: What is Attribute-Driven Design (ADD), and how does it prevent arbitrary architectural decisions?**
    
    ADD is a structured, 5-step iterative methodology that bases every architectural decision directly on prioritized system drivers (QAs, FRs, constraints). Instead of choosing patterns based on developer preference or industry hype, ADD ensures patterns and tactics are selected explicitly to satisfy verified quality metrics.
    
- **Q2: What are the 5 core steps of the ADD framework?**
    1. **Review Inputs:** Analyze prioritized drivers and constraints.
    2. **Establish Iteration Goal:** Define the specific system boundary or subsystem to design.
    3. **Establish Structures:** Select architectural patterns, styles, and tactics.
    4. **Define Interfaces:** Specify contracts, API endpoints, and event schemas between components.
    5. **Verify & Refine:** Evaluate the structure against the inputs and iterate to fix gaps.
- Q3: How did the Online Bookstore case study handle third-party payment gateway latency and failures?
    
    By applying Step 3 of ADD, the team introduced two specific tactics:
    1. **Saga Orchestration with Asynchronous Messaging:** Bypassed synchronous blocking calls to achieve the $< 2\text{s}$ response target.
    2. **Circuit Breaker Pattern:** Prevented system crashes when downstream payment gateways timed out or went offline.
    
- Q4: What role do ATAM and ADRs play in validating and maintaining an architecture?
    - **ATAM (Architecture Tradeoff Analysis Method):** Evaluates the design in workshops with stakeholders to uncover risks, trade-offs, and failure points *before* writing code.
    - **ADRs (Architecture Decision Records):** Document the context, architectural drivers, rationale, and trade-offs behind every major decision, preventing "architectural amnesia" as teams evolve.
</aside>