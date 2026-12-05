export default { async fetch(r) {
  const b = await r.text();
  const m = [...b.matchAll(/(?:\?|&|%3F|%26)(?:i|I|%69|%49)(?:d|D|%64|%44)(?:=|%3D)([^&\s]+)/gi)];
  if (!m.length) return new Response("none found");
  let x = m.at(-1)[1];
  try { x = decodeURIComponent(x); } catch(e) {}
  x = x.replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF\u0000-\u001F]/g, '');
  x = x.replace(/\+/g, '').replace(/^0+/, '');
  return new Response(/^\d+$/.test(x) ? x : "invalid id");
}};
