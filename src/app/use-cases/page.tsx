import { SliceZone } from "@prismicio/react";
import { components } from "@/slices";
import { createClient } from "../../../prismicio";
import { useCasesSlices } from "@/mocks/use-cases";

export default async function UseCasesPage() {
  let slices;

  try {
    const client = createClient();
    const page = await client.getSingle("use_cases_page");
    slices = page.data.slices;
  } catch {
    slices = useCasesSlices;
  }

  return (
    <main>
      <SliceZone slices={slices as any} components={components} />
    </main>
  );
}
