import type { ProjectContent } from "../../types";

export default {
  title: "Wise Old Words",
  theme: "light",
  tags: ["html"],
  description:
    "Die Website stellt den YouTube-Uploader Wise Old Words vor und stellt seine Datenschutzerklärung bereit.",
  source: "https://github.com/sagareddum/wiseoldwords",
  sourceLabel: "GitHub",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: "/projects/wise-old-words.webp",
        alt: "So funktioniert die Veröffentlichung — Wise Old Words",
        expandable: true,
      },
    },
    {
      type: "text",
      props: {
        title: "So funktioniert die Veröffentlichung",
        text: "Die öffentlichen Seiten erklären die Zugriffsrechte des privaten Uploaders. Der Inhaber meldet sich bei Google an und autorisiert einen Kanal. Über die YouTube Data API veröffentlicht er Shorts und verwaltet Playlists.",
      },
    },
  ],
} satisfies ProjectContent;
