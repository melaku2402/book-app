// Remembers that onboarding was shown. Resets when the app closes.
// Later: save it with AsyncStorage so it shows only on the first install.
let seen = false;

export function hasSeenOnboarding(): boolean {
  return seen;
}

export function markOnboardingSeen(): void {
  seen = true;
}