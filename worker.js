export default {
  async fetch(request) {
    const body = await request.text();
    const raw =
      [...body.matchAll(/&id=([^&\s]+)/g)].at(-1)?.[1] ??
      body.match(/\?id=([^&\s?]+)/)?.[1];
    if (!raw) return new Response("none found");
    const last = raw.replace(/\+/g, '').replace(/^0+/, '');
    return new Response(isNaN(last) ? String(parseInt(last, 16)) : last);
  }
};
