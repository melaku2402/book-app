import { router } from "expo-router";

// Only these screens may be used as a "go here after login" target.
const ALLOWED = ["/guest-details", "/bookings", "/favorites"] as const;

/** Leaves the login / sign-up flow: to `redirect` if allowed, else to Home. */
export function finishAuth(redirect?: string) {
  const target = ALLOWED.find((path) => path === redirect);

  if (target) router.replace(target);
  else router.dismissTo("/");
}