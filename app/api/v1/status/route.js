import pg from "pg";

export const dynamic = "force-dynamic";

let pool;

export async function GET() {
  const headers = { "Cache-Control": "no-store" };

  try {
    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL não configurada.");
    }

    if (!pool) {
      pool = new pg.Pool({
        connectionString: process.env.DATABASE_URL,
        connectionTimeoutMillis: 5000,
        statement_timeout: 5000,
      });
      pool.on("error", () => {
        console.error("Uma conexão ociosa com o PostgreSQL foi encerrada.");
      });
    }
    const { rows } = await pool.query(`
      SELECT
        current_setting('server_version') AS version,
        current_setting('max_connections')::integer AS max_connections,
        count(*)::integer AS opened_connections
      FROM pg_stat_activity
      WHERE backend_type = 'client backend'
    `);

    return Response.json(
      {
        updated_at: new Date().toISOString(),
        dependencies: { database: rows[0] },
      },
      { headers },
    );
  } catch {
    return Response.json(
      { error: "Banco de dados indisponível." },
      { status: 503, headers },
    );
  }
}
