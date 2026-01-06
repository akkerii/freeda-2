// Case Study page mock data

export const caseStudySlices = [
  // ============ CASE STUDY HERO ============
  {
    slice_type: "case_study_hero",
    slice_label: null,
    id: "case_study_hero_1",
    variation: "default",
    version: "initial",
    primary: {
      logo_text: "Freeda.",
      heading: "Real use. Real impact.",
      description:
        "Freeda helps construction teams detect risks before they become problems.",
      primary_button_text: "Discuss a project",
      primary_button_link: { url: "#demo" },
      secondary_button_text: "Explore use cases",
      secondary_button_link: { url: "/use-cases" },
    },
    items: [],
  },

  // ============ CASE STUDY CARDS ============
  {
    slice_type: "case_study_cards",
    slice_label: null,
    id: "case_study_cards_1",
    variation: "default",
    version: "initial",
    primary: {
      section_title: "USE CASES",
      cards: [
        {
          image: {
            url: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=524&h=698&fit=crop",
            alt: "Accessibility PMR",
            dimensions: { width: 524, height: 698 },
          },
          title: "Accessibility (PMR)",
          description: "Detect accessibility non-compliances early, before permits or construction.",
          link: { url: "/case-study/accessibility-pmr" },
        },
        {
          image: {
            url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=343&h=456&fit=crop",
            alt: "Project Brief",
            dimensions: { width: 343, height: 456 },
          },
          title: "Project Brief",
          description: "Ensure consistency and compliance across large, multi-phase developments.",
          link: { url: "/case-study/project-brief" },
        },
        {
          image: {
            url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=343&h=456&fit=crop",
            alt: "CCTP analysis",
            dimensions: { width: 343, height: 456 },
          },
          title: "CCTP analysis",
          description: "Identify contradictions, missing requirements and unclear scopes.",
          link: { url: "/case-study/cctp-analysis" },
        },
      ],
    },
    items: [],
  },

  // ============ CASE STUDY DETAILS ============
  {
    slice_type: "case_study_details",
    slice_label: null,
    id: "case_study_details_1",
    variation: "default",
    version: "initial",
    primary: {
      case_study_title: "Accessibility (PMR)",
      case_study_subtitle: "Detecting accessibility non-compliances before permits or construction",
      hero_image: {
        url: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&h=600&fit=crop",
        alt: "Accessibility Case Study",
        dimensions: { width: 1200, height: 600 },
      },
      steps: [
        {
          step_number: "01",
          step_title: "Upload documents",
          step_description: "Upload architectural plans, technical notices, and regulations for analysis.",
          step_tags: "Plans PDF, Technical notices, Regulations",
        },
        {
          step_number: "02",
          step_title: "AI-powered analysis",
          step_description: "Freeda analyzes documents and cross-references them with accessibility standards.",
          step_tags: "PMR standards, Cross-referencing, Automated checks",
        },
        {
          step_number: "03",
          step_title: "Expert validation",
          step_description: "Human experts review and validate the AI findings for accuracy.",
          step_tags: "Expert review, Quality assurance, Validation",
        },
        {
          step_number: "04",
          step_title: "Actionable report",
          step_description: "Receive a structured report with clear recommendations and next steps.",
          step_tags: "Structured report, Recommendations, Action items",
        },
      ],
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
        url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1512&h=820&fit=crop",
        alt: "Building Background",
        dimensions: { width: 1512, height: 820 },
      },
      partners_title: "Technical Partners & Investors",
      partners_logos: {
        url: "",
        alt: "Partner Logos",
        dimensions: { width: 1508, height: 92 },
      },
      company_name: "Freeda",
      description: "Descriptive line about what your company does.",
      social_icons: {
        url: "",
        alt: "Social Media Icons",
        dimensions: { width: 120, height: 24 },
      },
    },
    items: [],
  },
];
