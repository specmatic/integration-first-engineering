# Integration-First Engineering

## Execute your integrations before you implement them.

Define how your systems should work together. Give engineers and AI coding agents shared executable intent. Build autonomously. Verify across architecture, development and operations.

**[Explore Integration-First Engineering](https://integrationfirst.org/) · [Read the manifesto](https://integrationfirst.org/manifesto/) · [Try the interactive architecture simulation](https://integrationfirst.org/executable-architecture/#architecture-demo)**

![Integration-First Engineering: execute your integrations before you implement them.](src/assets/social-preview-v2.png)

## Individually correct does not mean collectively compatible.

Your services pass their tests. Your system still breaks.

Teams can independently build sound components with incompatible assumptions. A field changes. An error means something different. A workflow fails between the boundaries.

Integration-First Engineering makes those interaction expectations executable before implementations exist, then continuously verifies that implementations remain aligned as the system evolves.

**Integration is a design property, not just a testing concern.**

## Don’t just draw your architecture. Run it.

Executable Architecture brings together two levels of shared intent:

- **Executable contracts:** how an individual consumer and provider should interact.
- **Executable workflows:** runnable business scenarios describing how services interact, how data moves between them and what business outcome is expected.

Describe interfaces, capture the workflow and execute the intended interactions against intelligent mocks. Teams can then implement services autonomously against the same expectations. Progressively replace mocks with real implementations while continuing to verify compatibility.

Executing against mocks validates specified interactions and assumptions. Real integration, end-to-end, security, performance and production validation remain necessary.

[Explore Executable Architecture](https://integrationfirst.org/executable-architecture/)

## Execute intent. Build autonomously. Govern continuously.

**Execute intent.** Agree explicit interface contracts, cross-service workflows and relevant failure expectations. Execute them against intelligent mocks before implementation begins.

**Build autonomously.** Use shared contracts and intelligent mocks to implement in parallel without waiting for running dependencies. Verify changes against contracts and workflows, and return integration drift to its source.

**Govern continuously.** Make readiness and compatibility visible through verification evidence. Feed deployment and runtime observations back into contracts, workflows and architecture.

[Explore the principles](https://integrationfirst.org/principles/)

## AI accelerates implementation. Integration-First keeps it aligned.

Multiple coding agents can generate separate services concurrently. Passing local tests does not establish agreement on API structures, error semantics, business rules or workflow sequencing.

Give each agent both a service contract to implement and a system workflow to participate in. Shared executable contracts and workflows provide a common target; independent verification provides feedback on whether implementations conform.

[Integration-First & AI](https://integrationfirst.org/integration-first-and-ai/)

## The philosophy, in practice.

Explore eight anonymised customer experiences, including:

- **Let agents build autonomously. Keep every service aligned.** Specification-first implementation and independent contract verification at a Fin-Tech company.
- **Define the flow. Before the disconnects cost you.** Shared expectations across a transport organisation’s asynchronous data pipeline.
- **Modernise the backend. Keep the tills ringing.** Stable contracts supporting incremental retail POS modernisation.
- **Standardise the experience. Not the implementation.** A shared customer experience across independently implemented country backends.

[Explore all eight case studies](https://integrationfirst.org/in-practice/)

## Build on what already works.

Integration-First complements API-First, BDD, Contract-Driven Development, DDD, evolutionary architecture, formal methods, observability, property-based testing, Spec-Driven Development, TDD and chaos engineering. Each contributes a different kind of understanding or evidence.

The approach is standards-oriented, connecting interface descriptions, executable contracts and workflow verification with technologies such as OpenAPI, Arazzo, AsyncAPI, GraphQL, Protocol Buffers, gRPC and WSDL where appropriate.

[See how these practices connect](https://integrationfirst.org/why-integration-first/)

## Start thinking Integration-First.

Start with one business-critical cross-system workflow. Define the participating interfaces and shared expectations. Make them executable. Enable autonomous implementation, verify changes continuously and use the evidence to guide the next iteration.

You do not need to redesign your organisation or technology stack to begin.

**[Get started](https://integrationfirst.org/get-started/)**

---

An initiative by [Specmatic](https://specmatic.io/).

This repository contains the educational website and its browser-only architecture simulation. For local setup, content editing, testing and deployment, see the [contributor guide](CONTRIBUTING.md).
