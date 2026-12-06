import { router, type Href } from "expo-router";
import {
  CalendarCheck,
  ChevronRight,
  Heart,
  House,
  LogOut,
  Search,
  User as UserIcon,
  type LucideIcon,
} from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import BottomSheet from "@/components/ui/Modal";
import { useAuth } from "@/store/auth-context";
import { useBooking } from "@/store/booking-context";
import { colors, fonts } from "@/theme";

type MenuItem = {
  key: string;
  label: string;
  icon: LucideIcon;
  /** No href: the item only closes the menu (we are already on Home). */
  href?: Href;
  badge?: number;
};

type MenuSheetProps = {
  visible: boolean;
  onClose: () => void;
};

const initialsOf = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

export default function MenuSheet({ visible, onClose }: MenuSheetProps) {
  const { user, signOut } = useAuth();
  const { favorites, bookings, clearAccountData } = useBooking();

  const items: MenuItem[] = [
    { key: "home", label: "Home", icon: House },
    { key: "search", label: "Search Hotels", icon: Search, href: "/results" },
    {
      key: "favorites",
      label: "Favorites",
      icon: Heart,
      href: "/favorites",
      badge: favorites.length,
    },
    {
      key: "bookings",
      label: "My Bookings",
      icon: CalendarCheck,
      href: "/bookings",
      badge: bookings.length,
    },
  ];

  const go = (href?: Href) => {
    onClose();
    // Let the sheet finish closing first: iOS ignores a push during dismissal.
    if (href) setTimeout(() => router.push(href), 220);
  };

  const logOut = () => {
    onClose();
    signOut();
    clearAccountData();
  };

  return (
    <BottomSheet onClose={onClose} title="Menu" visible={visible}>
      {user ? (
        <View style={styles.account}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initialsOf(user.fullName)}</Text>
          </View>
          <View style={styles.accountText}>
            <Text numberOfLines={1} style={styles.accountName}>
              {user.fullName}
            </Text>
            <Text numberOfLines={1} style={styles.accountEmail}>
              {user.email}
            </Text>
          </View>
        </View>
      ) : (
        <Pressable
          accessibilityRole="button"
          onPress={() => go("/login")}
          style={({ pressed }) => [styles.account, pressed && styles.pressed]}
        >
          <View style={styles.avatar}>
            <UserIcon color={colors.onRed} size={22} strokeWidth={2} />
          </View>
          <View style={styles.accountText}>
            <Text style={styles.accountName}>Log In / Sign Up</Text>
            <Text style={styles.accountEmail}>
              Sign in to book and manage your stays
            </Text>
          </View>
          <ChevronRight color={colors.red} size={20} strokeWidth={2.2} />
        </Pressable>
      )}

      <View style={styles.list}>
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <Pressable
              accessibilityRole="button"
              key={item.key}
              onPress={() => go(item.href)}
              style={({ pressed }) => [styles.row, pressed && styles.pressed]}
            >
              <View style={styles.iconCircle}>
                <Icon color={colors.red} size={21} strokeWidth={2} />
              </View>
              <Text style={styles.label}>{item.label}</Text>
              {item.badge ? (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.badge}</Text>
                </View>
              ) : null}
              <ChevronRight color={colors.chevron} size={20} strokeWidth={2.2} />
            </Pressable>
          );
        })}

        {user ? (
          <Pressable
            accessibilityRole="button"
            onPress={logOut}
            style={({ pressed }) => [styles.row, pressed && styles.pressed]}
          >
            <View style={styles.iconCircle}>
              <LogOut color={colors.red} size={21} strokeWidth={2} />
            </View>
            <Text style={[styles.label, styles.logOutLabel]}>Log Out</Text>
          </Pressable>
        ) : null}
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  account: {
    alignItems: "center",
    backgroundColor: colors.blush,
    borderRadius: 14,
    flexDirection: "row",
    marginBottom: 8,
    padding: 14,
  },
  avatar: {
    alignItems: "center",
    backgroundColor: colors.red,
    borderRadius: 25,
    height: 50,
    justifyContent: "center",
    width: 50,
  },
  avatarText: {
    color: colors.onRed,
    fontFamily: fonts.semibold,
    fontSize: 17,
  },
  accountText: {
    flex: 1,
    marginLeft: 14,
  },
  accountName: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 16,
  },
  accountEmail: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 12.5,
    marginTop: 3,
  },
  list: {
    paddingBottom: 14,
  },
  row: {
    alignItems: "center",
    borderBottomColor: "#eeeeee",
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    minHeight: 66,
  },
  pressed: {
    opacity: 0.6,
  },
  iconCircle: {
    alignItems: "center",
    backgroundColor: colors.blush,
    borderRadius: 22,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  label: {
    color: colors.ink,
    flex: 1,
    fontFamily: fonts.medium,
    fontSize: 16,
    marginLeft: 16,
  },
  logOutLabel: {
    color: colors.red,
  },
  badge: {
    alignItems: "center",
    backgroundColor: colors.red,
    borderRadius: 11,
    height: 22,
    justifyContent: "center",
    marginRight: 10,
    minWidth: 22,
    paddingHorizontal: 6,
  },
  badgeText: {
    color: colors.onRed,
    fontFamily: fonts.semibold,
    fontSize: 12,
  },
});