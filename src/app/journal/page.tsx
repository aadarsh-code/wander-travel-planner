import JournalCards from "@/components/journal/Cards";
export const metadata = { title: "Travel journal" };
export default function Page() {
  return (
    <section className="wrap section stack">
      <p className="label rule">Dispatches from around the world</p>
      <h1>
        The <em>Journal.</em>
      </h1>
      <JournalCards />
    </section>
  );
}
