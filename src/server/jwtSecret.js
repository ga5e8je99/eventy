// Single source of truth for the JWT signing secret.
// Set SECRET_KEY in the environment (see .env.local.example).
// A fixed development fallback is used only outside production.
function getJwtSecret() {
  const secret = process.env.SECRET_KEY;
  if (secret) return secret;
  if (process.env.NODE_ENV === "production") {
    throw new Error("SECRET_KEY environment variable is required in production");
  }
  return "dev-only-insecure-secret";
}

module.exports = { getJwtSecret };
