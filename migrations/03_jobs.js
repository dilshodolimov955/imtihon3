export const up = async (knex) => {
  await knex.schema.createTable("jobs", (table) => {
    table.uuid("id").primary();
    table.string("title").notNullable();
    table.text("description");
    table.uuid("company_id").references("id").inTable("companies").onDelete("CASCADE");
    table.string("location");
    table.jsonb("salary_range");
    table.enu("employment_type", ["full_time", "part_time", "contract", "temporary", "internship"]);
    table.jsonb("requirements");
    table.enu("status", ["open", "closed"]).defaultTo("open");
    table.uuid("posted_by").references("id").inTable("users").onDelete("SET NULL");
    table.timestamp("created_at").defaultTo(knex.fn.now());
    table.timestamp("updated_at").defaultTo(knex.fn.now());
  });
};

export const down = async (knex) => {
  await knex.schema.dropTableIfExists("jobs");
};
