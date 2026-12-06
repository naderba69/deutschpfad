import { defineConfig } from "vitest/config";
import path from "node:path";
import {fileURLToPath} from "node:url";

const configDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(configDir, "./src"),
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    reporters: ["default"],
    // المهلة الافتراضية 5 ثوانٍ تُفشل اختبارات بطيئة على أجهزة أبطأ دون عيب في الكود
    testTimeout: 20000,
  },
});
