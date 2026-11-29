// Reported customer experience comes from Specmatic_Detailed_Eight_Case_Studies.docx.
// Broader implications are editorial interpretation, separate from reported outcomes.
export const cases = [
  {
    id: 'ai-coding-agents', type: 'AI-native insurance technology company', focus: 'Agentic engineering',
    title: 'Let agents build independently. Keep every service aligned.',
    summary: 'Give coding agents shared executable intent and independently verify the services they generate.',
    challenge: 'An AI-native insurer needs many interconnected services to automate insurance workflows. Parallel code generation accelerates implementation, but separate tasks can carry incompatible assumptions. Without shared behavioural expectations, faster generation can move the integration bottleneck downstream.',
    approach: ['Define API contracts and behavioural examples before implementation.', 'Give coding agents those contracts as explicit implementation requirements.', 'Allow multiple agents to generate separate services concurrently against shared interface expectations.', 'Run deterministic Specmatic contract verification against agent-generated services.', 'Focus human effort on API behaviours, examples and architecture, alongside review of implementation evidence.'],
    outcome: 'An ongoing engagement demonstrates specification-first, parallel agent implementation with independent contract verification. Early observations indicate shorter development time and strong conformance to specified contracts; final productivity and programme-wide outcomes are not yet established.',
    benefits: 'The broader opportunity is to scale implementation without making prompts the only source of alignment. Shared contracts give agents a common target and engineers a repeatable way to assess their output.',
    note: 'Ongoing engagement. No fully autonomous generate-test-repair loop or final productivity multiplier is established. Contract conformance does not establish exhaustive business correctness, security or performance.'
  },
  {
    id: 'asynchronous-pipeline', type: 'Major international airline', focus: 'Asynchronous integration',
    title: 'Define the flow. Before the disconnects cost you.',
    summary: 'Make the end-to-end message flow explicit before independently built pipeline stages drift apart.',
    challenge: 'Multiple teams and implementation partners built AWS Lambda functions for a distributed data pipeline without a shared executable definition of inputs, outputs and transformation expectations. The organisation struggled to pass even one payload reliably through the complete pipeline. Repeated AWS deployment made diagnosis slow and costly: working parts did not add up to a working flow.',
    approach: ['Define AsyncAPI specifications for pipeline stages, including inbound messages, reply topics, schemas and expected interactions.', 'Connect the specifications to expose the end-to-end message flow and clarify expectations across teams.', 'Use LocalStack to execute and verify individual Lambda functions locally.', 'Reuse the AsyncAPI contracts for integration verification locally and in AWS.'],
    outcome: 'The full pipeline was reported to be functioning within approximately two weeks of the engagement. Local verification reduced dependence on repeated full-cloud deployments for development feedback.',
    benefits: 'The lesson is architectural as well as technical: define the complete flow before distributing the implementation. Executable expectations let engineers and implementation partners reason about each stage in the context of the whole.',
    note: 'The approximate two-week interval is engagement-reported; its exact measurement boundary requires confirmation. This case uses AsyncAPI and LocalStack, not an established Arazzo implementation.'
  },
  {
    id: 'retail-modernisation', type: 'Leading retail enterprise', focus: 'Legacy modernisation',
    title: 'Modernise the backend. Keep the tills ringing.',
    summary: 'Replace legacy implementations behind stable contracts while preserving the existing point-of-sale experience.',
    challenge: 'A retailer needed to replace a business-critical legacy POS backend without forcing simultaneous frontend replacement or disrupting store operations. A large coordinated rewrite would concentrate risk and make progress depend on many teams moving together.',
    approach: ['Capture the behaviour expected by the existing POS frontend in stable API contracts.', 'Use contract-backed mocks to let backend teams implement replacement microservices in parallel.', 'Continuously verify replacement services against the agreed contracts before integration.', 'Reuse the same contracts during later frontend modernisation.'],
    outcome: 'The modernisation programme was reportedly completed in half the originally estimated time. Contract-driven parallel delivery helped reduce dependency bottlenecks while supporting business continuity.',
    benefits: 'The contracts became durable architectural assets: the business-facing experience could remain stable while the technology behind it changed. That separates modernisation decisions from a single enterprise-wide cutover.',
    note: 'The schedule outcome is programme-reported against an original estimate. It is not a measured reduction in effort, and the evidence does not attribute all time savings exclusively to Specmatic.'
  },
  {
    id: 'global-insurance', type: 'Global insurance provider', focus: 'Global delivery and governance',
    title: 'Standardise the experience. Not the implementation.',
    summary: 'Keep a common customer experience while country teams retain implementation and regulatory flexibility.',
    challenge: 'A common global insurance frontend depended on separately developed country backends, each serving local systems and regulatory obligations. Coordinated releases were exposed to uneven implementation readiness and limited visibility into which capabilities had actually been verified.',
    approach: ['Establish a common GraphQL-facing interface and domain-specific API specifications for country implementations.', 'Let frontend teams use contract-backed virtual services while local backend teams implement independently.', 'Verify each backend against its agreed interface using Specmatic contract tests.', 'Aggregate operation-level provider coverage by country and team in Specmatic Insights.'],
    outcome: 'The programme gained evidence-based visibility into verified operations and coverage gaps. Teams could proceed in parallel, while programme leaders could identify lagging capabilities earlier and intervene before coordinated releases.',
    benefits: 'Global consistency need not require identical local implementations. A shared interface and visible verification evidence provide a practical foundation for local autonomy with central coordination.',
    note: 'No quantified launch acceleration is established. Contract coverage is evidence about verified interface behaviour, not complete business readiness, regulatory compliance or production launch approval.'
  },
  {
    id: 'parallel-mobile-testing', type: 'Major bank', focus: 'Parallel testing and security',
    title: 'Test in parallel. Keep security intact.',
    summary: 'Decouple mobile automation from backend availability without exposing protected backend APIs.',
    challenge: 'Mobile automation needed to run outside a secure corporate network, while backend APIs could not be exposed publicly without security approval. Live dependencies and unstable test data also made automation unreliable. Testing needed to progress independently while the backend remained protected.',
    approach: ['Reuse API specifications already used for contract testing, together with representative example payloads.', 'Package specifications, examples and Specmatic into a portable Docker image without production application code.', 'Run contract-backed virtual services with stable responses in place of live backend dependencies.', 'Execute mobile automation against those services independently of backend availability and test-data fluctuations.'],
    outcome: 'The team reported that its complete automation suite went green for the first time. Mobile testing could run outside the secure network without exposing the underlying backend APIs.',
    benefits: 'Contract-backed virtualisation supports parallel progress: test execution need not wait for live backend access. Reusing the specifications that verify real implementations also gives the virtual services an explicit behavioural foundation.',
    note: 'Specifications and sample payloads require appropriate review or sanitisation for external use. This account does not establish blanket security approval or complete production behaviour coverage.'
  },
  {
    id: 'delivery-governance', type: 'Leading telecommunications provider', focus: 'Delivery governance',
    title: 'Govern delivery. Make expectations executable.',
    summary: 'Give implementation partners a clear target and make acceptance depend on verification evidence.',
    challenge: 'Outsourced implementation suffered from incomplete requirements, unexamined edge cases and ambiguous resilience expectations. Vendors returned services with gaps, leading to disputes, rework and late integration testing. Delivery governance needed clearer expectations on both sides of the engagement.',
    approach: ['Define API specifications and behavioural expectations before commissioning implementation.', 'Share the agreed specification as an executable acceptance contract with implementation partners.', 'Let vendors verify happy paths, errors and applicable resilience expectations during development.', 'Require verification reports showing conformance to the agreed criteria.', 'Use repeatable evidence to inform acceptance and integration decisions.'],
    outcome: 'The customer reported a 60% reduction in delivery cycle time. Clearer internal requirements and executable acceptance expectations gave vendors a concrete target and made delivery discussions evidence-based.',
    benefits: 'Governance starts when expectations are agreed, not when a delivery is submitted. Executable contracts connect requirements, implementation guidance and acceptance evidence across organisational boundaries.',
    note: 'The exact measurement boundary of the reported 60% reduction requires confirmation. Conformance evidence supports acceptance against specified criteria; it does not establish that every requirement has been captured.'
  },
  {
    id: 'ephemeral-environments', type: 'Major bank', focus: 'Testing infrastructure',
    title: 'Shrink the test environment. Expand integration confidence.',
    summary: 'Exercise immediate real integrations while virtualising distant dependencies instead of deploying the entire service graph.',
    challenge: 'Five large shared integration environments created persistent infrastructure demand and substantial testing and release coordination overhead. The bank wanted earlier feedback and smaller environments without simply removing meaningful verification.',
    approach: ['Move contract, component and lightweight performance checks into local development and CI.', 'Provision ephemeral environments containing the service under test and its immediate real neighbours.', 'Virtualise more distant dependencies with Specmatic to keep each environment proportionate to the test.', 'Provision lightweight environments in approximately one minute, run the checks and tear them down.', 'Retain shared environments for broader verification after earlier checks have stabilised individual services.'],
    outcome: 'The bank reduced its shared integration environments from five to two, retiring three environments. The account also reports lower central testing staffing requirements and fewer late integration surprises.',
    benefits: 'Make the environment fit the scope of the test. Combining real immediate integrations with contract-backed distant dependencies creates a practical path to smaller, on-demand verification environments.',
    note: 'Five-to-two is the reported environment reduction. Shared integration and broader end-to-end checks were retained. Infrastructure spending estimates are omitted pending currency and realised-cost confirmation.'
  },
  {
    id: 'industry-standards', type: 'Telecommunications standards organisation', focus: 'Ecosystem conformance',
    title: 'Publish the standard. Make interoperability executable.',
    summary: 'Align specifications, reference virtual services and conformance tests around shared API expectations.',
    challenge: 'A published API standard alone does not tell an ecosystem everything it needs to implement consistently. Members also need usable documentation, reference behaviour and conformance tests. Producing this collection of assets traditionally took six to nine months for a new API.',
    approach: ['Support collaborative design of standardised API specifications.', 'Validate specifications and behavioural expectations during design.', 'Provide virtual services as interactive reference implementations before members build their own services.', 'Create executable conformance testing toolkits for members and vendors.', 'Keep guides, reference behaviour and conformance checks aligned with the shared API definitions.'],
    outcome: 'The standards-development process, including the required supporting artefacts, was reportedly reduced from six to nine months to less than six weeks.',
    benefits: 'Executable expectations can serve an ecosystem as well as one organisation. Reference virtual services help members learn through interaction; conformance checks give implementers a common way to assess their work.',
    note: 'The reported outcome concerns a telecommunications standards engagement. Passing conformance tests provides evidence within their tested scope; it does not establish universal interoperability or automatic certification.'
  }
];
