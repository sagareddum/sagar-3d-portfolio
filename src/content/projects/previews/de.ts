import thumbnailAutoPay from "../../../assets/thumbnails/auto-pay.webp";
import thumbnailKaryaSiddhi from "../../../assets/thumbnails/karya-siddhi.webp";
import thumbnailBloomWellness from "../../../assets/thumbnails/bloom-wellness.webp";
import thumbnailHelmetDetection from "../../../assets/thumbnails/helmet-detection.webp";
import thumbnailBillingApp from "../../../assets/thumbnails/billing-app.webp";
import thumbnailPortfolioBuilder from "../../../assets/thumbnails/portfolio-builder.webp";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "Auto-Pay-Mandates-System",
    slug: "auto-pay",
    thumbnail: thumbnailAutoPay,
    description: "Zahlungsplattform in Produktion",
  },
  {
    title: "Karya Siddhi",
    slug: "karya-siddhi",
    thumbnail: thumbnailKaryaSiddhi,
    description: "Tempel-Begleit-App mit React Native",
  },
  {
    title: "Bloom Wellness",
    slug: "bloom-wellness",
    thumbnail: thumbnailBloomWellness,
    description: "Android Wellness-App",
  },
  {
    title: "Helmet Detection & E-Challan",
    slug: "helmet-detection",
    thumbnail: thumbnailHelmetDetection,
    description: "KI-Verstoß-Erkennung in Echtzeit",
  },
  {
    title: "Billing-Anwendung",
    slug: "billing-app",
    thumbnail: thumbnailBillingApp,
    description: "Retail-Abrechnung & Inventar",
  },
  {
    title: "MyPortfolioBuilder",
    slug: "portfolio-builder",
    thumbnail: thumbnailPortfolioBuilder,
    description: "Portfolio-Website-Generator",
  },
  {
    title: "Virtual Try-On",
    slug: "virtual-try-on",
    thumbnail: "/projects/virtual-try-on.webp",
    description: "Virtuelle Anprobe per Webcam",
  },
  {
    title: "SD Purchases",
    slug: "sd-purchases",
    thumbnail: "/projects/sd-purchases.webp",
    description: "Rechnungen und offene Beträge",
  },
  {
    title: "SD Stores",
    slug: "sd-stores",
    thumbnail: "/projects/sd-stores.webp",
    description: "Verkauf und Personal in mehreren Filialen",
  },
  {
    title: "RoadLedger",
    slug: "roadledger",
    thumbnail: "/projects/roadledger.webp",
    description: "Gemeinsame Autokosten",
  },
  {
    title: "ListenResearch",
    slug: "listenresearch",
    thumbnail: "/projects/listenresearch.webp",
    description: "Fachartikel als Podcasts",
  },
  {
    title: "Wise Old Words",
    slug: "wise-old-words",
    thumbnail: "/projects/wise-old-words.webp",
    description: "Website für einen YouTube-Uploader",
  },
] as const satisfies ProjectPreview[];
