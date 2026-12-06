// The ONLY file that touches your login store.
// If your auth hook has another name or path, change just the import and
// the two lines marked ADAPT.
import { useAuth } from "@/store/auth-context"; // ADAPT: path of your auth hook
import { useAppLocal } from "@/store/app-local";

export type Account = { name: string; email: string; phone: string };

type AuthShape = {
  user?: { name?: string; email?: string; phone?: string } | null; // ADAPT: field names
  logout?: () => void | Promise<void>;
  signOut?: () => void | Promise<void>;
};

export function useAccount() {
  const auth = useAuth() as unknown as AuthShape;
  const { profile } = useAppLocal();

  const user: Account | null = auth.user
    ? {
        name: profile.name ?? auth.user.name ?? "",
        email: auth.user.email ?? "",
        phone: profile.phone ?? auth.user.phone ?? "",
      }
    : null;

  const logout = async () => {
    await (auth.logout ?? auth.signOut)?.();
  };

  return { user, logout };
}
