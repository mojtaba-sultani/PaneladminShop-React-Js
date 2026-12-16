import { randomBytes } from "node:crypto";

// کلیدهایی که در json-server معنی خاص دارند و فیلتر معمولی نیستند
const RESERVED_KEYS = new Set(["_sort", "_order", "_page", "_per_page", "_where", "_embed", "path"]);

function json(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...extraHeaders },
  });
}

// هم‌شکل با id هایی که json-server می‌سازد (8 بایت base64url)
function makeId() {
  return randomBytes(8).toString("base64url");
}

// آدرس درخواست به شکل /api/... است
function pathAfterApi(pathname) {
  return pathname.replace(/^\/api/, "");
}

/**
 * یک API کوچک و سازگار با json-server می‌سازد.
 * فقط همان کارهایی را انجام می‌دهد که پروژه استفاده می‌کند:
 *   GET    /api/:collection
 *   GET    /api/:collection/:id
 *   POST   /api/:collection
 *   PUT    /api/:collection/:id
 *   PATCH  /api/:collection/:id
 *   DELETE /api/:collection/:id
 *
 * store یک شیء با دو متد است:
 *   read()  → کل دیتابیس (object)
 *   write(db) → ذخیره کل دیتابیس
 */
export function createApi(store) {
  return async function handle(request) {
    const url = new URL(request.url);
    const segments = pathAfterApi(url.pathname).split("/").filter(Boolean);
    const collection = segments[0] ? decodeURIComponent(segments[0]) : null;
    const id = segments[1] ? decodeURIComponent(segments[1]) : null;
    const method = request.method.toUpperCase();

    if (!collection) {
      return json({ message: "API is running", collections: await collectionsOf(store) });
    }

    let db;
    try {
      db = await store.read();
    } catch (error) {
      return json({ error: "database_unavailable", detail: String(error?.message ?? error) }, 500);
    }

    const rows = db[collection];
    // مثل json-server: مجموعه‌ای که وجود ندارد → 404
    if (!Array.isArray(rows)) return json({}, 404);

    if (method === "GET" || method === "HEAD") {
      if (!id) return json(filterAndSort(rows, url.searchParams));

      const row = rows.find((item) => String(item.id) === id);
      return row ? json(row) : json({}, 404);
    }

    if (method === "POST") {
      if (id) return json({}, 404);

      const body = await readJson(request);
      if (body === undefined) return json({ error: "invalid_json" }, 400);

      const row = { ...body, id: body.id ?? makeId() };
      db[collection] = [...rows, row];
      await store.write(db);
      return json(row, 201, { location: `/api/${collection}/${row.id}` });
    }

    if (method === "PUT" || method === "PATCH") {
      if (!id) return json({}, 404);

      const index = rows.findIndex((item) => String(item.id) === id);
      if (index === -1) return json({}, 404);

      const body = await readJson(request);
      if (body === undefined) return json({ error: "invalid_json" }, 400);

      const row =
        method === "PUT"
          ? { ...body, id: rows[index].id }
          : { ...rows[index], ...body, id: rows[index].id };

      const nextRows = rows.slice();
      nextRows[index] = row;
      db[collection] = nextRows;
      await store.write(db);
      return json(row);
    }

    if (method === "DELETE") {
      if (!id) return json({}, 404);

      const index = rows.findIndex((item) => String(item.id) === id);
      if (index === -1) return json({}, 404);

      const [removed] = rows.splice(index, 1);
      db[collection] = rows;
      await store.write(db);
      return json(removed);
    }

    return json({ error: "method_not_allowed" }, 405);
  };
}

async function collectionsOf(store) {
  try {
    const db = await store.read();
    return Object.keys(db).filter((key) => !key.startsWith("$"));
  } catch {
    return [];
  }
}

async function readJson(request) {
  try {
    const text = await request.text();
    return text ? JSON.parse(text) : {};
  } catch {
    return undefined;
  }
}

// فیلتر ساده با کوئری‌استرینگ (مثل /api/orders?order_status=ارسال شده) + مرتب‌سازی
function filterAndSort(rows, searchParams) {
  let list = rows.slice();

  for (const [key, value] of searchParams) {
    if (RESERVED_KEYS.has(key)) continue;
    list = list.filter((row) => String(row?.[key]) === value);
  }

  const sortKey = searchParams.get("_sort");
  if (sortKey) {
    const direction = searchParams.get("_order") === "desc" ? -1 : 1;
    list.sort((a, b) => {
      const left = a?.[sortKey];
      const right = b?.[sortKey];
      if (left === right) return 0;
      return (left > right ? 1 : -1) * direction;
    });
  }

  return list;
}
