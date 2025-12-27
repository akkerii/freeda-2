import { SliceZone } from "@prismicio/react";
import { components } from "@/slices";
import { createClient } from "../../prismicio";
import { homepageSlices } from "@/mocks/homepage";

// Use mock data in development, Prismic in production
const USE_MOCK = process.env.NODE_ENV === "development" || process.env.USE_MOCK === "true";

export default async function Home() {
  let slices;

  if (USE_MOCK) {
    // Development: use local mock data
    slices = homepageSlices;
  } else {
    // Production: fetch from Prismic
    try {
      const client = createClient();
      const page = await client.getSingle("homepage");
      slices = page.data.slices;
    } catch {
      // Fallback to mock if Prismic fails
      slices = homepageSlices;
    }
  }

  return (
    <main>
      <SliceZone slices={slices as any} components={components} />
    </main>
  );
}
