import { SliceZone } from "@prismicio/react";
import { components } from "@/slices";
import { createClient } from "../../../prismicio";
import { workingWithFreedaSlices } from "@/mocks/working-with-freeda";

export default async function WorkingWithFreedaPage() {
  let slices;

  try {
    const client = createClient();
    const page = await client.getSingle("working_page");
    slices = page.data.slices;
  } catch {
    slices = workingWithFreedaSlices;
  }

  return (
    <main>
      <SliceZone slices={slices as any} components={components} />
    </main>
  );
}
