import { SliceZone } from "@prismicio/react";
import { components } from "@/slices";
import { createClient } from "../../prismicio";
import { homepageSlices } from "@/mocks/homepage";

export default async function Home() {
  let slices;

  try {
    // Fetch from Prismic
    const client = createClient();
    const page = await client.getSingle("homepage");
    slices = page.data.slices;
  } catch {
    // Fallback to mock data if Prismic content doesn't exist yet
    slices = homepageSlices;
  }

  return (
    <main>
      <SliceZone slices={slices as any} components={components} />
    </main>
  );
}
