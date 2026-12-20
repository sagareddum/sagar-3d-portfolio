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
        src: "/projects/roadledger.webp",
        alt: "Fahrtkosten teilen — RoadLedger",
        expandable: true,
      },
    },
    {
      type: "text",
      props: {
        title: "Fahrtkosten teilen",
        text: "Im Beispiel zahlt Asha ₹1.800 für Kraftstoff und Ravi ₹600 für Maut. Bei gleichen Anteilen von je ₹1.200 zahlt Ravi noch ₹600 an Asha. Nur angemeldete Eigentümer sehen die Daten in Firebase.",
      },
    },
  ],
  live: "https://sagareddum.github.io/roadledger/",
} satisfies ProjectContent;
