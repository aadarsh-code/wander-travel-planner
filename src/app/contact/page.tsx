import Forms from "@/components/layout/Forms";
export const metadata = { title: "Contact" };
export default function Page() {
  return (
    <div className="wrap section split">
      <div className="stack">
        <span className="label rule">Contact</span>
        <h1>
          Drop us <em>a line.</em>
        </h1>
        <p>
          Have a story idea or a suggestion for a guide? Try the message form in
          this portfolio demo.
        </p>
      </div>
      <Forms contact />
    </div>
  );
}
