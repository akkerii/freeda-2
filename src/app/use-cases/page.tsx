import { SliceZone } from "@prismicio/react";
import { components } from "@/slices";
import { useCasesSlices } from "@/mocks/use-cases";

export default async function UseCasesPage() {
  return (
    <main>
      <SliceZone slices={useCasesSlices as any} components={components} />
    </main>
  );
}
