import LocationClient from "./LocationClient";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return await buildMetadata(
    null,
    {
      title: "Location | Vyom Regency Pvt Ltd",
      description:
        "Vyom Regency projects in Kishangarh Bas, Khairthal and Alwar — 2 hours from Delhi NCR, Rajasthan.",
    },
    { path: "/location" }
  );
}

export default function LocationPage() {
  return <LocationClient />;
}
