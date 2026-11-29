import type { ReactNode } from "react";

export type LegalBlock = ReactNode | { list: ReactNode[] } | { sub: string; body: ReactNode[] };
export type LegalSection = { id: string; title: string; blocks: LegalBlock[] };

function isList(block: LegalBlock): block is { list: ReactNode[] } {
  return typeof block === "object" && block !== null && "list" in (block as object);
}
function isSub(block: LegalBlock): block is { sub: string; body: ReactNode[] } {
  return typeof block === "object" && block !== null && "sub" in (block as object);
}

function renderBlock(block: LegalBlock, key: number): ReactNode {
  if (isList(block)) return <ul key={key}>{block.list.map((item, i) => <li key={i}>{item}</li>)}</ul>;
  if (isSub(block)) return <div className="legal-sub" key={key}><h3>{block.sub}</h3>{block.body.map((b, i) => <p key={i}>{b}</p>)}</div>;
  if (typeof block === "string") return <p key={key}>{block}</p>;
  return <div key={key}>{block}</div>;
}

export function LegalDocument({ owner, summary, sections, aside }: {
  owner: string; summary: ReactNode; sections: LegalSection[]; aside?: ReactNode;
}) {
  return (
    <section className="section privacy-section">
      <div className="shell privacy-layout">
        <aside>
          <p className="eyebrow">{owner}</p>
          <div className="legal-summary">{summary}</div>
          <nav className="legal-toc" aria-label="On this page">
            <p className="legal-toc-title">On this page</p>
            <ol>{sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>)}</ol>
          </nav>
          {aside}
        </aside>
        <div className="privacy-content">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="legal-section">
              <span className="legal-num">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2>{s.title}</h2>
                {s.blocks.map(renderBlock)}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
