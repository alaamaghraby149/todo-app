const backPath = (req, fallback = '/') => {
  const referer = req.get('Referer');
  if (!referer) return fallback;

  try {
    const url = new URL(referer);
    return url.host === req.get('host') ? `${url.pathname}${url.search}` : fallback;
  } catch {
    return fallback;
  }
};

module.exports = { backPath };
