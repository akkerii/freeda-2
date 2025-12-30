// Use Cases page mock data

export const useCasesSlices = [
  // ============ USE CASE HERO ============
  {
    slice_type: "use_case_hero",
    slice_label: null,
    id: "use_case_hero_1",
    variation: "default",
    version: "initial",
    primary: {
      logo_icon: {
        url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/098e09c9-feba-4960-922e-ff84e4380148",
        alt: "Freeda Logo",
        dimensions: { width: 191, height: 50 },
      },
      logo_text: "Freeda.",
      heading: "Use cases & Applications",
      description:
        "Freeda is not used in theory. It is applied on real projects, under real regulatory and operational constraints.",
      primary_button_text: "Discuss a project",
      primary_button_link: { url: "#demo" },
      secondary_button_text: "Explore use cases",
      secondary_button_link: { url: "#use-cases" },
      hero_image_1: {
        url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/87d3fb0a-fddc-4fcb-99d5-e9ee703ecfba",
        alt: "Freeda Report Interactive",
        dimensions: { width: 1139, height: 674 },
      },
      hero_image_2: {
        url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/57661f39-f4bb-42a4-beee-b3a3b6f39a7d",
        alt: "Freeda Screenshot",
        dimensions: { width: 407, height: 553 },
      },
    },
    items: [],
  },

  // ============ USE CASE CARDS (Applications / Use Cases) ============
  {
    slice_type: "use_case_cards",
    slice_label: null,
    id: "use_case_cards_1",
    variation: "default",
    version: "initial",
    primary: {
      section_title: "APPLICATIONS / USE CASES",
      button_text: "More Use Case",
      button_link: { url: "/use-cases" },
    },
    items: [
      // Row 1
      {
        image: {
          url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/04ad8cb9-0397-4fb3-a736-7e8c0235e1e1",
          alt: "Accessibility PMR",
          dimensions: { width: 524, height: 698 },
        },
        title: "Accessibility (PMR)",
        application_label: "Application",
        application_text: "Detect accessibility non-compliances early, before permits or construction.",
        documents_label: "Documents analysed",
        documents_text: "Plans (PDF), technical notices, regulations.",
        is_featured: true,
      },
      {
        image: {
          url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/c814e9c2-88f5-4c41-810b-d0cbb8bf2123",
          alt: "Real estate programmes",
          dimensions: { width: 343, height: 456 },
        },
        title: "Real estate programmes",
        application_label: "Application",
        application_text: "Ensure consistency and compliance across large, multi-phase developments.",
        documents_label: "Documents analysed",
        documents_text: "Plans, CCTP, specifications, internal guidelines.",
        is_featured: false,
      },
      {
        image: {
          url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/43f07bcb-8869-46fa-8298-4e1b98786d77",
          alt: "CCTP analysis",
          dimensions: { width: 343, height: 456 },
        },
        title: "CCTP analysis",
        application_label: "Application",
        application_text: "Identify contradictions, missing requirements and unclear scopes.",
        documents_label: "Documents analysed",
        documents_text: "CCTP, plans, technical notices.",
        is_featured: false,
      },
      // Row 2
      {
        image: {
          url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/6ea51209-ec2a-48b8-bd1e-dc47770cec4a",
          alt: "Technical notices",
          dimensions: { width: 343, height: 456 },
        },
        title: "Technical notices",
        application_label: "Application",
        application_text: "Check alignment between design intent, execution constraints and regulations.",
        documents_label: "",
        documents_text: "",
        is_featured: false,
      },
      {
        image: {
          url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/dedbf6ea-fc1f-432d-93b8-718498b56c5e",
          alt: "Design ratios",
          dimensions: { width: 343, height: 456 },
        },
        title: "Design ratios",
        application_label: "Application",
        application_text: "Verify surfaces, distances and regulatory thresholds.",
        documents_label: "",
        documents_text: "",
        is_featured: false,
      },
      {
        image: {
          url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/8e46c844-f4a2-46d7-b43d-e4a4e7dea125",
          alt: "ERP regulations",
          dimensions: { width: 524, height: 698 },
        },
        title: "ERP regulations",
        application_label: "Application",
        application_text: "Anticipate ERP compliance issues before submission.",
        documents_label: "",
        documents_text: "",
        is_featured: true,
      },
    ],
  },

  // ============ HOW IT WORKS ============
  {
    slice_type: "how_it_works",
    slice_label: null,
    id: "how_it_works_1",
    variation: "default",
    version: "initial",
    primary: {
      title: "HOW IT WORKS",
      button_text: "→ Learn more about the Freeda approach",
      button_link: { link_type: "Web", url: "#approach" },
    },
    items: [
      {
        step_number: "1",
        step_title: "1 - Define use case",
        step_description: [{ type: "paragraph", text: "Project type, location, regulations, documents, objectives", spans: [] }],
        step_icon: {
          url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/7ea6bef2-4125-4a2f-b850-0c6b8f4affbb",
          alt: "Define use case icon",
          dimensions: { width: 143, height: 143 },
        },
      },
      {
        step_number: "2",
        step_title: "2 - Analyse documents",
        step_description: [{ type: "paragraph", text: "Plans and technical files are analysed by Freeda, with expert validation", spans: [] }],
        step_icon: {
          url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/94798e6c-2dd6-4101-8592-e80bb7fd05ac",
          alt: "Analyse documents icon",
          dimensions: { width: 143, height: 143 },
        },
      },
      {
        step_number: "3",
        step_title: "3 - Act with clarity",
        step_description: [{ type: "paragraph", text: "Receive structured, custom reports to support decisions & next steps.", spans: [] }],
        step_icon: {
          url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/632174c0-1c05-477b-b68c-98643560eed1",
          alt: "Act with clarity icon",
          dimensions: { width: 143, height: 143 },
        },
      },
    ],
  },

  // ============ PROJECTS ============
  {
    slice_type: "projects",
    slice_label: null,
    id: "projects_1",
    variation: "default",
    version: "initial",
    primary: {
      button_text: "More Project",
      button_link: { url: "/projects" },
    },
    items: [
      // Row 1
      {
        image: {
          url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/fb47cf3a-90b9-4d0d-90af-804f035a1ed5",
          alt: "Project 1",
          dimensions: { width: 400, height: 698 },
        },
        title: "Name . project",
        location: "NY",
        application_label: "Application",
        application_text: "Ensure consistency and compliance across large, multi-phase developments.",
        metric_label: "Key metric",
        metric_text: "sure consistency and compliance across large",
      },
      {
        image: {
          url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/88dc3e66-cb88-4da0-8605-f34689630f89",
          alt: "Project 2",
          dimensions: { width: 400, height: 698 },
        },
        title: "Name . project",
        location: "LA",
        application_label: "Application",
        application_text: "Ensure consistency and compliance across large, multi-phase developments.",
        metric_label: "Key metric",
        metric_text: "sure consistency and compliance across large",
      },
      {
        image: {
          url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/598b149e-5fb9-4050-9cf8-1b336dd1914b",
          alt: "Project 3",
          dimensions: { width: 400, height: 698 },
        },
        title: "Name . project",
        location: "TX",
        application_label: "Application",
        application_text: "Ensure consistency and compliance across large, multi-phase developments.",
        metric_label: "Key metric",
        metric_text: "sure consistency and compliance across large",
      },
      // Row 2
      {
        image: {
          url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/ff92ec49-b48c-43a9-bc11-704e0afdedd9",
          alt: "Project 4",
          dimensions: { width: 400, height: 698 },
        },
        title: "Name . project",
        location: "FL",
        application_label: "Application",
        application_text: "Ensure consistency and compliance across large, multi-phase developments.",
        metric_label: "Key metric",
        metric_text: "sure consistency and compliance across large",
      },
      {
        image: {
          url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/86c7ebf1-2b0e-4d9f-a7f1-8fad81c27d34",
          alt: "Project 5",
          dimensions: { width: 400, height: 698 },
        },
        title: "Name . project",
        location: "CA",
        application_label: "Application",
        application_text: "Ensure consistency and compliance across large, multi-phase developments.",
        metric_label: "Key metric",
        metric_text: "sure consistency and compliance across large",
      },
      {
        image: {
          url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/f9e9767a-3470-4342-8c6b-822dd441587b",
          alt: "Project 6",
          dimensions: { width: 400, height: 698 },
        },
        title: "Name . project",
        location: "WA",
        application_label: "Application",
        application_text: "Ensure consistency and compliance across large, multi-phase developments.",
        metric_label: "Key metric",
        metric_text: "sure consistency and compliance across large",
      },
    ],
  },

  // ============ CONSTRUCTION RISKS ============
  {
    slice_type: "construction_risks",
    slice_label: null,
    id: "construction_risks_1",
    variation: "default",
    version: "initial",
    primary: {
      title: [{ type: "heading2", text: "Most risk originates in plans\n& documents - not on site.", spans: [] }],
      description: [{ type: "paragraph", text: "They start in documents: plans, specifications, regulations, guidelines - often unstructured, often inconsistent.", spans: [] }],
      cards_image: {
        url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/4f66c274-d768-42b4-b70e-4dd9493e1c14",
        alt: "Feature Cards",
        dimensions: { width: 706, height: 525 },
      },
      feature_title: [{ type: "heading3", text: "From plans & documents\nto decisions", spans: [] }],
      feature_description: [{ type: "paragraph", text: "Freeda analyses plans and cross-references them with technical, project & regulatory documents to detect errors and inconsistencies.", spans: [] }],
      feature_2_title: "Built on real projects",
      feature_3_title: "Human-led AI for the built environment",
    },
    items: [],
  },

  // ============ GLOBAL PRESENCE ============
  {
    slice_type: "global_presence",
    slice_label: null,
    id: "global_presence_1",
    variation: "default",
    version: "initial",
    primary: {
      title: "Global presence, local context",
      subtitle: "Trusted by clients across Europe, North America, and the Middle East",
      map_image: {
        url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/67f2b360-7302-4934-8b93-f09e08a68662",
        alt: "World Map with Location Markers",
        dimensions: { width: 1512, height: 593 },
      },
      card_title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      card_description:
        "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequa",
      card_image: {
        url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/7ea7cde2-69ef-45e7-91e1-1c71db0f8c2a",
        alt: "Location Image",
        dimensions: { width: 343, height: 178 },
      },
      button_text: "→ View global presence",
      button_link: { link_type: "Web", url: "#global" },
    },
    items: [],
  },

  // ============ FOOTER ============
  {
    slice_type: "footer",
    slice_label: null,
    id: "footer_1",
    variation: "default",
    version: "initial",
    primary: {
      background_image: {
        url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/ea1811a8-6ca0-4ac2-bc2d-ce9f58506686",
        alt: "Building Background",
        dimensions: { width: 1512, height: 820 },
      },
      partners_title: "Technical Partners & Investors",
      partners_logos: {
        url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/b689d509-f462-4c9f-b799-1fa039c85cd6",
        alt: "Partner Logos",
        dimensions: { width: 1508, height: 92 },
      },
      company_name: "Freeda",
      description: "Descriptive line about what your company does.",
      social_icons: {
        url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/284ce239-affd-4cab-8e09-c031b225e6fa",
        alt: "Social Media Icons",
        dimensions: { width: 120, height: 24 },
      },
    },
    items: [],
  },
];
