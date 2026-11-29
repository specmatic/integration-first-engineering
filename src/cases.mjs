// Reported customer experience comes from Specmatic_Detailed_Eight_Case_Studies.docx.
// Broader implications are editorial interpretation, separate from reported outcomes.
export const cases = [
  {
    id: 'ai-coding-agents', type: 'Fin-Tech company', focus: 'Agentic engineering',
    homepage: {outcome: 'Coding agents build services in parallel against shared contracts, with automated checks catching drift early. Engagement ongoing.', cta: 'AI agents: Scale with alignment →'},
    title: 'Let agents build autonomously. Keep every service aligned.',
    summary: 'Give coding agents shared executable intent and independently verify the services they generate.',
    challenge: 'A Fin-Tech company needs many interconnected services to automate financial workflows. Parallel code generation accelerates implementation, but separate tasks can carry incompatible assumptions. Without shared behavioural expectations, faster generation can move the integration bottleneck downstream.',
    approach: ['Define API contracts and behavioural examples before implementation.', 'Give coding agents those contracts as explicit implementation requirements.', 'Allow multiple agents to generate separate services concurrently against shared interface expectations.', 'Run deterministic Specmatic contract verification against agent-generated services.', 'Focus human effort on API behaviours, examples and architecture, alongside review of implementation evidence.'],
    outcome: 'An ongoing engagement demonstrates specification-first, parallel agent implementation with independent contract verification. Early observations indicate shorter development time and strong conformance to specified contracts; final productivity and programme-wide outcomes are not yet established.',
    benefits: 'Prompts alone are a fragile way to coordinate multiple services. Shared contracts give agents an unambiguous target and give engineers a repeatable check on what the agents produce.',
    note: 'Ongoing engagement. No fully autonomous generate-test-repair loop or final productivity multiplier is established. Contract conformance does not establish exhaustive business correctness, security or performance.'
  },
  {
    id: 'asynchronous-pipeline', type: 'Transport organisation', focus: 'Asynchronous integration',
    homepage: {outcome: 'A stalled AWS Lambda pipeline was working end-to-end in roughly two weeks using AsyncAPI and LocalStack.', cta: 'Data pipeline: Unblock the flow →'},
    title: 'Define the flow. Before the disconnects cost you.',
    summary: 'Make end-to-end message schemas and flows explicit before distributed pipeline stages drift apart.',
    challenge: 'Multiple teams and implementation partners were building AWS Lambda functions for a data pipeline without a shared, runnable definition of inputs, outputs, and message transformations. They could not get a single payload all the way through the pipeline, and debugging by redeploying to AWS after every tweak was slow and expensive.',
    approach: ['Write AsyncAPI specs for each pipeline stage, covering inbound messages, reply topics, and payload schemas.', 'Connect the specs to map out the end-to-end message flow across teams.', 'Use LocalStack to run and test individual Lambda functions locally against those specs.', 'Reuse the same AsyncAPI contracts for integration checks both locally and in AWS.'],
    outcome: 'The end-to-end pipeline was working in roughly two weeks, according to the engagement report, while local verification reduced dependence on repeated cloud deployments.',
    benefits: 'Define the message flow before splitting up the work. When every team can run its stage locally against the same contract, working parts actually add up to a working pipeline.',
    note: 'Two-week turnaround is engagement-reported; this pipeline used AsyncAPI and LocalStack.'
  },
  {
    id: 'retail-modernisation', type: 'Leading retail enterprise', focus: 'Legacy modernisation',
    homepage: {outcome: 'The backend replacement finished in half the originally estimated time while retaining the existing POS frontend.', cta: 'Retail: Modernise without disruption →'},
    title: 'Modernise the backend. Keep the tills ringing.',
    summary: 'Swap out legacy services behind stable API contracts without touching the in-store point-of-sale frontend.',
    challenge: 'A retailer needed to replace a business-critical legacy POS backend without rewriting the frontend at the same time or risking store downtime. A big-bang rewrite would have tied too many teams together and concentrated cutover risk.',
    approach: ['Capture what the existing POS frontend expects in stable API contracts.', 'Spin up contract-backed mocks so backend teams can build replacement microservices in parallel.', 'Verify each replacement service continuously against those contracts before connecting it.', 'Reuse the same contracts later when modernising the frontend.'],
    outcome: 'The modernisation programme finished in half the originally estimated time, with contract-backed mocks enabling parallel backend delivery.',
    benefits: 'The contracts outlived the migration itself: the store-facing experience stayed untouched while the backend changed underneath. Stable interfaces separated backend replacement from later frontend modernisation.',
    note: 'Time savings are programme-reported against the original estimate.'
  },
  {
    id: 'global-insurance', type: 'Fin-Tech enterprise', focus: 'Global delivery and governance',
    title: 'Standardise the experience. Not the implementation.',
    summary: 'Give local teams implementation and regulatory freedom while keeping a single customer-facing interface.',
    challenge: 'A global Fin-Tech frontend relied on separately built country backends, each tied to local legacy systems and regulations. Programme leads needed a clear picture of which country API operations met the shared interface expectations.',
    approach: ['Define a common GraphQL interface and domain API specs for country teams to implement.', 'Let frontend teams build against contract-backed virtual services while country backends progressed on their own schedules.', 'Verify each country backend against the shared interface using Specmatic contract tests.', 'Roll up operation-level test coverage by country and team in Specmatic Insights.'],
    outcome: 'Programme leads got live visibility into which operations passed and which were lagging, letting them spot gaps early instead of discovering them during release integration.',
    benefits: 'Global consistency need not require identical local implementations. A shared contract plus visible verification evidence provide a practical foundation for local team autonomy without leaving central leads in the dark.',
    note: 'Contract coverage tracks verified API operations; it does not cover local regulatory sign-off or production readiness.'
  },
  {
    id: 'parallel-mobile-testing', type: 'Financial services organisation', focus: 'Parallel testing and security',
    title: 'Test in parallel. Keep security intact.',
    summary: 'Package API specs and sample payloads into a portable mock container so mobile automation can run anywhere.',
    challenge: 'Mobile test automation needed to run outside the organisation’s corporate network, where exposing live backend APIs wasn’t allowed without lengthy security sign-off. Even internally, flaky dependencies and shifting test data kept breaking the suite.',
    approach: ['Reuse existing OpenAPI contract specs along with sanitised example payloads.', 'Bundle the specs, examples, and Specmatic into a portable Docker image with zero production code.', 'Run contract-backed virtual services with deterministic responses in place of the live backend.', 'Point mobile automation at the containerised mocks instead of waiting on backend availability.'],
    outcome: 'The organisation’s full mobile automation suite went green for the first time, running outside the secure network without exposing any internal backend APIs.',
    benefits: 'Because the mocks are generated from the same contracts that verify the real backend, mobile tests get stable data, while backend contract checks provide evidence that specified behaviour remains aligned.',
    note: 'Sample payloads still require sanitisation before leaving a secure network.'
  },
  {
    id: 'delivery-governance', type: 'Leading telecommunications provider', focus: 'Delivery governance',
    title: 'Govern delivery. Make expectations executable.',
    summary: 'Give implementation partners a clear target and make acceptance depend on verification evidence.',
    challenge: 'Outsourced vendors kept returning services with missing edge cases, inconsistent error handling, and misunderstood requirements—leading to long rework cycles and late integration surprises.',
    approach: ['Define API specs and behavioural examples before commissioning implementation.', 'Share the executable contract with implementation partners as the acceptance target.', 'Let vendors test happy paths, error cases, and resilience expectations locally as they develop.', 'Require passing contract verification reports as part of handover.'],
    outcome: 'The telco reported a 60% reduction in delivery cycle time, using shared runnable acceptance checks to make delivery expectations explicit.',
    benefits: 'Acceptance criteria and governance belong at the start of a vendor engagement, not in a post-delivery bug triage. Executable contracts turn requirements into something a partner can run on day one.',
    note: 'The 60% cycle-time reduction is customer-reported; contracts only check the behaviours explicitly written into the spec.'
  },
  {
    id: 'ephemeral-environments', type: 'Financial services organisation', focus: 'Testing infrastructure',
    title: 'Shrink the test environment. Expand integration confidence.',
    summary: 'Run real immediate neighbours and contract-backed mocks for distant service dependencies instead of deploying the entire service graph.',
    challenge: 'Five massive shared integration environments ate up infrastructure budget and required constant release coordination. The organisation wanted faster, cheaper feedback without sacrificing real integration checks.',
    approach: ['Shift contract, component, and lightweight performance checks into local dev and CI.', 'Spin up ephemeral environments containing only the service under test and its immediate neighbours.', 'Virtualise everything further downstream with Specmatic mocks.', 'Provision each lightweight environment in roughly a minute, run the suite, and tear it down.', 'Retain shared environments for broader verification after earlier checks have stabilised individual services.'],
    outcome: 'The organisation retired three of its five shared integration environments, reduced central test-support overhead, and caught integration bugs much earlier.',
    benefits: 'Right-size the test environment to what you’re actually testing. Combining real immediate integrations with contract-backed distant dependencies creates a practical path to smaller, on-demand verification environments.',
    note: 'Shared environments were reduced from five to two; broader end-to-end checks still run in the remaining two.'
  },
  {
    id: 'industry-standards', type: 'Industry standards organisation', focus: 'Ecosystem conformance',
    title: 'Publish the standard. Make interoperability executable.',
    summary: 'Generate reference mocks and conformance test suites directly from standardised API specs.',
    challenge: 'Publishing a written API standard isn’t enough for an industry ecosystem—members also need documentation, a reference server to test against, and a conformance suite. Producing all of those artefacts used to take six to nine months per API.',
    approach: ['Co-design standardised API specs with built-in validation during authoring.', 'Publish contract-backed virtual services as interactive reference servers before any member builds an implementation.', 'Ship executable conformance toolkits generated from the same specs.', 'Keep docs, reference mocks, and conformance tests synced to one source of truth.'],
    outcome: 'Turnaround for a new API standard and its supporting reference and conformance artefacts dropped from 6–9 months to under 6 weeks.',
    benefits: 'When the spec itself drives both the reference server and the conformance suite, ecosystem members can test against the standard immediately, giving members a consistent, executable reference for specified behaviour.',
    note: 'Reported within an industry standards programme; passing conformance tests covers the specified scenarios, not full production certification.'
  }
];
