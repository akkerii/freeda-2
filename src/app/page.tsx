import { SliceZone } from "@prismicio/react";
import { components } from "@/slices";
import { createClient } from "../../prismicio";
import { ScrollTransitions } from "@/components/ScrollTransitions";

export default async function Home() {
  const client = createClient();
  const page = await client.getSingle("homepage");

  return (
    <ScrollTransitions>
      <main className="relative">
        <SliceZone slices={page.data.slices} components={components} />
      </main>
    </ScrollTransitions>
  );
}
