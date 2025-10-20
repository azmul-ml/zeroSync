import { createSchema, table, string, number, relationships } from "@rocicorp/zero";

const users = table("users")
  .columns({
    id: number(),
    name: string(),
    phone: string(),
  })
  .primaryKey("id");

const products = table("products")
  .columns({
    id: number(),
    name: string(),
    description: string(),
    price: number(),
    sale_person_id: number(),
  })
  .primaryKey("id");

const productUserRelationship = relationships(products, ({ one }) => ({
  users: one({
    sourceField: ["sale_person_id"],
    destField: ["id"],
    destSchema: users,
  }),
}));

export const schema = createSchema({
  tables: [products, users],
  relationships: [productUserRelationship],
});

export type Schema = typeof schema;
