// The made-up services that the hub sends requests to, by the start of the path.
const ROUTES = { "/orders": "orders-service", "/users": "users-service", "/health": "health-service" };

/** The service that takes `path`, or null when none does. */
export function route(path) {
  const start = Object.keys(ROUTES).find((prefix) => path === prefix || path.startsWith(`${prefix}/`));
  return start === undefined ? null : ROUTES[start];
}
