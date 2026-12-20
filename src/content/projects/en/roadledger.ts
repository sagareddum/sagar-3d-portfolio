import type { ProjectContent } from "../../types";

export default {
  title: "RoadLedger",
  theme: "light",
  tags: ["firebase", "android"],
  description:
    "Built an installable app for people who share a car to log trips, split expenses and settle balances. The public repository contains the deployed app only.",
  source: "https://github.com/sagareddum/roadledger",
  sourceLabel: "GitHub",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: "/projects/roadledger.webp",
        alt: "Splitting a trip — RoadLedger",
        expandable: true,
      },
    },
    {
      type: "text",
      props: {
        title: "Splitting a trip",
        text: "In this example, Asha spends ₹1,800 on fuel and Ravi pays ₹600 in tolls. An equal split comes to ₹1,200 each, so Ravi pays Asha ₹600. Only signed-in owners can see the shared records in Firebase.",
      },
    },
  ],
  live: "https://sagareddum.github.io/roadledger/",
} satisfies ProjectContent;
