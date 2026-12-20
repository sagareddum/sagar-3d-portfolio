import type { ProjectContent } from "../../types";

export default {
  title: "RoadLedger",
  theme: "light",
  tags: ["firebase", "android"],
  description:
    "Eine installierbare Web-App für gemeinsam genutzte Autos. Fahrer erfassen Fahrten, teilen Kosten und gleichen offene Beträge aus. Das Repository enthält die veröffentlichte App.",
  source: "https://github.com/sagareddum/roadledger",
  sourceLabel: "GitHub",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: "/projects/roadledger.svg",
        alt: "Gemeinsame Autokosten",
      },
    },
  ],
  live: "https://sagareddum.github.io/roadledger/",
} satisfies ProjectContent;
