import type { ProjectContent } from "../../types";

export default {
  title: "SD Purchases",
  theme: "light",
  tags: ["flutter", "firebase"],
  description:
    "Built an owner-only app that calculates supplier balances from invoices, returns and payments and backs up records daily. Invoice photos and backups stay in the owner’s Google Drive.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: "/projects/sd-purchases.webp",
        alt: "From invoice to balance — SD Purchases",
        expandable: true,
      },
    },
    {
      type: "text",
      props: {
        title: "From invoice to balance",
        text: "These screens show the original SD Stores prototype. The standalone app reads GST QR codes or uses ML Kit to extract printed details on the phone. The owner checks the invoice before saving. Returns and payments reduce the balance, and Google Drive stores invoice photos and daily backups.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: "/projects/purchases-flow.webp",
        alt: "From invoice to balance · Architecture",
        expandable: true,
      },
    },
  ],
} satisfies ProjectContent;
