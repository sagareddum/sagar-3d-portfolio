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
        src: "/projects/sd-stores.webp",
        alt: "From a sale to payroll — SD Stores",
        expandable: true,
      },
    },
    {
      type: "text",
      props: {
        title: "From a sale to payroll",
        text: "The prototype shows a typical day with sample figures. Workers log sales against a counter. Managers review totals and close the store. Cloud Functions calculate bonuses, and the owner reviews the weekly payouts across stores.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: "/projects/stores-flow.webp",
        alt: "From a sale to payroll · Architecture",
        expandable: true,
      },
    },
  ],
} satisfies ProjectContent;
