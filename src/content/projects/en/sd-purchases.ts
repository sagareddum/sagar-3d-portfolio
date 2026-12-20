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
        src: "/projects/sd-purchases.svg",
        alt: "Supplier invoices and balances",
      },
    },
  ],
} satisfies ProjectContent;
