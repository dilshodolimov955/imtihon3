export const up = async (knex) => {
  await knex.schema.createTable("companies", (table) => {
    table.uuid("id").primary();
    table.string("name").notNullable();
    table.text("description");
    table.string("website");
    table.string("location");
    table.string("industry");
    table.integer("size");
    table.timestamp("created_at").defaultTo(knex.fn.now());
    table.timestamp("updated_at").defaultTo(knex.fn.now());
  });
};

export const down = async (knex) => {
  await knex.schema.dropTableIfExists("companies");
};
