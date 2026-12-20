import type { ProjectContent } from "../../types";

export default {
  title: "Virtual Try-On",
  theme: "light",
  tags: ["python"],
  description:
    "Ein virtueller Spiegel zeigt mit JoyAI-Video-Edit, wie ein ausgewähltes Kleidungsstück im laufenden Webcam-Bild aussieht.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: "/projects/virtual-try-on.webp",
        alt: "So funktioniert der Spiegel — Virtual Try-On",
        expandable: true,
      },
    },
    {
      type: "text",
      props: {
        title: "So funktioniert der Spiegel",
        text: "YuNet prüft die Gesichtsposition und YOLO zählt Personen im Bild. Nach dem ersten Bild verarbeitet JoyAI jeweils acht Bilder mit dem ausgewählten Kleidungsstück und einer festen Anweisung. Das Bildpaar ist eine KI-generierte Illustration des Ablaufs.",
      },
    },
  ],
} satisfies ProjectContent;
