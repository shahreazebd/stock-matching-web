export interface EbayProductData {
  ebay: {
    id: number;
    remoteProductSku: string;
    name: string;
    stockQuantity: number;
  };
  mye: {
    localProductId: number;
    inOpen: number;
    maxStock: number;
    pendingQuantity: number;
    stockLevel: number;
    remoteProductId: number;
    remoteProductSku: string;
  };
}
