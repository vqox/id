export default { async fetch(req) {
  const b = await req.text();
  const m = [...b.matchAll(/[?&]id=([^&\s?]+)/g)];
  if (!m.length) return new Response("none found");
  const x = m.at(-1)[1].replace(/\+/g, '').replace(/%00/g, '');
  if (/^0x/i.test(x)) return new Response(String(parseInt(x, 16)));
  const c = x.replace(/^0+/, '');
  return new Response(/^\d+$/.test(c) ? c : "invalid id");
}};
