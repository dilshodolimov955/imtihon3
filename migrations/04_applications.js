export const up = async (knex) => {
  await knex.schema.createTable("applications", (table) => {
    table.uuid("id").primary();
    table.uuid("job_id").references("id").inTable("jobs").onDelete("CASCADE");
    table.uuid("user_id").references("id").inTable("users").onDelete("CASCADE");
    table.string("resume_url");
    table.text("cover_letter");
    table.enu("status", ["submitted", "reviewed", "interviewing", "hired", "rejected"]).defaultTo("submitted");
    table.timestamp("created_at").defaultTo(knex.fn.now());
    table.timestamp("updated_at").defaultTo(knex.fn.now());
  });
};

export const down = async (knex) => {
  await knex.schema.dropTableIfExists("applications");
};
