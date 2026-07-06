// ============================================
// BLOG DATA — single source of truth
// ============================================
// Every post lives here once, with a unique `slug`.
// Resources.jsx uses the short fields (title, category, img, read, etc.)
// for the cards. BlogPost.jsx uses `excerpt` + `content` to render the
// full article at /resources/:slug.
//
// To add a new blog: copy an object below, give it a new unique `slug`,
// and fill in `content` as an array of paragraphs (or section objects,
// see the last entry for an example with subheadings).

const blogData = [
  {
    slug: 'forensic-ai-future-of-litigation',
    title: 'Forensic AI: The Future of Litigation',
    category: 'AI & Legal',
    read: '8 min',
    date: 'Jun 22, 2026',
    img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    excerpt:
      'How forensic-grade AI models are changing the way evidence is gathered, verified, and presented in court.',
    content: [
      'Forensic AI tools are increasingly used to reconstruct timelines, verify digital evidence, and flag anomalies that a manual review would miss.',
      'For litigators, the shift means new obligations around explainability: a model\u2019s output is only as useful as a lawyer\u2019s ability to defend how it was produced in front of a judge.',
      'Firms adopting these tools early are building internal playbooks for chain-of-custody logging, model versioning, and disclosure requirements before opposing counsel forces the issue.',
    ],
  },
  {
    slug: 'gdpr-2026-the-new-standard',
    title: 'GDPR 2026: The New Standard',
    category: 'Compliance',
    read: '12 min',
    date: 'Jun 20, 2026',
    img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    excerpt:
      'A practical breakdown of the 2026 GDPR amendments and what compliance teams need to change first.',
    content: [
      'The 2026 amendments tighten requirements around automated decision-making disclosures and cross-border transfer mechanisms.',
      'Compliance teams should prioritize updating consent flows and data-processing records before the next audit cycle.',
      'Smaller firms without a dedicated DPO are especially exposed here, since the amendments raise the bar for what counts as a documented lawful basis.',
    ],
  },
  {
    slug: 'cyber-forensics-evidence',
    title: 'Cyber-Forensics Evidence',
    category: 'Security',
    read: '10 min',
    date: 'Jun 18, 2026',
    img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    excerpt: 'What makes digital evidence admissible, and where most chain-of-custody failures happen.',
    content: [
      'Courts increasingly scrutinize how digital evidence was collected, not just what it shows.',
      'A defensible chain of custody starts at acquisition: hash verification, timestamped logs, and a documented handoff at every stage.',
      'Most admissibility challenges we see stem from gaps in that documentation, not from the evidence itself being unreliable.',
    ],
  },
  {
    slug: 'predictive-analytics-case-strategy',
    title: 'How Predictive Analytics Is Reshaping Case Strategy',
    category: 'AI & Legal',
    read: '9 min',
    date: 'Jun 15, 2026',
    img: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1200&q=80',
    trendingTag: 'Trending #1',
    excerpt: 'Litigation analytics platforms are shifting case strategy from intuition to probability.',
    content: [
      'Predictive models trained on judge- and venue-level outcome data are now common in early case assessment.',
      'The upside is a sharper read on settlement timing; the risk is over-trusting a model that has never seen your specific fact pattern.',
      'The firms getting the most value treat the output as one input among several, not a verdict.',
    ],
  },
  {
    slug: 'ediscovery-at-scale',
    title: 'E-Discovery at Scale: Lessons From 10M+ Documents',
    category: 'Litigation',
    read: '11 min',
    date: 'Jun 12, 2026',
    img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80',
    trendingTag: 'Trending #2',
    excerpt: 'Field notes from running e-discovery review across document sets in the tens of millions.',
    content: [
      'At that scale, review workflow design matters more than any single tool\u2019s accuracy claims.',
      'Tiered review \u2014 cheap automated triage first, human review only on what survives \u2014 is what actually keeps costs sane.',
      'Version control on your review protocol itself, not just the documents, saved us more than once during a dispute over methodology.',
    ],
  },
  {
    slug: 'smart-contracts-vs-traditional-agreements',
    title: 'Smart Contracts vs. Traditional Agreements',
    category: 'Contracts',
    read: '7 min',
    date: 'Jun 9, 2026',
    img: 'https://images.unsplash.com/photo-1640622300229-4176383931ee?auto=format&fit=crop&w=1200&q=80',
    trendingTag: 'Trending #3',
    excerpt: 'Where self-executing code can replace a signature page, and where it clearly can\u2019t yet.',
    content: [
      'Smart contracts work best for narrow, deterministic obligations: payment on delivery, escrow release, simple conditional transfers.',
      'They struggle with anything requiring judgment \u2014 good faith, materiality, force majeure \u2014 which is most of what makes commercial contracts hard to draft in the first place.',
      'The realistic near-term pattern is hybrid agreements: traditional language for the judgment calls, code for the mechanical parts.',
    ],
  },
  {
    slug: 'zero-trust-architecture-law-firms',
    title: 'Building a Zero-Trust Architecture for Law Firms',
    category: 'Security',
    read: '13 min',
    date: 'Jun 5, 2026',
    img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    trendingTag: 'Trending #4',
    excerpt: 'A phased rollout plan for firms moving off perimeter-based security models.',
    content: [
      'Law firms are attractive targets precisely because client files sit in one place with broad internal access.',
      'A phased rollout \u2014 identity verification first, then device posture checks, then micro-segmentation \u2014 avoids the disruption of a big-bang cutover.',
      'The hardest part is usually cultural, not technical: partners expect frictionless access to everything, and zero-trust is built on the opposite assumption.',
    ],
  },
  {
    slug: 'legal-ops-as-tech-discipline',
    title: 'The Rise of Legal Ops as a Tech Discipline',
    category: 'Regulatory',
    read: '6 min',
    date: 'Jun 1, 2026',
    img: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80',
    trendingTag: 'Trending #5',
    excerpt: 'Legal operations has quietly become the function deciding which legal-tech tools survive procurement.',
    content: [
      'Legal ops teams now own vendor selection, workflow design, and increasingly, the firm\u2019s data strategy.',
      'That shift means legal-tech vendors are pitching to operations leads, not just partners, and the sales cycle looks more like enterprise software than it used to.',
    ],
  },
  {
    slug: 'automating-conflict-checks-fuzzy-matching',
    title: 'Automating Conflict Checks With Fuzzy Matching',
    category: 'AI & Legal',
    read: '6 min',
    date: 'Jun 18, 2026',
    img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80',
    latest: true,
    excerpt: 'Exact-match conflict checks miss too much. Here\u2019s how fuzzy matching closes the gap.',
    content: [
      'Name variations, subsidiaries, and transliteration differences all slip past exact-match conflict searches.',
      'Fuzzy matching against a normalized entity database catches most of these, but it needs a human review step for anything above a low confidence threshold \u2014 false positives are annoying, false negatives are a malpractice risk.',
    ],
  },
  {
    slug: 'iolta-compliant-trust-ledger',
    title: 'Inside an IOLTA-Compliant Trust Ledger',
    category: 'Compliance',
    read: '9 min',
    date: 'Jun 14, 2026',
    img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
    latest: true,
    excerpt: 'What a trust accounting system needs to satisfy IOLTA rules without slowing down billing.',
    content: [
      'The core requirement is simple to state and hard to build: client funds must be traceable to the cent, at all times, per matter.',
      'Most failures we see come from manual reconciliation gaps, not fraud \u2014 automated three-way reconciliation (bank, ledger, client subledger) closes most of that risk.',
    ],
  },
  {
    slug: 'zero-knowledge-proofs-evidence-chains',
    title: 'Zero-Knowledge Proofs in Evidence Chains',
    category: 'Security',
    read: '14 min',
    date: 'Jun 10, 2026',
    img: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=80',
    latest: true,
    excerpt: 'Can you prove a document hasn\u2019t been tampered with without revealing its contents? Yes \u2014 here\u2019s how.',
    content: [
      'Zero-knowledge proofs let a party demonstrate a fact about a document (its hash matches a sealed record, say) without disclosing the document itself.',
      'For evidence chains, this is useful in early discovery disputes where a party wants to prove authenticity before committing to full production.',
      'Adoption is still early; expect courts to need worked examples before this becomes routine practice.',
    ],
  },
  {
    slug: 'drafting-enforceable-smart-contract-clauses',
    title: 'Drafting Enforceable Smart Contract Clauses',
    category: 'Contracts',
    read: '8 min',
    date: 'Jun 6, 2026',
    img: 'https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=1200&q=80',
    latest: true,
    excerpt: 'Language patterns that keep code-based clauses enforceable under traditional contract law.',
    content: [
      'The safest pattern is to have the code implement an obligation the traditional contract text already defines, rather than letting the code be the sole source of the term.',
      'Always include a reconciliation clause specifying which version controls if the code and the prose ever diverge.',
    ],
  },
  {
    slug: 'cross-border-data-transfer-schrems-iii',
    title: 'Cross-Border Data Transfer After Schrems III',
    category: 'Regulatory',
    read: '10 min',
    date: 'May 30, 2026',
    img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80',
    latest: true,
    excerpt: 'What changed for EU-US data transfers, and the practical steps to stay compliant.',
    content: [
      'The ruling narrows the conditions under which standard contractual clauses alone are sufficient for transfers involving certain data categories.',
      'Firms relying on US-based processors should revisit their transfer impact assessments now rather than waiting for a regulator to ask.',
    ],
  },
  {
    slug: 'litigators-guide-chain-of-custody-logging',
    title: 'A Litigator\u2019s Guide to Chain-of-Custody Logging',
    category: 'Litigation',
    read: '7 min',
    date: 'May 24, 2026',
    img: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&w=1200&q=80',
    latest: true,
    excerpt: 'A plain-language walkthrough of what a defensible custody log actually needs to contain.',
    content: [
      'At minimum: who touched the evidence, when, what they did, and what changed as a result \u2014 logged contemporaneously, not reconstructed later.',
      'Automated logging at the point of collection removes the biggest source of gaps: people forgetting to log something after the fact.',
    ],
  },
];

export default blogData;

export function getBlogBySlug(slug) {
  return blogData.find((post) => post.slug === slug) || null;
}