import pg from "pg";
import { expect, inject, test } from "vitest";

const origin = inject("origin");

function request(path) {
  return fetch(new URL(path, origin), {
    redirect: "manual",
    signal: AbortSignal.timeout(20000),
  });
}

test("consulta a rota de status", async () => {
  const response = await request("/api/v1/status");
  await response.body?.cancel();
}, 25000);

test("a home retorna 200 e exibe a mensagem de construção", async () => {
  const response = await request("/");
  const html = await response.text();
  const heading = html.match(/<h1\b[^>]*>(.*?)<\/h1>/s)?.[1];

  expect(response.status).toBe(200);
  expect(heading?.replace(/<[^>]*>/g, "").trim()).toBe("Em construção");
}, 25000);

test("uma rota inexistente retorna 404", async () => {
  const response = await request("/rota-inexistente-teste-vitest");
  await response.body?.cancel();

  expect(response.status).toBe(404);
}, 25000);

test("a rota de status retorna o horário atual e os dados do PostgreSQL", async () => {
  const client = new pg.Client({
    connectionString: inject("databaseUrl"),
    connectionTimeoutMillis: 5000,
    statement_timeout: 5000,
  });

  try {
    await client.connect();
    const startedAt = Date.now();
    const response = await request("/api/v1/status");
    const { updated_at, dependencies } = await response.json();
    const finishedAt = Date.now();

    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(Date.parse(updated_at)).toBeGreaterThanOrEqual(startedAt);
    expect(Date.parse(updated_at)).toBeLessThanOrEqual(finishedAt);

    const version = await client.query("SHOW server_version");
    const maximum = await client.query("SHOW max_connections");
    const connections = await client.query(
      "SELECT sum(numbackends)::integer AS total FROM pg_stat_database",
    );

    expect(dependencies.database).toEqual({
      version: version.rows[0].server_version,
      max_connections: Number(maximum.rows[0].max_connections),
      opened_connections: connections.rows[0].total,
    });
  } finally {
    await client.end();
  }
}, 25000);
