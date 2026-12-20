import type { ProjectContent } from "../../types";

export default {
  title: "Virtual Try-On",
  theme: "light",
  tags: ["python"],
  description: "The virtual mirror uses JoyAI-Video-Edit to preview a selected garment on a live webcam feed.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: "/projects/virtual-try-on.svg",
        alt: "Live garment previews",
      },
    },
  ],
} satisfies ProjectContent;
