// Sanal deneme için ürün fotoğrafını aynı kaynaktan sunar (tarayıcı piksellerini okuyabilsin diye).
// Yalnızca markanın ürün görselleri klasörüne izin verilir.
export async function GET(req) {
  const u = new URL(req.url).searchParams.get('u') || '';
  let url;
  try { url = new URL(u); } catch { return new Response('bad', { status: 400 }); }
  if (url.protocol !== 'https:' || url.hostname !== 'cdn.robertobravo.com' || !url.pathname.startsWith('/products/')) return new Response('forbidden', { status: 403 });
  const r = await fetch(url, { next: { revalidate: 86400 } });
  if (!r.ok) return new Response('upstream', { status: 502 });
  const type = r.headers.get('content-type') || '';
  if (!type.startsWith('image/')) return new Response('type', { status: 415 });
  return new Response(r.body, { headers: { 'content-type': type, 'cache-control': 'public, max-age=86400, s-maxage=604800' } });
}
