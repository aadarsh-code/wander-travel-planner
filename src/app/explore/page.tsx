import Explorer from "@/components/map/Explorer";
export const metadata = { title: "Explore the world" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ place?: string }>;
}) {
  return (
    <>
      <h1 className="sr-only">Explore the world</h1>
      <Explorer place={(await searchParams).place} />
    </>
  );
}
