import { expect, inject, test } from "vitest";

const origin = inject("origin");

function request(path) {
  return fetch(new URL(path, origin), {
    redirect: "manual",
    signal: AbortSignal.timeout(20000),
  });
}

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
