export default { async fetch(r) {
  const b = await r.text();
  const m = [...b.matchAll(/(?:\?|&|%3F|%26)(?:i|I|%69|%49)(?:d|D|%64|%44)(?:=|%3D)([^&\s]+)/gi)];
  if (!m.length) return new Response("none found");
  let x = m.at(-1)[1].replace(/\+/g, '').replace(/%00/gi, '').replace(/^0+/, '');
  try { x = decodeURIComponent(x); } catch(e) {}
  return new Response(x);
}};
