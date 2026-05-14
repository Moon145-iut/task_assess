import { fail } from "../utils/apiResponse.js";

export function notFound(req, res) {
  return fail(res, `Route ${req.method} ${req.originalUrl} not found.`, 404);
}
