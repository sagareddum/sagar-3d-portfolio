import type { ProjectContent } from "../../types";

export default {
  title: "SD Purchases",
  theme: "light",
  tags: ["flutter", "firebase"],
  description:
    "Die App berechnet offene Beträge aus Lieferantenrechnungen, Retouren und Zahlungen. Nur der Inhaber hat Zugriff. Tägliche Sicherungen liegen in Google Drive.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: "/projects/sd-purchases.svg",
        alt: "Rechnungen und offene Beträge",
      },
    },
  ],
} satisfies ProjectContent;
