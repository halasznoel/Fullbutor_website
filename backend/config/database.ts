import type { Core } from "@strapi/strapi";

export default ({
  env,
}: Core.Config.Shared.ConfigParams): Core.Config.Database => ({
  connection: {
    client: "postgres",
    connection: {
      connectionString: env("DATABASE_URL"),
      ssl: {
        rejectUnauthorized: false,
      },
    },
    pool: {
      min: env.int("DATABASE_POOL_MIN", 0),
      max: env.int("DATABASE_POOL_MAX", 10),
    },
  },
});
