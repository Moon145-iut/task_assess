import { fail } from "../utils/apiResponse.js";

export function errorHandler(err, req, res, next) {
  console.error(err);
  return fail(res, "Internal server error.", 500);
}
