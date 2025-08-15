"use server";

import xior from "xior";

interface Payload {
  url: string;
  consumerKey: string;
  consumerSecret: string;
  myeAccessToken: string;
  myeLocationId: string;
  myeCompanyId: string;
  myeStoreId: string;
  maxStock: number;
}

async function fetchProducts(url: string, auth: string) {
  const products = await xior.get(`${url}/wp-json/wc/v3/products?page=1&per_page=100`, {
    headers: { Authorization: `Basic ${auth}` },
  });

  return products.data;
}

async function fetchProductVariationsById(url: string, auth: string, id: number) {
  const product = await xior.get(
    `${url}/wp-json/wc/v3/products/${id}/variations?page=1&per_page=100`,
    { headers: { Authorization: `Basic ${auth}` } },
  );

  return product.data;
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

export async function checkWooCommerceProducts(payload: Payload) {
  try {
    const {
      url,
      consumerKey,
      consumerSecret,
      myeStoreId,
      myeLocationId,
      myeAccessToken,
      myeCompanyId,
      maxStock,
    } = payload;

    const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString("base64");

    const products = await fetchProducts(url, auth);
    const variations: unknown[] = [];

    for (const product of products) {
      const productVariations = await fetchProductVariationsById(url, auth, product.id);
      variations.push(...productVariations);
    }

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
        isMapped: !!mapped?.mapping?.local_product,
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
      const variation: any = variations.find(
        (v: any) => v.sku === product?.remoteProductSku,
      );

      return {
        woocommerce: {
          id: variation?.id,
          remoteProductSku: variation?.sku,
          permalink: variation?.permalink,
          stockStatus: variation?.stock_status,
          stockQuantity: variation?.stock_quantity,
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
      emptyWooCommerce: 0,
      failedSku: [] as any[],
      unmappedSku: [] as any[],
      emptyWooCommerceSku: [] as any[],
    };

    // fs.writeFileSync(
    //   "src/app/platform/[id]/_actions/final.json",
    //   JSON.stringify(final, null, 2),
    // );

    const finalData = final
      // .filter((item: any) => item?.woocommerce?.id)
      .map((item: any) => {
        summary.total += 1;
        const { mye, woocommerce } = item;
        if (!woocommerce?.id) {
          summary.emptyWooCommerce += 1;
          summary.emptyWooCommerceSku.push(item?.woocommerce?.remoteProductSku ?? "");
        } else if (!mye.isMapped) {
          summary.unmapped += 1;
          summary.unmappedSku.push(item?.woocommerce?.remoteProductSku ?? "");
        } else {
          let isFailed = false;

          if (mye.stockLevel < woocommerce.stockQuantity) {
            isFailed = true;
          } else if (mye.stockLevel <= 10) {
            isFailed = mye.stockLevel !== woocommerce.stockQuantity + mye.inOpen;
          } else {
            isFailed = woocommerce.stockQuantity !== mye.maxStock;
          }

          if (isFailed) {
            summary.failed += 1;
            summary.failedSku.push(item?.woocommerce?.remoteProductSku ?? "");
          } else {
            summary.success += 1;
          }
        }

        return item;
      });

    // fs.writeFileSync(
    //   "src/app/platform/[id]/_actions/finalData.json",
    //   JSON.stringify(
    //     {
    //       data: finalData,
    //       summary: {
    //         ...summary,
    //         accuracy: ((summary.success / summary.total) * 100).toFixed(2),
    //       },
    //     },
    //     null,
    //     2,
    //   ),
    // );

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
