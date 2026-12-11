// Content for the home page FeatureAccordion.
// Each item: { id, label, bulletPointList, content: [{ title, description }] }
// - bulletPointList: true  -> description is an array of strings rendered as a list
// - bulletPointList: false -> description is a plain string
// TODO: replace placeholder copy with the real cabin details (or move to Strapi).
export const featureItems = [
  {
    id: "sleeping",
    label: "Sleeping Arrangements",
    bulletPointList: false,
    content: [
      { title: "Primary Suite", description: "King bed with private en-suite bath and mountain views." },
      { title: "Guest Bedroom", description: "Queen bed with access to a shared full bath." },
      { title: "Loft", description: "Two twin beds, perfect for kids or extra guests." },
    ],
  },
  {
    id: "amenities",
    label: "Amenities",
    bulletPointList: true,
    content: [
      { title: "Kitchen", description: ["Fully equipped kitchen", "Coffee maker", "Dishwasher", "Cookware & utensils"] },
      { title: "Entertainment", description: ["Smart TVs", "High-speed Wi-Fi", "Board games", "Game room"] },
      { title: "Comfort", description: ["Central heat & A/C", "Washer & dryer", "Fresh linens & towels"] },
    ],
  },
  {
    id: "outdoors",
    label: "Outdoor Living",
    bulletPointList: true,
    content: [
      { title: "Deck", description: ["Hot tub", "Fire pit", "Outdoor dining", "Rocking chairs"] },
      { title: "Surroundings", description: ["Private hilltop setting", "Wooded views", "Stargazing"] },
    ],
  },
  {
    id: "location",
    label: "Location",
    bulletPointList: false,
    content: [
      { title: "Setting", description: "Tucked away on the peaceful side of the Smokies for total privacy." },
      { title: "Nearby", description: "A short drive to hiking trails, dining, shopping and attractions." },
    ],
  },
]
