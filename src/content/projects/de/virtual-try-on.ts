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
        src: "/projects/virtual-try-on.svg",
        alt: "Virtuelle Anprobe per Webcam",
      },
    },
  ],
} satisfies ProjectContent;
