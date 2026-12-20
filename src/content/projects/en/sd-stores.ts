import type { ProjectContent } from "../../types";

export default {
  title: "SD Stores",
  theme: "light",
  tags: ["flutter", "firebase", "typescript"],
  description:
    'The Flutter register tracks sales and staff across menswear stores. TypeScript Cloud Functions validate financial operations on the server. Earlier versions used Kotlin on Android and Expo with Supabase.<br/><br/>GitHub · <a href="https://github.com/sagareddum/SDMensWear">Android ↗</a>',
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: "/projects/sd-stores.svg",
        alt: "Sales and staff across stores",
      },
    },
  ],
} satisfies ProjectContent;
