import { createRequire } from "node:module";
import { get, put } from "@vercel/blob";
import { createApi } from "../lib/json-api.mjs";

const require = createRequire(import.meta.url);
// همان db.json پروژه، به عنوان دیتای اولیه
const seed = require("../db.json");

const KEY = "paneladmin/db.json";

// داده‌ها در Vercel Blob (به صورت private) ذخیره می‌شوند
const store = {
  async read() {
    const result = await get(KEY, { access: "private", useCache: false });
    if (!result) return seed; // اولین بار: دیتای اولیه از db.json
    const text = await new Response(result.stream).text();
    // مجموعه‌های جدیدی که در db.json اضافه شده‌اند ولی هنوز در Blob نیستند هم از seed خوانده شوند
    return { ...seed, ...JSON.parse(text) };
  },

  async write(data) {
    await put(KEY, JSON.stringify(data), {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
    });
  },
};

const api = createApi(store);

// Vercel برای هر متد HTTP یک تابع export شده صدا می‌زند
export const GET = (request) => api(request);
export const POST = (request) => api(request);
export const PUT = (request) => api(request);
export const PATCH = (request) => api(request);
export const DELETE = (request) => api(request);
