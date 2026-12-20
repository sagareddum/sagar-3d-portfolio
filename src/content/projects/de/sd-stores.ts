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
        src: "/projects/sd-stores.webp",
        alt: "Vom Verkauf zur Abrechnung — SD Stores",
        expandable: true,
      },
    },
    {
      type: "text",
      props: {
        title: "Vom Verkauf zur Abrechnung",
        text: "Der Prototyp zeigt Beispieldaten. Mitarbeitende erfassen Verkäufe pro Kasse. Die Filialleitung prüft die Summen und schließt den Tag ab. Cloud Functions berechnen Boni, die der Inhaber für alle Filialen prüft.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: "/projects/stores-flow.webp",
        alt: "Vom Verkauf zur Abrechnung · Architektur",
        expandable: true,
      },
    },
  ],
} satisfies ProjectContent;
