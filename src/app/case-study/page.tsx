import { SliceZone } from "@prismicio/react";
import { components } from "@/slices";
import { createClient } from "../../../prismicio";
import { caseStudySlices } from "@/mocks/case-study";

export default async function CaseStudyPage() {
  let slices;

  try {
    const client = createClient();
    const page = await client.getSingle("case_study_page");
    slices = page.data.slices;
  } catch {
    // Fall back to mock data if Prismic fetch fails
    slices = caseStudySlices;
  }

  return (
    <main>
      <SliceZone slices={slices as any} components={components} />
    </main>
  );
}
