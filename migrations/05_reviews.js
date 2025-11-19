export const up = async (knex) => {
  await knex.schema.createTable("reviews", (table) => {
    table.uuid("id").primary();
    table.uuid("company_id").references("id").inTable("companies").onDelete("CASCADE");
    table.uuid("user_id").references("id").inTable("users").onDelete("CASCADE");
    table.integer("rating").notNullable();
    table.text("comment");
    table.enu("status", ["approved", "pending", "rejected"]).defaultTo("pending");
    table.timestamp("created_at").defaultTo(knex.fn.now());
    table.timestamp("updated_at").defaultTo(knex.fn.now());
  });
};

export const down = async (knex) => {
  await knex.schema.dropTableIfExists("reviews");
};
