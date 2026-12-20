import type { ProjectContent } from "../../types";

export default {
  title: "ListenResearch",
  theme: "light",
  tags: ["python"],
  description:
    "Die Python-Pipeline extrahiert Text aus PDFs. Gemini erstellt daraus ein Gespräch für zwei Stimmen, das pydub als MP3 zusammenfügt.",
  source: "https://github.com/sagareddum/ListenResearch",
  sourceLabel: "GitHub",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: "/projects/listenresearch.webp",
        alt: "Vom Fachartikel zum Podcast — ListenResearch",
        expandable: true,
      },
    },
    {
      type: "text",
      props: {
        title: "Vom Fachartikel zum Podcast",
        text: "PyMuPDF extrahiert den Text. Gemini strukturiert die Ergebnisse und schreibt einen Dialog zwischen Alex und Jordan. Die Sprachsynthese gibt beiden eigene Stimmen. Pydub fügt die Beiträge zu einer MP3-Datei zusammen.",
      },
    },
  ],
} satisfies ProjectContent;
