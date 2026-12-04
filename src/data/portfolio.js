// Every number below comes from a public README or live page, checked on 2026-12-01.
// Limits and caveats stay next to the claim they qualify.

export const links = {
  site: 'https://youxai.app',
  store: 'https://chromewebstore.google.com/detail/youxai-apply-agent/mggpimiojdmbijnlfeibpokbjnbcblnl',
  github: 'https://github.com/Ar5en1c',
  x: 'https://x.com/kuldeep_youxai',
  linkedin: 'https://www.linkedin.com/in/kuldeep-5ingh/',
  youtube: 'https://www.youtube.com/@AIReceiptsShow',
  receiptsHub: 'https://ar5en1c.github.io/ai-receipts/',
  huggingface: 'https://huggingface.co/Ar5en1c',
  instagram: 'https://www.instagram.com/youxai.app/',
  notes: 'https://ar5en1c.hashnode.dev',
  email: 'mailto:kponia05@gmail.com'
};

export const receipts = [
  { value: '213 to 223', unit: 'tok/s', text: 'Gemma 4 E2B in the browser on NVIDIA and Windows, with correct output. The community workaround runs at 193. RTX 5070, Chrome 150.', label: 'Source', href: 'https://github.com/Ar5en1c/gemma4-webgpu-nvidia-subgroup-fix' },
  { value: '51 of 51', unit: 'runs', text: 'youxpc on 17 macOS desktop tasks, 3 trials each, one M1. Upstream Ghost OS 2.2.1 passed 46 of 51.', label: 'Source', href: 'https://github.com/Ar5en1c/youxpc' },
  { value: 'PR #13', unit: 'open', text: 'My upstream patch for the NVIDIA bug on the Hugging Face Space. Still open and not merged.', label: 'Read it', href: 'https://huggingface.co/spaces/webml-community/gemma-4-webgpu-kernels/discussions/13' },
  { value: '30', unit: 'seconds', text: 'headroom measures your GPU’s memory-bandwidth ceiling in the browser. No download, no account.', label: 'Run it', href: 'https://ar5en1c.github.io/headroom/' }
];

export const youxai = {
  id: 'youxai',
  name: 'YouxAI',
  kicker: 'Live product',
  lead: 'A private job search that runs on your device.',
  description: 'A Chrome extension and web app that tracks your applications, fills forms from your profile and scores how well a job fits.',
  metric: 'Gemma 4 E2B',
  unit: 'in your browser, through Google’s LiteRT-LM web runtime',
  note: 'Your profile isn’t sent to a server for those tasks. The code is private.',
  tags: ['LiteRT-LM', 'Chrome MV3', 'React'],
  links: [
    { label: 'youxai.app', href: 'https://youxai.app', primary: true },
    { label: 'Chrome Web Store', href: 'https://chromewebstore.google.com/detail/youxai-apply-agent/mggpimiojdmbijnlfeibpokbjnbcblnl' }
  ]
};

export const gpuWork = [
  {
    id: 'gemma',
    name: 'gemma4-webgpu-engine',
    kicker: 'Alpha / Apache-2.0',
    description: 'A WebGPU inference engine for Gemma 4 E2B in TypeScript and WGSL, with no runtime dependencies. Written from Google’s published architecture, without copying code from another inference engine.',
    metric: '15 of 35',
    unit: 'layers produce the KV cache, so prefill skips the rest',
    note: 'I withdrew my earlier speed figures until I re-measure. The live bench page measures your own hardware instead.',
    details: 'Splits a 1.17 GB per-layer embedding table by vocabulary row so the model fits the 1 GiB buffer limit on iOS. The prefill shortcut is not new: vLLM and onnxruntime ship a version of it, and the time it saves is not measured on the current build.',
    tags: ['WGSL', 'WebGPU', 'IndexedDB'],
    links: [
      { label: 'Live bench', href: 'https://ar5en1c.github.io/gemma4-webgpu-engine/', primary: true },
      { label: 'Repo', href: 'https://github.com/Ar5en1c/gemma4-webgpu-engine' }
    ]
  },
  {
    id: 'subgroup',
    name: 'gemma4-webgpu-nvidia-subgroup-fix',
    kicker: 'Driver bug / Open source',
    description: 'An in-browser Gemma engine printed garbage on NVIDIA GPUs under Windows. I traced it to a subgroupAdd that runs after a divergent store, and built a fix that keeps subgroups on.',
    metric: '213 to 223',
    unit: 'tok/s with correct output, against 193 for the community workaround',
    note: 'Measured on one RTX 5070 with Chrome 150. The Chromium issue and my Space patch (PR #13) are both open.',
    details: 'Diffed 59 compiled kernel pairs on the RTX 5070: 53 match exactly and six diverge. Wrote a standalone reproducer of roughly 60 lines that fails 20 of 20 trials, and filed it upstream.',
    tags: ['NVIDIA / D3D12', 'Tint', 'Debugging'],
    links: [
      { label: 'Repo', href: 'https://github.com/Ar5en1c/gemma4-webgpu-nvidia-subgroup-fix', primary: true },
      { label: 'Chromium 535116173', href: 'https://crbug.com/535116173' },
      { label: 'PR #13', href: 'https://huggingface.co/spaces/webml-community/gemma-4-webgpu-kernels/discussions/13' }
    ]
  },
  {
    id: 'headroom',
    name: 'headroom',
    kicker: 'Browser tool / MIT',
    description: 'A 30-second browser test of your GPU’s memory-bandwidth ceiling, the number that caps decode speed, plus a canary for the NVIDIA bug.',
    metric: '30 sec',
    unit: 'to measure it, with no model download and no telemetry',
    note: 'A kernel that fails its FP64 reference check gets no speed number.',
    details: 'Three independent probes and a from-scratch GEMV ladder. Community rows on the board are structure-validated and carry no canary verdict.',
    tags: ['WebGPU', 'GEMV', 'Benchmarking'],
    links: [
      { label: 'Run it', href: 'https://ar5en1c.github.io/headroom/', primary: true },
      { label: 'Repo', href: 'https://github.com/Ar5en1c/headroom' }
    ]
  }
];

export const tooling = [
  {
    name: 'context-guardian',
    summary: 'A local MCP server that indexes code, logs and config and gives coding agents search tools instead of raw files.',
    receipt: '43.3%',
    receiptText: 'fewer tokens with no accuracy loss on three real scenarios. On dense, already-focused contexts the savings drop to 2 to 14%.',
    meta: 'npm: context-guardian-mcp 0.3.1',
    links: [
      { label: 'Repo', href: 'https://github.com/Ar5en1c/context-guardian' },
      { label: 'npm', href: 'https://www.npmjs.com/package/context-guardian-mcp' }
    ]
  },
  {
    name: 'youxpc',
    summary: 'A macOS MCP server that shows app windows to an agent as numbered text through accessibility. It’s a fork of Ghost OS by Ghostwright (MIT), and the README says so.',
    receipt: '51 of 51',
    receiptText: 'runs on 17 desktop tasks, 3 trials each, one M1, against 46 of 51 for Ghost OS 2.2.1, with 77% fewer tokens. I wrote the harder tasks myself, and the README says that too.',
    meta: 'MIT / macOS',
    links: [
      { label: 'Site', href: 'https://ar5en1c.github.io/youxpc/' },
      { label: 'Repo', href: 'https://github.com/Ar5en1c/youxpc' }
    ]
  },
  {
    name: 'social-ops-mcp',
    summary: 'Reads analytics from seven platforms through their official APIs and drafts posts. Publishing needs a draft id, an exact approval hash and a human yes. Reddit is read-only by design.',
    receipt: '7',
    receiptText: 'platforms read through official APIs, and no tool posts on its own. It isn’t on npm yet, so you build it from source.',
    meta: 'MIT / approval-gated',
    links: [{ label: 'Repo', href: 'https://github.com/Ar5en1c/social-ops-mcp' }]
  },
  {
    name: 'youxai-mcp',
    summary: 'A hosted remote MCP server: fresh roles from employers’ own careers sites, public employer filing records for 20 employers, and OAuth tools for your YouxAI tracker.',
    receipt: '3 free',
    receiptText: 'tools that work without signing in. Five account tools use OAuth 2.1 with PKCE.',
    meta: 'MIT / hosted, Streamable HTTP',
    links: [
      { label: 'Repo', href: 'https://github.com/Ar5en1c/youxai-mcp' },
      { label: 'Setup guide', href: 'https://youxai.app/docs/assistant' }
    ]
  },
  {
    name: 'us-internships-and-new-grad-jobs',
    summary: 'US internship and new-grad listings pulled daily from employers’ own job boards. Every row links to the employer’s page, and a role that closes drops off the list.',
    receipt: 'Daily',
    receiptText: 'refresh, with a last-run timestamp at the top of the README.',
    meta: 'Maintained by YouxAI',
    links: [{ label: 'Repo', href: 'https://github.com/Ar5en1c/us-internships-and-new-grad-jobs' }]
  },
  {
    name: 'localqa',
    summary: 'A local sidecar that compacts logs, browser evidence and repo context for coding agents.',
    receipt: '53.39%',
    receiptText: 'fewer input tokens on one controlled task. The README notes that a size ratio isn’t a billing saving.',
    meta: 'MIT',
    links: [{ label: 'Repo', href: 'https://github.com/Ar5en1c/localqa' }]
  }
];

export const explainers = [
  {
    kicker: 'Research',
    name: 'The Open-Weight Race',
    text: 'A 53-event interactive timeline of the race to release AI models anyone can download, from November 2022 to October 2026.',
    cta: 'Read the case study',
    href: 'https://ar5en1c.github.io/open-weight-race/',
    alt: 'Title screen of The Open-Weight Race timeline'
  },
  {
    kicker: 'Teaching',
    name: 'Neural Networks, With an Umbrella',
    text: 'Set the weights of one neuron yourself, then watch it learn from eight rainy and dry days until it gets them all right.',
    cta: 'Try it',
    href: 'https://ar5en1c.github.io/neural-networks/',
    alt: 'An interactive neuron with sliders for clouds, forecast and humidity'
  },
  {
    kicker: 'Responsible AI',
    name: 'Where Bias Hides in an AI Product',
    text: 'Watch an average hide most of your users, then plan a release that would have caught my own Windows bug.',
    cta: 'Try it',
    href: 'https://ar5en1c.github.io/ai-bias/',
    alt: 'Where Bias Hides page showing an average of 8.3 next to a median of 2'
  }
];

export const workbench = [
  ['01', 'Browser and GPU', 'WebGPU · WGSL · TypeScript · LiteRT-LM · IndexedDB · Chrome MV3 · benchmarking'],
  ['02', 'Agents and MCP', 'MCP servers · Claude Code · context engineering · Ollama · embeddings · RAG'],
  ['03', 'Product and cloud', 'React · Node.js · Python · Supabase · PostgreSQL · AWS Lambda and DynamoDB'],
  ['04', 'Native roots', 'Swift · SwiftUI · UIKit · Combine · Swift Concurrency · XCTest · Instruments']
];

export const experience = [
  { company: 'Walmart', role: 'Senior iOS Platform Engineer, via Insight Global (remote)', date: 'NOV 2026 TO PRESENT', points: ['Engineering authentication and identity platform flows on the flagship US shopping app (100M+ downloads), implementing invite-gated account creation and device-restricted sign-in eligibility.', 'Delivering SwiftUI/UIKit interface fixes and event analytics instrumentation across gated account-management and identity screens. First engagement ran May 2024 to Aug 2025, below.'] },
  { company: 'YouxAI', role: 'Founder and lead engineer', date: 'AUG 2025 TO PRESENT', points: ['Built the Chrome extension and web workspace behind youxai.app: application tracking, form fill and fit scoring.', 'Runs Gemma 4 E2B in the browser through LiteRT-LM, so profile data stays on the device for those tasks.', 'Wrote the open-source tooling around it: a WebGPU engine, a GPU driver fix and the MCP servers listed above.'] },
  { company: 'Cyan Technologies', role: 'iOS Developer', date: 'NOV 2025 TO JUL 2026', points: ['Led a 45K-line UIKit-to-SwiftUI migration, finishing three weeks ahead of schedule.', 'Cut app launch time by 55% through lazy loading and memory optimization, measured in Instruments.', 'Automated about 80% of regression testing with XCTest.'] },
  { company: 'Walmart', role: 'iOS Developer III, via Apolis and Geo Tech (first engagement)', date: 'MAY 2024 TO AUG 2025', points: ['Shipped navigation, performance and analytics work on the flagship US shopping app, with 100M+ downloads.', 'Cut the post-transactions team’s three owned modules by about 50% in an app-size initiative.', 'Built the guest check-in flow end to end, including its GraphQL API and deep-link navigation.', 'Reduced main-thread blocking by 40% on profiled flows with Swift Concurrency, and redesigned nested routing with the Coordinator Pattern.'] },
  { company: 'EITACIES', role: 'Software Developer', date: 'JUN 2023 TO APR 2024', points: ['Architected healthcare mobile features with Swift, UIKit, MVVM, Core Data, APNs and Keychain.', 'Moved callback-based REST networking to structured concurrency with retry logic for unreliable hospital networks.', 'Led SwiftLint and code-review practices adopted across the mobile team.'] },
  { company: 'University of Illinois Chicago', role: 'Full Stack Developer and Graduate Assistant', date: 'AUG 2022 TO MAY 2023', points: ['Built Django and React dashboards with two-factor authentication, role-based access and SQL workflows.', 'Automated administrative processes to cut department staff processing time.'] },
  { company: 'Humourbaba', role: 'Software Developer', date: 'DEC 2019 TO JAN 2021', points: ['Re-architected the core platform on Node.js and MongoDB for 500+ daily transactions.', 'Implemented JWT-based stateless authentication.'] }
];

export const education = [
  ['MS, Computer Science', 'University of Illinois Chicago, 2023'],
  ['MS, Computer Information Systems, AI specialization', 'Indiana Wesleyan University, 2026 to 2028, in progress'],
  ['BTech, Computer Science', 'Vellore Institute of Technology, 2021']
];

export const contacts = [
  ['Email', 'kponia05@gmail.com', 'mailto:kponia05@gmail.com'],
  ['YouxAI', 'youxai.app', 'https://youxai.app'],
  ['GitHub', 'Ar5en1c', 'https://github.com/Ar5en1c'],
  ['X', '@kuldeep_youxai', 'https://x.com/kuldeep_youxai'],
  ['LinkedIn', 'kuldeep-5ingh', 'https://www.linkedin.com/in/kuldeep-5ingh/'],
  ['YouTube', '@AIReceiptsShow', 'https://www.youtube.com/@AIReceiptsShow'],
  ['AI Receipts Hub', 'ar5en1c.github.io/ai-receipts', 'https://ar5en1c.github.io/ai-receipts/'],
  ['Instagram', '@youxai.app', 'https://www.instagram.com/youxai.app/'],
  ['Hugging Face', 'Ar5en1c', 'https://huggingface.co/Ar5en1c']
];
