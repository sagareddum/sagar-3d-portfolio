import type { ProjectContent } from "../../types";

export default {
  title: "Wise Old Words",
  theme: "light",
  tags: ["html"],
  description: "Created the homepage and privacy policy for a YouTube video uploader.",
  source: "https://github.com/sagareddum/wiseoldwords",
  sourceLabel: "GitHub",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: "/projects/wise-old-words.svg",
        alt: "YouTube uploader website",
      },
    },
  ],
} satisfies ProjectContent;
