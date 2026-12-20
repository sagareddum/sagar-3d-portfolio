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
        src: "/projects/roadledger.svg",
        alt: "Shared car expenses",
      },
    },
  ],
  live: "https://sagareddum.github.io/roadledger/",
} satisfies ProjectContent;
