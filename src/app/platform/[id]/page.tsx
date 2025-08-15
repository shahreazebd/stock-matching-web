"use client";

import { ArrowLeft, Search, Shield, TrendingUp } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AmazonLogo,
  EbayLogo,
  OttoLogo,
  WooCommerceLogo,
} from "@/components/icons/platform-logos";
import { EbayWrapper } from "./_components/ebay/ebay-wrapper";
import { WooCommerceWrapper } from "./_components/woocommerce/woocommerce-wrapper";

const platformData = {
  woocommerce: {
    name: "WooCommerce",
    description: "WordPress-based e-commerce platform for online stores",
    logo: <WooCommerceLogo className="h-16 w-16 text-purple-600" />,
    color: "purple",
    features: [
      "Product validation and verification",
      "Store health check",
      "Plugin compatibility analysis",
      "Security audit",
    ],
    stats: {
      users: "5M+",
      stores: "3.8M+",
      countries: "180+",
    },
    tools: [
      {
        title: "Product Validator",
        description: "Validate product information and check for inconsistencies",
        icon: <Shield className="h-5 w-5" />,
      },
      {
        title: "Store Analytics",
        description: "Analyze store performance and identify optimization opportunities",
        icon: <TrendingUp className="h-5 w-5" />,
      },
      {
        title: "Product Search",
        description: "Search and compare products across WooCommerce stores",
        icon: <Search className="h-5 w-5" />,
      },
    ],
  },
  ebay: {
    name: "eBay",
    description: "Global online marketplace for buying and selling",
    logo: <EbayLogo className="h-16 w-16 text-blue-600" />,
    color: "blue",
    features: [
      "Listing authenticity verification",
      "Price history tracking",
      "Seller reputation analysis",
      "Bid pattern detection",
    ],
    stats: {
      users: "182M+",
      listings: "1.3B+",
      countries: "190+",
    },
    tools: [
      {
        title: "Listing Checker",
        description: "Verify listing authenticity and detect suspicious patterns",
        icon: <Shield className="h-5 w-5" />,
      },
      {
        title: "Price Tracker",
        description: "Track price history and market trends",
        icon: <TrendingUp className="h-5 w-5" />,
      },
      {
        title: "Product Finder",
        description: "Find and compare products across eBay listings",
        icon: <Search className="h-5 w-5" />,
      },
    ],
  },
  amazon: {
    name: "Amazon",
    description: "World's largest online marketplace and cloud computing platform",
    logo: <AmazonLogo className="h-16 w-16 text-orange-600" />,
    color: "orange",
    features: [
      "Product review analysis",
      "Seller verification",
      "Price monitoring",
      "Inventory tracking",
    ],
    stats: {
      users: "300M+",
      products: "350M+",
      countries: "20+",
    },
    tools: [
      {
        title: "Review Analyzer",
        description: "Analyze product reviews for authenticity and patterns",
        icon: <Shield className="h-5 w-5" />,
      },
      {
        title: "Price Monitor",
        description: "Monitor price changes and get alerts",
        icon: <TrendingUp className="h-5 w-5" />,
      },
      {
        title: "Product Search",
        description: "Advanced product search with filtering options",
        icon: <Search className="h-5 w-5" />,
      },
    ],
  },
  otto: {
    name: "Otto",
    description: "German e-commerce and technology company",
    logo: <OttoLogo className="h-16 w-16 text-red-600 dark:text-red-400" />,
    color: "red",
    features: [
      "Product specification validation",
      "German market analysis",
      "Local pricing insights",
      "Availability tracking",
    ],
    stats: {
      users: "10M+",
      products: "7M+",
      partners: "7,000+",
    },
    tools: [
      {
        title: "Spec Validator",
        description: "Validate product specifications and technical details",
        icon: <Shield className="h-5 w-5" />,
      },
      {
        title: "Market Insights",
        description: "German market trends and pricing analysis",
        icon: <TrendingUp className="h-5 w-5" />,
      },
      {
        title: "Product Catalog",
        description: "Browse and search Otto's extensive product catalog",
        icon: <Search className="h-5 w-5" />,
      },
    ],
  },
};

interface PlatformPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function PlatformPage({ params }: PlatformPageProps) {
  const param = await params;

  const platform = platformData[param.id as keyof typeof platformData];

  if (!platform) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-medium text-muted-foreground text-sm hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to platforms
        </Link>
      </div>

      {/* Getting Started */}
      {platform.name === "WooCommerce" ? (
        <WooCommerceWrapper />
      ) : platform.name === "eBay" ? (
        <EbayWrapper />
      ) : null}
    </div>
  );
}
