import { Clock, MapPin, Search, X } from "lucide-react-native";
import { useMemo, useState, type ReactNode } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { POPULAR_DESTINATIONS } from "@/lib/home-data";
import { addRecentDestination, useAppLocal } from "@/store/app-local";
import { colors, fonts } from "@/theme";

type Props = {
  visible: boolean;
  current: string;
  onSelect: (name: string) => void;
  onClose: () => void;
};

export default function DestinationPickerModal({
  visible,
  current,
  onSelect,
  onClose,
}: Props) {
  const [query, setQuery] = useState("");
  const { recentDestinations } = useAppLocal();

  const text = query.trim();
  const matches = useMemo(() => {
    if (!text) return POPULAR_DESTINATIONS;
    const lower = text.toLowerCase();
    return POPULAR_DESTINATIONS.filter((item) =>
      item.name.toLowerCase().includes(lower),
    );
  }, [text]);

  function choose(name: string) {
    addRecentDestination(name);
    setQuery("");
    onSelect(name);
  }

  function close() {
    setQuery("");
    onClose();
  }

  return (
    <Modal animationType="slide" transparent visible={visible} onRequestClose={close}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.root}
      >
        <Pressable
          accessibilityLabel="Close destination picker"
          onPress={close}
          style={styles.backdrop}
        />

        <View style={styles.sheet}>
          <View style={styles.handle} />
          <Text style={styles.title}>Where are you going?</Text>

          <View style={styles.searchBox}>
            <Search color={colors.gray} size={20} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search city or place"
              placeholderTextColor="#9a9a9a"
              returnKeyType="search"
              onSubmitEditing={() => text && choose(text)}
              style={styles.input}
            />
            {query ? (
              <Pressable onPress={() => setQuery("")} hitSlop={10}>
                <X color={colors.gray} size={18} />
              </Pressable>
            ) : null}
          </View>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            style={styles.list}
          >
            {text ? (
              <Row
                icon={<Search color={colors.red} size={20} />}
                title={`Search "${text}"`}
                subtitle="Use what you typed"
                onPress={() => choose(text)}
              />
            ) : null}

            {!text && recentDestinations.length > 0 ? (
              <>
                <Text style={styles.sectionTitle}>Recent</Text>
                {recentDestinations.map((name) => (
                  <Row
                    key={`recent-${name}`}
                    icon={<Clock color={colors.red} size={20} />}
                    title={name}
                    onPress={() => choose(name)}
                  />
                ))}
              </>
            ) : null}

            {matches.length > 0 ? (
              <Text style={styles.sectionTitle}>
                {text ? "Suggestions" : "Popular destinations"}
              </Text>
            ) : null}
            {matches.map((item) => (
              <Row
                key={item.id}
                icon={<MapPin color={colors.red} size={20} />}
                title={item.name}
                subtitle={item.subtitle}
                selected={item.name === current}
                onPress={() => choose(item.name)}
              />
            ))}

            {current ? (
              <Pressable
                onPress={() => choose("")}
                style={styles.clear}
                accessibilityRole="button"
              >
                <Text style={styles.clearText}>Clear destination</Text>
              </Pressable>
            ) : null}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

type RowProps = {
  icon: ReactNode;
  title: string;
  subtitle?: string;
  selected?: boolean;
  onPress: () => void;
};

function Row({ icon, title, subtitle, selected, onPress }: RowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
    >
      <View style={styles.iconTile}>{icon}</View>
      <View style={styles.rowText}>
        <Text style={[styles.rowTitle, selected && styles.rowTitleSelected]}>{title}</Text>
        {subtitle ? <Text style={styles.rowSub}>{subtitle}</Text> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: "flex-end" },
  backdrop: { ...StyleSheet.absoluteFill, backgroundColor: "rgba(10, 15, 25, 0.42)" },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "82%",
    paddingBottom: 28,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  handle: {
    alignSelf: "center",
    backgroundColor: "#d8d8d8",
    borderRadius: 3,
    height: 5,
    marginBottom: 18,
    width: 42,
  },
  title: { color: colors.ink, fontFamily: fonts.semibold, fontSize: 20, marginBottom: 14 },
  searchBox: {
    alignItems: "center",
    borderColor: "#e5e5e5",
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: "row",
    gap: 10,
    height: 52,
    paddingHorizontal: 14,
  },
  input: { color: colors.ink, flex: 1, fontFamily: fonts.regular, fontSize: 15 },
  list: { marginTop: 6 },
  sectionTitle: {
    color: colors.gray,
    fontFamily: fonts.semibold,
    fontSize: 13,
    marginBottom: 4,
    marginTop: 16,
  },
  row: { alignItems: "center", flexDirection: "row", gap: 14, paddingVertical: 10 },
  rowPressed: { opacity: 0.6 },
  iconTile: {
    alignItems: "center",
    backgroundColor: colors.onRed,
    borderRadius: 12,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  rowText: { flex: 1 },
  rowTitle: { color: colors.ink, fontFamily: fonts.medium, fontSize: 16 },
  rowTitleSelected: { color: colors.red },
  rowSub: { color: colors.gray, fontFamily: fonts.regular, fontSize: 13, marginTop: 2 },
  clear: { alignItems: "center", marginTop: 14, paddingVertical: 10 },
  clearText: { color: colors.red, fontFamily: fonts.semibold, fontSize: 14.5 },
});