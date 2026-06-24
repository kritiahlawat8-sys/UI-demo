import Link from 'next/link';
import { notFound } from 'next/navigation';

interface BlogPostData {
  num: string;
  cat: string;
  title: string;
  author: string;
  content: string[];
}

const BLOG_POSTS: Record<string, BlogPostData> = {
  "001": {
    num: "001",
    cat: "THE BACKLOG",
    title: "50.6 MILLION CASES. ONE REGISTER. NO ALERTS.",
    author: "CaseWatch Team",
    content: [
      "India's judicial backlog is not just a statistical anomaly; it is a human rights crisis. With over 50.6 million cases pending, the machinery of justice moves with tectonic slow-motion pacing.",
      "At the grassroots, the primary driver of delays isn't judicial corruption or legal loopholes — it is operational friction. Small-town litigants and lawyers track active dates by hand on physical, paper-based registers. If a date changes unexpectedly, or a clerk fails to transcribe it correctly, hearings are missed entirely.",
      "CaseWatch was created to establish a single digital source of truth. We track courts in real-time, matching listing changes against master registries to warn lawyers and litigants instantly."
    ]
  },
  "002": {
    num: "002",
    cat: "LEGAL TECH",
    title: "WHY INDIA'S SMALL LAWYERS DESERVE BETTER TOOLS",
    author: "CaseWatch Team",
    content: [
      "Legal tech in India has historically focused on large corporate firms. Cloud suites, digital search, and contract AI are built to serve billing offices in Mumbai or Bangalore.",
      "But the bulk of India's legal work happens in Pune, Pune District, Lucknow, and local sub-divisional courts. A single lawyer here may manage 80 active litigation matters. They have no junior associates, no IT departments, and no tracking staff.",
      "CaseWatch is designed for these small practices. It compiles automated hearing dates, creates checklists, and tracks orders on a single dashboard, allowing single lawyers to practice with institutional precision."
    ]
  },
  "003": {
    num: "003",
    cat: "ACCESS TO JUSTICE",
    title: "THE HEARING YOU MISSED COULD HAVE CHANGED EVERYTHING.",
    author: "CaseWatch Team",
    content: [
      "Missing a hearing is not just an inconvenience — it can decide the fate of a decades-long land dispute or a criminal bail petition.",
      "When litigants do not show up, judges have no choice but to adjourn or proceed ex-parte. An adjournment translates to another 6 months of waiting. Ex-parte orders can lead to immediate forfeiture of rights.",
      "Information is the first step toward access. By notifying litigants of court dates, lists of documents, and hearing transcripts, we ensure that nobody is left out of their own defense."
    ]
  }
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS[slug];

  if (!post) {
    notFound();
  }

  return (
    <article className="bg-black text-white w-full py-24 select-none">
      <div className="max-w-[800px] mx-auto px-6">
        
        {/* Nav back */}
        <Link href="/blog" className="font-sans text-[12px] uppercase tracking-widest text-text-muted hover:text-white mb-12 inline-block transition-colors">
          ← BACK TO JOURNAL
        </Link>

        {/* Header */}
        <div className="mb-12">
          <div className="flex justify-between items-center text-[11px] font-sans font-medium text-text-muted uppercase tracking-wider mb-6">
            <span>{post.author}</span>
            <span>{post.cat}</span>
          </div>
          <h1 className="font-display text-[32px] md:text-[52px] font-bold text-white uppercase tracking-tight leading-tight mb-8">
            {post.title}
          </h1>
          <span className="mono-num">{post.num}</span>
        </div>

        {/* B&W CSS Gradient Placeholder instead of external image */}
        <div className="aspect-[16/9] relative overflow-hidden grayscale border border-border mb-12">
          <div className="placeholder-portrait h-full"></div>
        </div>

        {/* Content Paragraphs */}
        <div className="flex flex-col gap-6 font-sans text-[16px] text-text-muted leading-relaxed">
          {post.content.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

      </div>
    </article>
  );
}
