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
        src: "/projects/listenresearch.svg",
        alt: "Research papers as podcasts",
      },
    },
  ],
} satisfies ProjectContent;
