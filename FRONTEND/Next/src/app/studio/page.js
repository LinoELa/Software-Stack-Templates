import { MemoStudio } from "@/components/MemoStudio";
import { demoMemos } from "@/lib/demo-memos";

export const metadata = {
  title: "Signal Deck | Studio"
};

export default function StudioPage() {
  return (
    <main className="page-stack">
      <section className="studio-intro">
        <div>
          <p className="eyebrow">Client Workspace</p>
          <h1 className="studio-title">A practical starter for interactive Next.js screens.</h1>
        </div>
      </section>

      <MemoStudio initialMemos={demoMemos} />
    </main>
  );
}
