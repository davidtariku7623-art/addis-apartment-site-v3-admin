
import Link from "next/link";
import BuildingCard from "../../components/ApartmentCard";
import { getAreas, getAllBuildings } from "../../lib/queries";

export const metadata = {
  title: "Accommodation | Lucy Discovery",
  description:
    "Find your place to feel at home. Explore accommodation by area and discover apartments in Addis Ababa.",
};

export default async function StaysPage() {
  const areas = await getAreas();
  const buildings = await getAllBuildings();

  const countFor = (id: number) =>
    buildings.filter((b: any) => b.area_id === id).length;

  const suggestedBuildings = buildings.slice(0, 6);

  return (
    <div className="container section">
      <h1>Find Your Accommodation</h1>
      <p className="muted">
        Choose an area in Addis Ababa or explore our suggested apartments.
      </p>

      <h2>Explore Locations</h2>

      {areas.length === 0 ? (
        <p className="empty">Locations will be available soon.</p>
      ) : (
        <div className="areas">
          {areas.map((a: any) => (
            <Link
              key={a.id}
              className="area-tile"
              href={`/areas/${a.slug}`}
            >
              <b>{a.name}</b>
              <span className="muted">
                {countFor(a.id)} building
                {countFor(a.id) === 1 ? "" : "s"}
              </span>
            </Link>
          ))}
        </div>
      )}

      <h2 style={{ marginTop: "48px" }}>Suggested Apartments</h2>
      <p className="muted">
        Explore some of the apartments listed on Lucy Discovery.
      </p>

      {suggestedBuildings.length === 0 ? (
        <p className="empty">
          No apartments listed yet. Please check again soon.
        </p>
      ) : (
        <div className="grid">
          {suggestedBuildings.map((b: any) => (
            <BuildingCard key={b.id} b={b} />
          ))}
        </div>
      )}
    </div>
  );
}
