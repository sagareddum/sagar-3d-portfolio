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
        src: "/projects/listenresearch.svg",
        alt: "Fachartikel als Podcasts",
      },
    },
  ],
} satisfies ProjectContent;
