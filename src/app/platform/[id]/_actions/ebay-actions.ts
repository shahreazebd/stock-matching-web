"use server";

import xior from "xior";

interface Payload {
  myeAccessToken: string;
  myeLocationId: string;
  myeCompanyId: string;
  myeStoreId: string;
  maxStock: number;
}

async function fetchProducts(storeId: string) {
  const products = await xior.get(
    `https://api.manageyourecommerce.com/ebay/api/v1/products/fetch-ebay?channel_uid=${storeId}`,
  );

  return products.data?.data;
}

async function getMyeProducts(company: string, location: string, token: string) {
  const url = `https://api.manageyourecommerce.com/miams/api/v1/stock/get-all-stock/${company}/${location}/?page_size=5000&page=1`;

  const response = await xior.get(url, { headers: { Authorization: `Bearer ${token}` } });

  return response.data?.data;
}

async function getMyeMappedProducts(company: string, storeId: string, token: string) {
  const url = `https://api.manageyourecommerce.com/miams/api/v1/mapping/mapped-product/${company}/${storeId}/`;

  const response = await xior.get(url, { headers: { Authorization: `Bearer ${token}` } });

  return response.data?.data;
}

export async function checkEbayProducts(payload: Payload) {
  try {
    const { myeStoreId, myeLocationId, myeAccessToken, myeCompanyId, maxStock } = payload;

    const ebayProducts = await fetchProducts(myeStoreId);

    const myeProducts = await getMyeProducts(myeCompanyId, myeLocationId, myeAccessToken);
    const myeMappedProducts = await getMyeMappedProducts(
      myeCompanyId,
      myeStoreId,
      myeAccessToken,
    );

    const productWithInventory = myeMappedProducts.map((mapped: any) => {
      const mappedProduct = myeProducts.find(
        (product: any) =>
          product.local_product.local_product_id === mapped?.mapping?.local_product,
      );

      return {
        localProductId: mappedProduct?.local_product?.local_product_id,
        localProductName: mappedProduct?.local_product?.local_product_name,
        localProductSku: mappedProduct?.local_product?.local_product_sku,
        inOpen: mappedProduct?.in_open || 0,
        stockLevel: mappedProduct?.stock_level || 0,
        maxStock,
        pendingQuantity: mappedProduct?.pending_quantity || 0,
        remoteProductId: +mapped?.remote_product_id,
        remoteProductSku: mapped?.remote_product_sku,
      };
    });

    const final = productWithInventory.map((product: any) => {
      const ebay: any = ebayProducts.find(
        (v: any) => v.sku === product?.remoteProductSku,
      );
      // const { id, sku, permalink, stock_status, stock_quantity } = variation;
      return {
        ebay: {
          id: ebay?.id,
          remoteProductSku: ebay?.sku,
          name: ebay?.name,
          stockQuantity: ebay?.quantity,
        },
        mye: product,
      };
    });

    const summary = {
      accuracy: "0",
      success: 0,
      total: 0,
      failed: 0,
      unmapped: 0,
      failedSku: [] as any[],
      unmappedSku: [] as any[],
    };

    const finalData = final
      .filter((item: any) => item?.ebay?.id)
      .map((item: any) => {
        summary.total += 1;
        const { mye, ebay } = item;

        if (mye?.maxStock) {
          let isFailed = false;

          if (mye.stockLevel < ebay.stockQuantity) {
            isFailed = true;
          } else if (mye.stockLevel <= 10) {
            isFailed = mye.stockLevel !== ebay.stockQuantity + mye.inOpen;
          } else {
            isFailed = ebay.stockQuantity !== mye.maxStock;
          }

          if (isFailed) {
            summary.failed += 1;
            summary.failedSku.push(item?.ebay?.remoteProductSku ?? "");
          } else {
            summary.success += 1;
          }
        } else {
          summary.unmapped += 1;
          summary.unmappedSku.push(item?.ebay?.remoteProductSku ?? "");
        }

        return item;
      });

    // fs.writeFileSync("src/app/platform/[id]/_actions/finalData.json", JSON.stringify(finalData, null, 2));

    return {
      success: true,
      message: "Products checked successfully",
      data: finalData,
      summary: {
        ...summary,
        accuracy: ((summary.success / summary.total) * 100).toFixed(2),
      },
    };
  } catch (error) {
    console.error("Error checking products:", error);
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "An error occurred while checking products",
    };
  }
}
