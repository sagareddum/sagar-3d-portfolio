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
        src: "/projects/wise-old-words.webp",
        alt: "How publishing works — Wise Old Words",
        expandable: true,
      },
    },
    {
      type: "text",
      props: {
        title: "How publishing works",
        text: "The public pages explain what the private uploader can access. The owner signs in with Google and authorizes a channel. The uploader uses the YouTube Data API to publish Shorts and organize playlists.",
      },
    },
  ],
} satisfies ProjectContent;
