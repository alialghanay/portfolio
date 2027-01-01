# Lect#9 Architecture Evaluation Methods

# Why Evaluate Architecture?

Software architecture encodes the decisions that are hardest — and most expensive — to change once construction begins. Evaluating it early catches problems while they are still cheap to fix.

- Cost of Change: fixing an architectural flaw after coding starts is typically an order of magnitude more expensive than catching it during design (see next slide).
- Quality Assurance: architecture is the blueprint for non-functional requirements — the quality attributes a system must exhibit, not just the features it must have.
- Stakeholder Alignment: a structured evaluation forces a conversation that confirms the architect's technical vision actually matches the business's real needs.

## The Cost of Change

![Screenshot 2026-07-21 at 11.46.46 AM.png](Lect#9%20Architecture%20Evaluation%20Methods/Screenshot_2026-07-21_at_11.46.46_AM.png)

**Why this matters**

- A flaw missed at the architecture stage ripples through every component later built on top of it.
- This is the economic argument for evaluating architecture before large-scale construction
begins.
- Figures are illustrative, adapted from Barry Boehm's classic cost-of-change curve; exact
multipliers vary by project, but the trend holds across decades of data.

### Quality Attributes (The "Ilities")

Architecture is not about what the system does — it's about how well the system does it.

- Availability / Reliability
- Modifiability / Maintainability
- Performance / Latency
- Security
- Scalability
- Usability

# Scenario-Based Evaluation

Turning fuzzy quality goals into concrete, testable statements about how the system should behave.

## What Is a Scenario-Based Evaluation?

A method of evaluating architecture by describing how the system should respond to specific stimuli — rather than judging it in the abstract.

- **Philosophy**: we cannot test "scalability" in the abstract; we test "how the system handles 10,000 users logging in simultaneously."
- **Function**: scenarios turn abstract, negotiable requirements into concrete, measurable tests that any stakeholder can evaluate.

### The Three Types of Scenarios

1. Use Case Scenarios:  Typical, everyday user interactions with the system as it exists today. (e.g. A user places an order.).
2. Growth Scenarios: Anticipated future changes the architecture should be able to absorb. (e.g. Adding a new payment gateway.).
3. Exploratory Scenarios: Extreme, edge-of-the-envelope stress tests of the architecture's limits. (e.g. The main database server crashes.)

### Anatomy of a Scenario

To be effective and testable, a well-formed scenario must specify all six parts below.

| Component | Description |
| --- | --- |
| Source | Who or what triggers the event? |
| Stimulus | The condition or event that arrives at the system. |
| Artifact | The part of the system that is affected. |
| Environment | The state of the system when the stimulus occurs (e.g., normal, overloaded). |
| Response | The action the system takes in reply. |
| Response Measure  | The metric that defines success (e.g., “within 2 seconds”). |

### Example: A Concrete Scenario

The same six-part template, filled in for a checkout flow under heavy load:

| Component | This Scenario |
| --- | --- |
| Source | 500 concurrent shoppers |
| Stimulus | Attempt to check out at the same moment |
| Artifact | Database and payment module |
| Environment | High network traffic / congestion |
| Response | System processes all requests without dropping connections |
| Response Measure  | 99.9% success rate; latency under 3 seconds |

## Pros & Cons of Scenario-Based Evaluation

✅ **Pros**

- Makes abstract quality goals concrete and unambiguous.
- Engages both technical and business stakeholders in the same conversation.
- Easily quantifiable — each scenario becomes a pass/fail test.

❌ Cons

- Scenario selection can be subjective — different teams pick different scenarios.
- Risk of missing genuinely unforeseen issues if the scenario list is incomplete.

# The ATAM

The Architecture Tradeoff Analysis Method — the industry-standard, deep-dive technique for surfacing trade-offs and risks.

## The Architecture Tradeoff Analysis Method

- **Origin**: developed by the Software Engineering Institute (SEI) at Carnegie Mellon University, first published by Kazman, Klein & Clements in 2000.
- **Core** **Goal**: determine whether a proposed architecture satisfies its quality-attribute requirements before the system is built.
- **focus**: unlike a simple review, ATAM explicitly and systematically searches for trade-offs  places where satisfying one quality attribute works against another.

### Core Principles of ATAM

- Quality Attribute Focus
- Stakeholder Involvement
- Trade-off Identification

## The ATAM Process: Four Phases

A full ATAM engagement is typically run across four phases, spanning several weeks from kickoff to final report.

1. **Pre-Phase:** Preparation and scoping, logistics, stakeholder identification, planning.
2. **Phase 1:** Evaluation of the architecture, presentations, drivers, initial scenarios.
3. **Phase 2:** In-depth follow-up, wider stakeholder input, more scenarios, deeper analysis.
4. **Phase 3:** Reporting: sensitivity points, trade-offs, and risks presented to the team.

### The Nine-Step Process (Steps 1–4)

1. Present the ATAM
The evaluation leader explains the method itself, and sets expectations with the assembled stakeholders.
2. Present the Business Drivers
What is the goal of the system, and what quality attributes matter most to the business?
3. Present the Architecture
The lead architect walks the evaluation team through how the system is designed.
4. Identify Architectural Approaches
Catalog the styles and patterns the architecture already relies on (not yet analyzed).
5. Generate the Quality Attribute Utility Tree
Elicit and prioritize quality attributes, then turn the top ones into concrete scenarios.
6. Analyze the Architectural Approaches
Check the highest-priority scenarios against the architecture; capture sensitivity and trade-off points.
7. Brainstorm & Prioritize Scenarios
The full stakeholder group generates more scenarios and votes to prioritize them.
8. Analyze the Architectural Approaches (cont.)
Repeat the analysis against the newly brainstormed scenarios, deepening the evaluation.
9. Present the Results
Summarize findings: sensitivity points, trade-off points, risks, and non-risks, for the whole team.

### The Utility Tree

A tool used in Step 4 to prioritize scenarios: Utility branches into quality attributes, which branch into concrete, prioritized scenarios.

![image.png](Lect#9%20Architecture%20Evaluation%20Methods/image.png)

## Roles in an ATAM Evaluation

- Evaluation Team:
Independent facilitators — typically external experts — who run the process and stay neutral on the outcome.
- Project Manager / Architect
Presents the design and the business logic behind it; the primary source of architectural information.
- Stakeholders
Users, testers, developers, maintainers, and business owners — anyone with a stake in the system's success.

### ATAM Outputs: The "Big Three”

- Sensitivity Points
Properties of one or more components that are critical to achieving a specific quality attribute.
- Trade-off Points
Properties that affect multiple quality attributes at once, usually pulling in opposite directions.
- Risks & Non-risks
Identified design decisions that could jeopardize a quality goal — and decisions confirmed safe.

#### Sensitivity Points

A property of one or more architectural components that is critical to achieving a specific quality attribute.

example:

“The response time of the system is sensitive to the choice of database indexing strategy.”

#### Trade-off Points

A property that affects multiple quality attributes at once, usually in opposing directions.

THE CLASSIC CONFLICT

Using heavy encryption improves **Security** ↔ but decreases **Performance**.

# Other Evaluation Methods

ATAM is powerful but heavyweight. SAAM, ARID, and CBAM fill the gaps it leaves — earlier, lighter, or more quantitative.

## SAAM — Software Architecture Analysis Method

- Core idea: compare one or more candidate architectures using scenarios classified as direct (already supported) or indirect (requires modification).
- Best for: early-stage comparison between competing architectures, often with a single dominant quality attribute in mind (frequently modifiability).

THE FIVE STEPS

1. Describe the candidate architecture(s)
2. Develop scenarios with stakeholders
3. Classify & evaluate scenarios (direct vs. indirect; cost of indirect)
4. Reveal scenario interaction (same component touched by many scenarios ⇒ weak
separation of concerns)
5. Weight scenarios and rate the architecture(s) overall

## ARID — Active Reviews for Intermediate Designs

- Core idea: review a partial or intermediate design — an API, a subsystem, a single interface — before the full architecture exists, using the people who will actually build against it.
- Best for: fast, lightweight feedback on a specific design piece mid-project, well before complete documentation exists.

**TWO PHASES, NINE STEPS (ABBREVIATED):**

- Phase 1 — Preparation
    - Identify reviewers (the design's real users)
    - Prepare the design presentation
    - Prepare seed scenarios
- Phase 2 — The Review Meeting
    - Present the ARID method & the design
    - Reviewers generate & work through their own scenarios using the design
    - Facilitator & scribe capture issues

## CBAM — Cost Benefit Analysis Method

- Core idea: the ATAM tells you where the trade-offs are; CBAM tells you which ones are worth paying for. Each candidate architectural strategy is scored by benefit (utility gained across quality attributes) against cost and schedule.
- Best for: prioritizing a limited budget across several candidate architectural improvements - deciding what to build first.

**THE KEY FORMULA**
Return on Investment = $Benefit (utility\space gained) ÷ Cost (implementation + schedule)$
Builds directly on the scenarios and architectural approaches an ATAM has already produced.

## Choosing a Method

| Method | Best For  | Scope  | Formality  | Key Output |
| --- | --- | --- | --- | --- |
| ATAM | Full trade-off analysis  | Whole architecture  | High | Sensitivity / trade-off / risk lists |
| SAAM  | Comparing alternatives  | Whole architecture  | Moderate | Per-scenario scoring |
| ARID  | Reviewing a design piece  | Partial / intermediate design  | Light  | List of usability issues |
| CBAM | Prioritizing investment  | Selected architectural strategies  | High (quantitative)  | ROI ranking |

# Architecture Reviews

What Is an Architecture Review?

A systematic examination of the architecture to find defects, or to confirm that it meets its
requirements.

THE CRUCIAL DIFFERENCE

Testing: Checks whether the code works.

Review: Checks whether the plan is sound.

## Types of Architecture Reviews

1. Formal Inspection (Fagan Inspection), Highly structured, with specific roles and formal entry/exit criteria for each stage.

2. Peer Review, Less formal — colleagues reviewing colleagues' designs, typically without rigid process.

3. Checklist-Based Review, Using a predefined set of “good practices” to systematically verify the design.

### Checklist-Based Reviews

Reviewers work through a standard checklist, typically organized around four questions:

- Completeness, Does the design cover all stated requirements?
- Consistency, Do the diagrams and descriptions contradict each other?
- Complexity, Is the design unnecessarily complicated?
- Standardization, Does it follow the organization's established design patterns?

## ATAM vs. Traditional Reviews

| Feature  | ATAM | Traditional Review |
| --- | --- | --- |
| Complexity | High (formal, multi-day)  | Low to moderate |
| Stakeholders | Wide (business + technical)  | Mostly technical |
| Primary Goal  | Trade-off discovery  | Error / defect detection |

# Risks & Trade-offs

Architecture is a series of trade-offs. The goal is not to eliminate them — it's to make them informed decisions.

## Understanding Risks

A design decision that might lead to a failure in achieving a quality attribute.

RISK vs. ISSUE

Risk: A potential problem — has not happened yet. 

Issue: A realized problem — has already happened.

EXAMPLE

“Using a single central database is a risk for availability — it's a single point of failure.”

## The Concept of Trade-offs (Deep Dive)

In software architecture, you can rarely have everything. There is an inherent tension built into every design:

Security ↔ Usability

Authentication adds friction for the user.

Performance ↔ Modifiability

Optimized code is often harder to change safely.

Cost ↔ Reliability

Redundancy — extra servers, replicas — costs more money.

### Mapping the Relationship

1. Identify Sensitivity Points
Find the properties critical to each quality attribute.
2. Recognize the Trade-offs
See where those sensitivity points pull against each other.
3. Perform Risk Assessment
Judge what could go wrong if a trade-off is resolved badly.

The goal is not to eliminate trade-offs, but to make informed decisions.

Case Study: A Real-World Trade-off

- THE REQUIREMENT
    - High security (AES-256 encryption)
    - High performance (sub-10ms response)
- THE CONFLICT
    - Encryption consumes CPU cycles, which increases latency
- THE DECISION
    - Use hardware-accelerated encryption
- THE TRADE-OFF
    - Higher infrastructure cost, to satisfy both requirements at once

WRAP-UP
Summary of Key Points
● Evaluate early: architecture evaluation confirms quality attributes are met before the cost of change becomes prohibitive.
● Scenarios are the language: every method in this lecture — ATAM, SAAM, ARID, CBAM — uses scenarios to make quality goals
concrete.
● The ATAM is the deep-dive standard: structured, stakeholder-driven, and explicitly focused on trade-offs — but it isn't the only
tool.
● Match the method to the moment: SAAM to compare alternatives, ARID to review a design piece, CBAM to prioritize investment.
● Architecture is a series of trade-offs: identifying sensitivity points is the key skill for managing them consciously, not accidentally.