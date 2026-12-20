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
        src: "/projects/sd-purchases.webp",
        alt: "Von der Rechnung zum Saldo — SD Purchases",
        expandable: true,
      },
    },
    {
      type: "text",
      props: {
        title: "Von der Rechnung zum Saldo",
        text: "Die Ansichten stammen aus dem ursprünglichen SD-Stores-Prototyp. Die eigenständige App liest GST-QR-Codes oder erkennt gedruckte Daten mit ML Kit auf dem Gerät. Der Inhaber prüft die Rechnung. Retouren und Zahlungen reduzieren den Saldo. Fotos und tägliche Sicherungen liegen in Google Drive.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: "/projects/purchases-flow.webp",
        alt: "Von der Rechnung zum Saldo · Architektur",
        expandable: true,
      },
    },
  ],
} satisfies ProjectContent;
