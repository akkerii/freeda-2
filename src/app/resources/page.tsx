import { SliceZone } from "@prismicio/react";
import { components } from "@/slices";
import { createClient } from "../../../prismicio";
import { resourcesSlices } from "@/mocks/resources";

export default async function ResourcesPage() {
  let slices;

  try {
    const client = createClient();
    const page = await client.getSingle("resources_page");
    slices = page.data.slices;
  } catch {
    slices = resourcesSlices;
  }

  return (
    <main>
      <SliceZone slices={slices as any} components={components} />
    </main>
  );
}
