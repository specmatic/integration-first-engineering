# Integration-First Engineering

## Execute your integrations before you implement them.

Define how your systems should work together. Give engineers and AI coding agents shared executable intent. Build independently. Verify across architecture, development and operations.

**[Explore Integration-First Engineering](https://integrationfirst.org/) · [Read the manifesto](https://integrationfirst.org/manifesto/) · [Try the interactive architecture simulation](https://integrationfirst.org/how-it-works/#architecture-demo)**

![Integration-First Engineering: execute your integrations before you implement them.](src/assets/social-preview-v2.png)

## Individually correct does not mean collectively compatible.

Your services pass their tests. Your system still breaks.

Engineers and AI coding agents can independently build sound components with incompatible assumptions. A field changes. An error means something different. A workflow fails between the boundaries.

Integration-First Engineering makes those interaction expectations executable before implementations exist, then continuously verifies that implementations remain aligned as the system evolves.

**Integration is a design property, not just a testing concern.**

## Don’t just draw your architecture. Run it.

Executable Architecture brings together two levels of shared intent:

- **Executable contracts:** how an individual consumer and provider should interact.
- **Executable integrations:** how multiple services participate in a business workflow.

Describe interfaces, capture the workflow and execute the intended interactions against intelligent mocks. Engineers and coding agents can then implement services independently against the same expectations. Progressively replace mocks with real implementations while continuing to verify compatibility.

Executing against mocks validates specified interactions and assumptions. Real integration, end-to-end, security, performance and production validation remain necessary.

[Explore Executable Architecture](https://integrationfirst.org/executable-architecture/)

## Build independently. Integrate confidently. Govern continuously.

**Build independently.** Give engineers, coding agents and mixed teams shared contracts and intelligent mocks so they can implement in parallel without waiting for running dependencies.

**Integrate confidently.** Verify changes against executable contracts and workflows. Detect integration drift close to its source and return failures to the engineer or agent responsible for the change.

**Govern continuously.** Make readiness and compatibility visible through verification evidence. Feed deployment and runtime observations back into contracts, workflows and architecture.

[Explore the principles](https://integrationfirst.org/principles/)

## AI accelerates implementation. Integration-First keeps it aligned.

Multiple coding agents can generate separate services concurrently. Passing local tests does not establish agreement on API structures, error semantics, business rules or workflow sequencing.

Give each agent both a service contract to implement and a system workflow to participate in. Shared executable expectations provide a common target; independent verification provides feedback on whether implementations conform.

[Integration-First & AI](https://integrationfirst.org/integration-first-and-ai/)

## The philosophy, in practice.

Explore eight anonymised customer experiences, including:

- **Let agents build independently. Keep every service aligned.** Specification-first implementation and independent contract verification at an AI-native insurer.
- **Define the flow. Before the disconnects cost you.** Shared expectations across an airline’s asynchronous data pipeline.
- **Modernise the backend. Keep the tills ringing.** Stable contracts supporting incremental retail POS modernisation.
- **Standardise the experience. Not the implementation.** A shared customer experience across independently implemented country backends.

[Explore all eight case studies](https://integrationfirst.org/in-practice/)

## Build on what already works.

Integration-First complements API-First, BDD, Contract-Driven Development, DDD, evolutionary architecture, formal methods, observability, property-based testing, Spec-Driven Development, TDD and chaos engineering. Each contributes a different kind of understanding or evidence.

The approach is standards-oriented, connecting interface descriptions, executable contracts and workflow verification with technologies such as OpenAPI, Arazzo, AsyncAPI, GraphQL, Protocol Buffers, gRPC and WSDL where appropriate.

[See how these practices connect](https://integrationfirst.org/why-integration-first/)

## Start thinking Integration-First.

Start with one business-critical cross-system workflow. Define the participating interfaces and shared expectations. Make them executable. Enable independent implementation, verify changes continuously and use the evidence to guide the next iteration.

You do not need to redesign your organisation or technology stack to begin.

**[Get started](https://integrationfirst.org/get-started/)**

---

An initiative by [Specmatic](https://specmatic.io/).

This repository contains the educational website and its browser-only architecture simulation. For local setup, content editing, testing and deployment, see the [contributor guide](CONTRIBUTING.md).
