"use client";

import { Loader } from "lucide-react";
import { useState } from "react";
import type { Summary } from "@/types/common";
import type { EbayProductData } from "@/types/ebay";
import { EbayProductCheckForm } from "./ebay-product-check-form";
import { EbayTable } from "./ebay-table";

export function EbayWrapper() {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<EbayProductData[]>([]);
  const [summary, setSummary] = useState<Summary | undefined>(undefined);

  return (
    <div className="space-y-8">
      <EbayProductCheckForm
        isLoading={isLoading}
        setIsLoading={setIsLoading}
        setData={setData}
        setSummary={setSummary}
      />

      {isLoading ? (
        <div className="flex justify-center">
          <Loader className="animate-spin" />
        </div>
      ) : (
        <EbayTable summary={summary} data={data} />
      )}
    </div>
  );
}
