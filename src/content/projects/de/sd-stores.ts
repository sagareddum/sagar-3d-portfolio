import type { ProjectContent } from "../../types";

export default {
  title: "SD Stores",
  theme: "light",
  tags: ["flutter", "firebase", "typescript"],
  description:
    'Die Flutter-App erfasst Verkäufe und verwaltet Personal über mehrere Filialen hinweg. Cloud Functions prüfen Finanzdaten auf dem Server. Frühere Versionen nutzten Kotlin und Expo.<br/><br/>GitHub · <a href="https://github.com/sagareddum/SDMensWear">Android ↗</a>',
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: "/projects/sd-stores.svg",
        alt: "Verkauf und Personal in mehreren Filialen",
      },
    },
  ],
} satisfies ProjectContent;
