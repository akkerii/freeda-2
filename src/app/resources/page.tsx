import { SliceZone } from "@prismicio/react";
import { components } from "@/slices";
import { resourcesSlices } from "@/mocks/resources";

export default async function ResourcesPage() {
  return (
    <main>
      <SliceZone slices={resourcesSlices as any} components={components} />
    </main>
  );
}
