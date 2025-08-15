import fs from "node:fs";
import xior from "xior";

export async function init() {
  try {
    // const { consumerKey, consumerSecret, myeStoreId, myeLocationId } = body;
    const consumerKey = "ck_db350e2923d1628cd82e53dfab7310e44944127a";
    const consumerSecret = "cs_50b31b6c9c3eec7e03bd290fa3f82de95d53616d";

    const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString("base64");

    async function fetchProducts() {
      const products = await xior.get(
        "https://www.afsfashion.co.uk/wp-json/wc/v3/products?page=1&per_page=100",
        {
          headers: {
            Authorization: `Basic ${auth}`,
          },
          timeout: 300000, // 5 minutes timeout
        },
      );

      return products.data;
    }

    async function fetchProductVariationsById(id: number) {
      const product = await xior.get(
        `https://www.afsfashion.co.uk/wp-json/wc/v3/products/${id}/variations?page=1&per_page=100`,
        {
          headers: {
            Authorization: `Basic ${auth}`,
          },
          timeout: 300000, // 5 minutes timeout
        },
      );

      return product.data;
    }

    const products = await fetchProducts();
    const variations: unknown[] = [];

    for (const product of products) {
      const productVariations = await fetchProductVariationsById(product.id);
      variations.push(...productVariations);
    }

    // Save the variations to a file
    const filePath = "variationsNew.json";
    fs.writeFileSync(filePath, JSON.stringify(variations, null, 2));
  } catch (error) {
    console.log("Error checking products:", error);
  }
}

init();