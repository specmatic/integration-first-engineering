export const practices = [
  {
    "name": "API-First",
    "contribution": "Interfaces agreed before their implementations are built.",
    "connection": "Start from shared interfaces, then make expectations at those interfaces executable and connect them through business workflows."
  },
  {
    "name": "Behaviour-Driven Development",
    "contribution": "Shared understanding of behaviour through business scenarios and concrete examples.",
    "connection": "A scenario such as “declined payment leaves the order unconfirmed” defines expected cross-service behaviour. Executable workflows can verify the specified interactions behind that scenario; they do not replace the collaborative discovery that BDD provides."
  },
  {
    "name": "Chaos engineering",
    "contribution": "Evidence about resilience through controlled disruption.",
    "connection": "Explore failures and recovery beyond happy-path compatibility. Use findings to refine failure expectations, workflows and operational decisions; contract checks alone do not establish resilience."
  },
  {
    "name": "Contract-Driven Development",
    "contribution": "Executable consumer–provider expectations and compatibility checks.",
    "connection": "Verify each independently implemented service against agreed interface expectations in isolation, then combine those checks with workflow verification across the services that collaborate."
  },
  {
    "name": "Domain-Driven Design",
    "contribution": "Shared domain language, bounded contexts and relationships.",
    "connection": "Domain boundaries give interactions clear meaning. Capture the agreed expectations across those boundaries in executable contracts and workflows."
  },
  {
    "name": "Evolutionary architecture",
    "contribution": "Fitness functions that check architectural characteristics as systems change.",
    "connection": "Contract and workflow checks act as automated fitness functions for compatibility, flagging breaking boundary changes as services evolve."
  },
  {
    "name": "Formal methods · TLA+",
    "contribution": "Reasoning about modelled behaviour, including concurrency, safety and liveness.",
    "connection": "Model retries, failures and concurrent interactions to examine required properties. Contract and workflow verification provide additional evidence about implementations; verifying a model does not automatically establish that code matches it."
  },
  {
    "name": "Observability",
    "contribution": "Runtime evidence that helps explain deployed system behaviour.",
    "connection": "Investigate actual interactions and feed operational learning back into contracts, workflows and architecture. Observation complements explicit verification; it does not automatically establish conformance."
  },
  {
    "name": "Property-based testing",
    "contribution": "General rules explored across generated inputs and cases.",
    "connection": "Explore interaction invariants across generated cases—for example, an order must not be confirmed without authorised payment. Stateful testing can explore sequences of actions. Generated tests provide evidence, not proof for every possible case."
  },
  {
    "name": "Spec-Driven Development",
    "contribution": "Explicit specifications that guide implementation and verification.",
    "connection": "Specifications guide implementation and verification; executable cross-service workflows make shared integration expectations explicit."
  },
  {
    "name": "Test-Driven Development",
    "contribution": "Tests that guide small implementation and refactoring steps.",
    "connection": "Use TDD for internal service design and unit tests while shared contracts and workflows check compatibility at the boundaries."
  }
];
