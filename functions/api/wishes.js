const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
});

export async function onRequestGet({ env }) {
  if (!env.DB) return json({ error: "Database belum terhubung." }, 503);
  try {
    const result = await env.DB.prepare(
      "SELECT id, name, message, created_at FROM wishes ORDER BY id DESC LIMIT 100"
    ).all();
    return json({ wishes: result.results || [] });
  } catch (error) {
    return json({ error: "Belum dapat mengambil ucapan." }, 500);
  }
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ error: "Database belum terhubung." }, 503);
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!name || !message) return json({ error: "Nama dan ucapan wajib diisi." }, 400);
    if (name.length > 80 || message.length > 1000) {
      return json({ error: "Nama maksimal 80 karakter dan ucapan maksimal 1000 karakter." }, 400);
    }
    const result = await env.DB.prepare(
      "INSERT INTO wishes (name, message) VALUES (?, ?) RETURNING id, name, message, created_at"
    ).bind(name, message).first();
    return json({ success: true, wish: result }, 201);
  } catch (error) {
    return json({ error: "Ucapan belum berhasil disimpan. Coba lagi sebentar." }, 500);
  }
}
