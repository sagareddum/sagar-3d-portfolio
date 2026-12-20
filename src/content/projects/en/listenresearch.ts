import type { ProjectContent } from "../../types";

export default {
  title: "ListenResearch",
  theme: "light",
  tags: ["python"],
  description:
    "Converted research PDFs into two-host podcasts by generating dialogue and combining distinct voices into one MP3.",
  source: "https://github.com/sagareddum/ListenResearch",
  sourceLabel: "GitHub",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: "/projects/listenresearch.webp",
        alt: "From paper to podcast — ListenResearch",
        expandable: true,
      },
    },
    {
      type: "text",
      props: {
        title: "From paper to podcast",
        text: "PyMuPDF extracts the paper’s text. Gemini outlines the findings and writes a dialogue between Alex and Jordan. Speech synthesis gives each host a distinct voice, and pydub combines their turns into an MP3. The sample exchange shows how the hosts explain attention.",
      },
    },
  ],
} satisfies ProjectContent;
