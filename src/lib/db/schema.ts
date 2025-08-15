import { createId } from "@paralleldrive/cuid2";
import { relations } from "drizzle-orm";
import { integer, pgEnum, pgTable, text, timestamp } from "drizzle-orm/pg-core";

// Enum for marketplaces
export const marketplaceEnum = pgEnum("marketplace", [
  "WOOCOMMERCE",
  "EBAY",
  "AMAZON",
  "OTTO",
]);

/**
 * Marketplace Table
 */
export const marketplaces = pgTable("marketplaces", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => createId()),
  name: marketplaceEnum("name").notNull().unique(),
  description: text("description"),
  image: text("image").notNull(),
  accuracy: integer("accuracy").default(0),
  totalTest: integer("totalTest").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
});

/**
 * Store Table
 */
export const stores = pgTable("stores", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => createId()),
  marketplaceId: text("marketplaceId")
    .notNull()
    .references(() => marketplaces.id, { onDelete: "cascade" }),
  externalStoreId: text("externalStoreId").notNull(),
  locationId: text("locationId").notNull(),
  companyId: text("companyId").notNull(),
  name: text("name").notNull(),
  accuracy: integer("accuracy").default(0),
  totalTest: integer("totalTest").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
});

/**
 * Record Table
 */
export const stockRecords = pgTable("stockRecords", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => createId()),
  marketplaceId: text("marketplaceId")
    .notNull()
    .references(() => marketplaces.id, { onDelete: "cascade" }),
  storeId: text("storeId")
    .notNull()
    .references(() => stores.id, { onDelete: "cascade" }),
  accuracy: integer("accuracy").default(0),
  total: integer("total").default(0),
  success: integer("success").default(0),
  failed: integer("failed").default(0),
  unmapped: integer("unmapped").default(0),
  failedSKU: text("failedSku").array().default([]),
  unmappedSKU: text("unmappedSku").array().default([]),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
});

/**
 * Relations
 */
export const marketplaceRelations = relations(marketplaces, ({ many }) => ({
  stores: many(stores),
  stockRecords: many(stockRecords),
}));

export const storeRelations = relations(stores, ({ one, many }) => ({
  marketplace: one(marketplaces, {
    fields: [stores.marketplaceId],
    references: [marketplaces.id],
  }),
  stockRecords: many(stockRecords),
}));

export const recordRelations = relations(stockRecords, ({ one }) => ({
  marketplace: one(marketplaces, {
    fields: [stockRecords.marketplaceId],
    references: [marketplaces.id],
  }),
  store: one(stores, {
    fields: [stockRecords.storeId],
    references: [stores.id],
  }),
}));

/**
 * Types
 */
export type Marketplace = typeof marketplaces.$inferSelect;
export type NewMarketplace = typeof marketplaces.$inferInsert;
export type Store = typeof stores.$inferSelect;
export type NewStore = typeof stores.$inferInsert;
export type StockRecords = typeof stockRecords.$inferSelect;
export type NewStockRecord = typeof stockRecords.$inferInsert;
