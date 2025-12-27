import { SliceZone } from "@prismicio/react";
import { components } from "@/slices";
import { projectPageSlices } from "@/mocks/project";

export default async function ProjectPage() {
  return (
    <main>
      <SliceZone slices={projectPageSlices as any} components={components} />
    </main>
  );
}
