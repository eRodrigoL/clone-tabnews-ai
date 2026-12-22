import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { loadEnv } from "vite";
import { databaseConfig } from "../app/api/v1/status/database-config.mjs";

const require = createRequire(import.meta.url);

export default async function setup({ provide }) {
  const env = {
    ...process.env,
    ...loadEnv("development", process.cwd(), ["DATABASE_URL", "POSTGRES_"]),
    NODE_ENV: "production",
  };
  const database = databaseConfig(env);

  const server = spawn(
    process.execPath,
    [
      require.resolve("next/dist/bin/next"),
      "start",
      "-H",
      "127.0.0.1",
      "-p",
      "0",
    ],
    {
      env,
      stdio: ["ignore", "pipe", "inherit"],
    },
  );
  const closed = new Promise((resolve) => server.once("close", resolve));

  async function stopServer() {
    server.kill("SIGTERM");
    const forceStop = setTimeout(() => server.kill("SIGKILL"), 5000);
    try {
      await closed;
    } finally {
      clearTimeout(forceStop);
    }
  }

  let startupTimeout;
  try {
    const origin = await new Promise((resolve, reject) => {
      startupTimeout = setTimeout(
        () => reject(new Error("Tempo esgotado ao iniciar o Next.js.")),
        30000,
      );
      server.once("error", reject);
      server.once("exit", (code, signal) => {
        reject(
          new Error(
            `O Next.js encerrou durante a inicialização (${signal ?? code}).`,
          ),
        );
      });

      let output = "";
      server.stdout.setEncoding("utf8");
      server.stdout.on("data", (chunk) => {
        process.stdout.write(chunk);
        output += chunk;
        const address = output.match(/(http:\/\/127\.0\.0\.1:\d+)\s/);
        if (address) resolve(address[1]);
      });
    });
    provide("origin", origin);
    provide("database", database);
    return stopServer;
  } catch (error) {
    await stopServer();
    throw error;
  } finally {
    clearTimeout(startupTimeout);
  }
}
