"use client";

import Link from "next/link";
import {
  AmazonLogo,
  EbayLogo,
  OttoLogo,
  WooCommerceLogo,
} from "@/components/icons/platform-logos";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const platforms = [
  {
    id: "woocommerce",
    name: "WooCommerce",
    description: "Check WooCommerce product information and validate details",
    logo: <WooCommerceLogo className="h-8 w-8" />,
    color:
      "bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800 hover:bg-purple-100 dark:hover:bg-purple-900/30",
    iconBg: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400",
  },
  {
    id: "ebay",
    name: "eBay",
    description: "Verify eBay listings and product authenticity",
    logo: <EbayLogo className="h-8 w-8" />,
    color:
      "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/30",
    iconBg: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
  },
  {
    id: "amazon",
    name: "Amazon",
    description: "Validate Amazon product listings and reviews",
    logo: <AmazonLogo className="h-8 w-8" />,
    color:
      "bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800 hover:bg-orange-100 dark:hover:bg-orange-900/30",
    iconBg: "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400",
  },
  {
    id: "otto",
    name: "Otto",
    description: "Check Otto marketplace products and specifications",
    logo: <OttoLogo className="h-8 w-8" />,
    color:
      "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 hover:bg-red-100 dark:hover:bg-red-900/30",
    iconBg: "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400",
  },
];

export default function HomePage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="font-bold text-4xl text-foreground tracking-tight sm:text-6xl">
          Welcome to Product Check
        </h1>
        <p className="mt-6 text-lg text-muted-foreground leading-8">
          Check your product information with ease. Choose a platform below to verify and
          validate product details.
        </p>
      </div>

      {/* Platform Cards Section */}
      <div className="mt-16">
        <h2 className="mb-8 text-center font-bold text-2xl text-foreground">
          Select a Platform
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {platforms.map((platform) => (
            <Link
              key={platform.id}
              href={`/platform/${platform.id}`}
              className="group transition-transform hover:scale-105"
            >
              <Card className={`cursor-pointer transition-colors ${platform.color}`}>
                <CardHeader className="pb-4 text-center">
                  <div
                    className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full ${platform.iconBg}`}
                  >
                    {platform.logo}
                  </div>
                  <CardTitle className="text-lg">{platform.name}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <CardDescription className="text-center text-sm">
                    {platform.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="mt-20">
        <h2 className="mb-8 text-center font-bold text-2xl text-foreground">
          What You Can Do
        </h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <span className="text-xl">🔍</span>
            </div>
            <h3 className="mb-2 font-semibold text-lg">Product Validation</h3>
            <p className="text-muted-foreground text-sm">
              Verify product authenticity and check for suspicious listings
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <span className="text-xl">📊</span>
            </div>
            <h3 className="mb-2 font-semibold text-lg">Price Analysis</h3>
            <p className="text-muted-foreground text-sm">
              Compare prices across platforms and track historical data
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <span className="text-xl">⚡</span>
            </div>
            <h3 className="mb-2 font-semibold text-lg">Real-time Updates</h3>
            <p className="text-muted-foreground text-sm">
              Get instant notifications about product changes and availability
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
