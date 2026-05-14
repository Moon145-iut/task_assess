export function ok(res, data, statusCode = 200) {
  return res.status(statusCode).json({ success: true, data });
}

export function fail(res, message, statusCode = 500, details = null) {
  const payload = { success: false, error: { message } };
  if (details) payload.error.details = details;
  return res.status(statusCode).json(payload);
}
