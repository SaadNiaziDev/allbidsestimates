export const guides = [
  {
    slug: "what-is-construction-estimating",
    title: "What Is Construction Estimating?",
    icon: "assignment",
    short:
      "A beginner-friendly guide to construction estimating, what it includes, and how the process works step by step.",
    heroHeading: "What Is Construction Estimating?",
    heroSubheading:
      "A complete beginner’s guide to predicting project costs before construction begins.",
    paragraphs: [
      "Construction estimating is the process of predicting the cost of building a structure—like drawing a financial blueprint for the entire project, including materials, labor, equipment, and everything in between.",
      "It helps contractors avoid budget overruns, build trust with clients, and choose the right next steps with clearer numbers earlier in the project lifecycle.",
    ],
    bulletsHeading: "Core Components",
    bullets: [
      "Direct costs and indirect costs",
      "Contingency and profit margins",
      "Preliminary estimates, detailed estimates, and quantity takeoffs",
    ],
  },
  {
    slug: "construction-cost-estimating-tips",
    title: "Construction Cost Estimating Tips (2025)",
    icon: "tips_and_updates",
    short:
      "Modern cost estimating tips—what to include, common estimation methods, and how to reduce risk in a fast-changing market.",
    heroHeading: "Construction Cost Estimating Tips",
    heroSubheading:
      "How to estimate construction costs accurately in 2025 (and avoid overruns).",
    paragraphs: [
      "In 2025, even promising projects can be derailed by cost overruns—because labor availability and material prices can change quickly. Accurate cost estimation is necessary, not optional.",
      "This guide breaks down estimating types, key components (labor, materials, equipment, overhead), and best practices for producing clear, defensible numbers.",
    ],
    bulletsHeading: "Key Components",
    bullets: [
      "Labor costs, including taxes, insurance, and benefits",
      "Material costs and delivery charges",
      "Equipment costs, overhead, profit, and contingency allowances",
    ],
  },
]

export const guidesBySlug = guides.reduce((acc, g) => {
  if (g && g.slug) acc[g.slug] = g
  return acc
}, {})

