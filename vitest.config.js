
import { defineConfig } from "vitest/config";

//* Variables de entorno para los tests: así config/env.js no falla aunque no haya .env
export default defineConfig({
  test: {
    include: ["test/**/*.test.js"],
    env: {
      NODE_ENV: "test",
      JWT_SECRET: "la-vida-pirata-es-la-vida-mejor-",
      MONGO_HOST: "localhost",
      MONGO_PORT: "27017",
      MONGO_USER: "test",
      MONGO_PASSWORD: "test",
      MONGO_DB: "maintenance-test",
    },
  },
});
