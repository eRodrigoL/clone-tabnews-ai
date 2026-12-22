export function databaseConfig(env) {
  const databaseUrl = env.DATABASE_URL?.trim();
  if (databaseUrl) {
    const url = new URL(databaseUrl);
    if (
      url.hostname.endsWith(".neon.tech") &&
      !url.searchParams.has("sslmode")
    ) {
      url.searchParams.set("sslmode", "verify-full");
      return { connectionString: url.href, enableChannelBinding: true };
    }

    return { connectionString: databaseUrl, enableChannelBinding: true };
  }

  const { POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_DB } = env;
  if (!POSTGRES_USER || !POSTGRES_PASSWORD || !POSTGRES_DB) {
    throw new Error("Configure DATABASE_URL ou as credenciais POSTGRES_*.");
  }

  return {
    user: POSTGRES_USER,
    password: POSTGRES_PASSWORD,
    database: POSTGRES_DB,
    host: env.POSTGRES_HOST || "127.0.0.1",
    port: env.POSTGRES_PORT || 5432,
  };
}
