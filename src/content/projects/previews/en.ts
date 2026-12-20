import thumbnailAutoPay from "../../../assets/thumbnails/auto-pay.webp";
import thumbnailKaryaSiddhi from "../../../assets/thumbnails/karya-siddhi.webp";
import thumbnailBloomWellness from "../../../assets/thumbnails/bloom-wellness.webp";
import thumbnailHelmetDetection from "../../../assets/thumbnails/helmet-detection.webp";
import thumbnailBillingApp from "../../../assets/thumbnails/billing-app.webp";
import thumbnailPortfolioBuilder from "../../../assets/thumbnails/portfolio-builder.webp";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "Auto-Pay Mandate System",
    slug: "auto-pay",
    thumbnail: thumbnailAutoPay,
    description: "Payments platform in production",
  },
  {
    title: "Karya Siddhi",
    slug: "karya-siddhi",
    thumbnail: thumbnailKaryaSiddhi,
    description: "React Native temple companion app",
  },
  {
    title: "Bloom Wellness",
    slug: "bloom-wellness",
    thumbnail: thumbnailBloomWellness,
    description: "Android wellness companion app",
  },
  {
    title: "Helmet Detection & E-Challan",
    slug: "helmet-detection",
    thumbnail: thumbnailHelmetDetection,
    description: "Real-time AI violation detection",
  },
  {
    title: "Billing Application",
    slug: "billing-app",
    thumbnail: thumbnailBillingApp,
    description: "Retail billing & inventory",
  },
  {
    title: "MyPortfolioBuilder",
    slug: "portfolio-builder",
    thumbnail: thumbnailPortfolioBuilder,
    description: "Portfolio site generator",
  },
  {
    title: "Virtual Try-On",
    slug: "virtual-try-on",
    thumbnail: "/projects/virtual-try-on.webp",
    description: "Live garment previews",
  },
  {
    title: "SD Purchases",
    slug: "sd-purchases",
    thumbnail: "/projects/sd-purchases.webp",
    description: "Supplier invoices and balances",
  },
  {
    title: "SD Stores",
    slug: "sd-stores",
    thumbnail: "/projects/sd-stores.webp",
    description: "Sales and staff across stores",
  },
  {
    title: "RoadLedger",
    slug: "roadledger",
    thumbnail: "/projects/roadledger.webp",
    description: "Shared car expenses",
  },
  {
    title: "ListenResearch",
    slug: "listenresearch",
    thumbnail: "/projects/listenresearch.webp",
    description: "Research papers as podcasts",
  },
  {
    title: "Wise Old Words",
    slug: "wise-old-words",
    thumbnail: "/projects/wise-old-words.webp",
    description: "YouTube uploader website",
  },
] as const satisfies ProjectPreview[];
