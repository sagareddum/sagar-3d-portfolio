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
        src: "/projects/virtual-try-on.webp",
        alt: "How the mirror works — Virtual Try-On",
        expandable: true,
      },
    },
    {
      type: "text",
      props: {
        title: "How the mirror works",
        text: "YuNet checks face position and YOLO counts people in view. After the first frame, JoyAI processes eight frames at a time using the selected garment and a fixed prompt. The comparison above is an AI-generated illustration of the workflow, not a recorded model result.",
      },
    },
  ],
} satisfies ProjectContent;
