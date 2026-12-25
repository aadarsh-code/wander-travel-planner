import { Panels } from "@/components/experiences/Adventure";
export const metadata = { title: "Experiences" };
export default function Page() {
  return (
    <div className="wrap section stack">
      <span className="label">Six ways to wander</span>
      <h1>
        Find your <em>adventure.</em>
      </h1>
      <div className="panels">
        <Panels />
      </div>
    </div>
  );
}
