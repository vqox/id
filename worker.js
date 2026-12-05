export default { async fetch(req) {
  const b = await req.text();
  let x = [...b.matchAll(/&id=([^&\s]+)/g)].at(-1)?.[1] ?? b.match(/\?id=([^&\s?]+)/)?.[1];
  if (!x) return new Response("none found");
  x = x.replace(/\+/g, '');
  if (/^0x/i.test(x)) return new Response(String(parseInt(x, 16)));
  const c = x.replace(/^0+/, '');
  return new Response(/^\d+$/.test(c) ? c : "invalid id");
}};
