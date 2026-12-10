// প্রতিটি সেকশনের উপরের শিরোনাম (kicker + title + ছোট লেখা)
type SectionHeadingProps = { kicker: string; title: string; text?: string };

export default function SectionHeading({ kicker, title, text }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{kicker}</p>
      <h2>{title}</h2>
      {text && <p className="section-copy">{text}</p>}
    </div>
  );
}
