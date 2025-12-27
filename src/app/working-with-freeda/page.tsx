import { SliceZone } from "@prismicio/react";
import { components } from "@/slices";
import { workingWithFreedaSlices } from "@/mocks/working-with-freeda";

export default async function WorkingWithFreedaPage() {
  return (
    <main>
      <SliceZone slices={workingWithFreedaSlices as any} components={components} />
    </main>
  );
}
