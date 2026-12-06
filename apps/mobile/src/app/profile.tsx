import { router } from "expo-router";
import { CalendarCheck, ChevronRight, Heart, LogOut } from "lucide-react-native";
import { useState, type ReactNode } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import ScreenHeader from "@/components/ScreenHeader";
import Button from "@/components/ui/Button";
import { useAccount } from "@/hooks/useAccount";
import { saveProfileLocal } from "@/store/app-local";
import { colors, fonts, useScreenInsets } from "@/theme";

export default function ProfileScreen() {
  const { user, logout } = useAccount();
  const insets = useScreenInsets();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  if (!user) {
    return (
      <View style={styles.screen}>
        <ScreenHeader title="Profile" />
        <View style={styles.guest}>
          <Text style={styles.guestTitle}>You are not logged in</Text>
          <Text style={styles.guestText}>
            Log in to see your bookings, save favorites and book faster.
          </Text>
          <View style={styles.guestButton}>
            <Button title="LOG IN" onPress={() => router.push("/login")} />
          </View>
        </View>
      </View>
    );
  }

  function startEdit() {
    setName(user?.name ?? "");
    setPhone(user?.phone ?? "");
    setEditing(true);
  }

  function save() {
    saveProfileLocal({ name: name.trim(), phone: phone.trim() });
    setEditing(false);
  }

  function confirmLogout() {
    Alert.alert("Log out", "Do you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log out",
        style: "destructive",
        onPress: async () => {
          await logout();
          router.replace("/");
        },
      },
    ]);
  }

  const initial = (user.name || user.email || "?").charAt(0).toUpperCase();

  return (
    <View style={styles.screen}>
      <ScreenHeader title="Profile" />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 30 }}
      >
        <View style={styles.top}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>
          <Text style={styles.name}>{user.name || "Guest"}</Text>
          <Text style={styles.email}>{user.email}</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Personal details</Text>
            {!editing ? (
              <Pressable onPress={startEdit} hitSlop={10}>
                <Text style={styles.edit}>Edit</Text>
              </Pressable>
            ) : null}
          </View>

          {editing ? (
            <>
              <Text style={styles.label}>Full name</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Your name"
                placeholderTextColor="#9a9a9a"
                style={styles.input}
              />
              <Text style={styles.label}>Phone number</Text>
              <TextInput
                value={phone}
                onChangeText={setPhone}
                placeholder="+251 9XX XXX XXX"
                placeholderTextColor="#9a9a9a"
                keyboardType="phone-pad"
                style={styles.input}
              />
              <View style={styles.editButtons}>
                <Pressable onPress={() => setEditing(false)} style={styles.cancelEdit}>
                  <Text style={styles.cancelEditText}>Cancel</Text>
                </Pressable>
                <Pressable
                  onPress={save}
                  disabled={!name.trim()}
                  style={[styles.saveEdit, !name.trim() && styles.disabled]}
                >
                  <Text style={styles.saveEditText}>Save</Text>
                </Pressable>
              </View>
            </>
          ) : (
            <>
              <InfoRow label="Name" value={user.name || "-"} />
              <InfoRow label="Email" value={user.email || "-"} />
              <InfoRow label="Phone" value={user.phone || "Not added"} last />
            </>
          )}
        </View>

        <View style={styles.card}>
          <MenuRow
            icon={<CalendarCheck color={colors.red} size={21} />}
            label="My Bookings"
            onPress={() => router.push("/bookings")}
          />
          <MenuRow
            icon={<Heart color={colors.red} size={21} />}
            label="Favorites"
            onPress={() => router.push("/favorites")}
            last
          />
        </View>

        <Pressable accessibilityRole="button" onPress={confirmLogout} style={styles.logout}>
          <LogOut color={colors.red} size={20} />
          <Text style={styles.logoutText}>Log out</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

function InfoRow({ label, value, last }: { label: string; value: string; last?: boolean }) {
  return (
    <View style={[styles.infoRow, !last && styles.divider]}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue} numberOfLines={1}>
        {value}
      </Text>
    </View>
  );
}

function MenuRow({
  icon,
  label,
  onPress,
  last,
}: {
  icon: ReactNode;
  label: string;
  onPress: () => void;
  last?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.menuRow, !last && styles.divider]}
    >
      <View style={styles.menuIcon}>{icon}</View>
      <Text style={styles.menuLabel}>{label}</Text>
      <ChevronRight color={colors.chevron} size={20} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: "#FAFAFB", flex: 1 },
  guest: { alignItems: "center", flex: 1, paddingHorizontal: 30, paddingTop: 80 },
  guestTitle: { color: colors.ink, fontFamily: fonts.semibold, fontSize: 22 },
  guestText: {
    color: colors.gray,
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 30,
    marginTop: 10,
    textAlign: "center",
  },
  guestButton: { alignSelf: "stretch" },
  top: { alignItems: "center", paddingBottom: 18, paddingTop: 6 },
  avatar: {
    alignItems: "center",
    backgroundColor: colors.red,
    borderRadius: 44,
    height: 88,
    justifyContent: "center",
    width: 88,
  },
  avatarText: { color: colors.onRed, fontFamily: fonts.bold, fontSize: 36 },
  name: { color: colors.ink, fontFamily: fonts.semibold, fontSize: 22, marginTop: 12 },
  email: { color: colors.gray, fontFamily: fonts.regular, fontSize: 14.5, marginTop: 3 },
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    marginHorizontal: 18,
    marginTop: 14,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  cardHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingBottom: 4,
    paddingTop: 10,
  },
  cardTitle: { color: colors.ink, fontFamily: fonts.semibold, fontSize: 16.5 },
  edit: { color: colors.red, fontFamily: fonts.semibold, fontSize: 15 },
  infoRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 14,
  },
  divider: { borderBottomColor: colors.line, borderBottomWidth: 1 },
  infoLabel: { color: colors.gray, fontFamily: fonts.regular, fontSize: 14.5 },
  infoValue: {
    color: colors.ink,
    flexShrink: 1,
    fontFamily: fonts.medium,
    fontSize: 14.5,
    marginLeft: 20,
  },
  label: { color: colors.gray, fontFamily: fonts.medium, fontSize: 13, marginBottom: 6, marginTop: 12 },
  input: {
    borderColor: "#e5e5e5",
    borderRadius: 12,
    borderWidth: 1,
    color: colors.ink,
    fontFamily: fonts.regular,
    fontSize: 15,
    height: 50,
    paddingHorizontal: 14,
  },
  editButtons: { flexDirection: "row", gap: 12, marginBottom: 10, marginTop: 18 },
  cancelEdit: {
    alignItems: "center",
    borderColor: "#e5e5e5",
    borderRadius: 11,
    borderWidth: 1,
    flex: 1,
    height: 48,
    justifyContent: "center",
  },
  cancelEditText: { color: colors.ink, fontFamily: fonts.semibold, fontSize: 15 },
  saveEdit: {
    alignItems: "center",
    backgroundColor: colors.red,
    borderRadius: 11,
    flex: 1,
    height: 48,
    justifyContent: "center",
  },
  saveEditText: { color: colors.onRed, fontFamily: fonts.semibold, fontSize: 15 },
  disabled: { opacity: 0.5 },
  menuRow: { alignItems: "center", flexDirection: "row", paddingVertical: 14 },
  menuIcon: {
    alignItems: "center",
    backgroundColor: colors.onRed,
    borderRadius: 11,
    height: 40,
    justifyContent: "center",
    width: 40,
  },
  menuLabel: { color: colors.ink, flex: 1, fontFamily: fonts.medium, fontSize: 15.5, marginLeft: 14 },
  logout: {
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
    justifyContent: "center",
    marginTop: 22,
    paddingVertical: 12,
  },
  logoutText: { color: colors.red, fontFamily: fonts.semibold, fontSize: 16 },
});