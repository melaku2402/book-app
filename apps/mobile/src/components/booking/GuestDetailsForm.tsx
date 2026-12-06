import {
  Check,
  ChevronDown,
  IdCard,
  Mail,
  MessageSquareText,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react-native";
import { useState, type ReactNode } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Button from "@/components/ui/Button";
import BottomSheet from "@/components/ui/Modal";
import { colors, fonts } from "@/theme";
import type { GuestDetails } from "@/types";

export const NATIONALITIES = [
  "Ethiopian",
  "Singaporean",
  "American",
  "British",
  "Chinese",
  "Indian",
  "Kenyan",
  "Emirati",
  "Australian",
  "Canadian",
];

export const PHONE_CODES = [
  { code: "+65", label: "Singapore" },
  { code: "+251", label: "Ethiopia" },
  { code: "+1", label: "United States" },
  { code: "+44", label: "United Kingdom" },
  { code: "+91", label: "India" },
  { code: "+254", label: "Kenya" },
  { code: "+971", label: "United Arab Emirates" },
  { code: "+61", label: "Australia" },
];

export const emptyGuest: GuestDetails = {
  fullName: "",
  email: "",
  phoneCode: "+65",
  phone: "",
  nationality: "",
  specialRequests: "",
};

export type GuestErrors = Partial<Record<keyof GuestDetails, string>>;

export function validateGuest(guest: GuestDetails): GuestErrors {
  const errors: GuestErrors = {};

  if (guest.fullName.trim().length < 2) errors.fullName = "Enter your full name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(guest.email.trim()))
    errors.email = "Enter a valid email address";
  if (!/^\d{6,15}$/.test(guest.phone.replace(/[\s-]/g, "")))
    errors.phone = "Enter a valid phone number";
  if (!guest.nationality) errors.nationality = "Select your nationality";

  return errors;
}

type GuestDetailsFormProps = {
  value: GuestDetails;
  errors: GuestErrors;
  onChange: (patch: Partial<GuestDetails>) => void;
};

type SheetName = "nationality" | "phoneCode" | "requests" | null;

type FieldShellProps = {
  icon: ReactNode;
  error?: string;
  onPress?: () => void;
  children: ReactNode;
};

function FieldShell({ icon, error, onPress, children }: FieldShellProps) {
  const content = (
    <View style={[styles.field, !!error && styles.fieldError]}>
      <View style={styles.fieldIcon}>{icon}</View>
      {children}
    </View>
  );

  return (
    <View style={styles.fieldWrap}>
      {onPress ? (
        <Pressable accessibilityRole="button" onPress={onPress}>
          {content}
        </Pressable>
      ) : (
        content
      )}
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const icon = { color: colors.gray, size: 20, strokeWidth: 1.8 } as const;

export default function GuestDetailsForm({
  value,
  errors,
  onChange,
}: GuestDetailsFormProps) {
  const [sheet, setSheet] = useState<SheetName>(null);
  const close = () => setSheet(null);

  return (
    <View>
      <Text style={styles.section}>Contact Information</Text>

      <FieldShell error={errors.fullName} icon={<User {...icon} />}>
        <TextInput
          autoCapitalize="words"
          autoComplete="name"
          onChangeText={(fullName) => onChange({ fullName })}
          placeholder="Full Name"
          placeholderTextColor="#9A9A9C"
          style={styles.input}
          value={value.fullName}
        />
      </FieldShell>

      <FieldShell error={errors.email} icon={<Mail {...icon} />}>
        <TextInput
          autoCapitalize="none"
          autoComplete="email"
          autoCorrect={false}
          keyboardType="email-address"
          onChangeText={(email) => onChange({ email })}
          placeholder="Email Address"
          placeholderTextColor="#9A9A9C"
          style={styles.input}
          value={value.email}
        />
      </FieldShell>

      <FieldShell error={errors.phone} icon={<Phone {...icon} />}>
        <Pressable
          accessibilityLabel="Select country code"
          accessibilityRole="button"
          onPress={() => setSheet("phoneCode")}
          style={styles.code}
        >
          <Text style={styles.codeText}>{value.phoneCode}</Text>
          <ChevronDown color={colors.gray} size={16} strokeWidth={2} />
        </Pressable>
        <View style={styles.codeDivider} />
        <TextInput
          autoComplete="tel"
          keyboardType="phone-pad"
          onChangeText={(phone) => onChange({ phone })}
          placeholder="Phone Number"
          placeholderTextColor="#9A9A9C"
          style={styles.input}
          value={value.phone}
        />
      </FieldShell>

      <Text style={[styles.section, styles.sectionSpaced]}>
        Additional Information
      </Text>

      <FieldShell
        error={errors.nationality}
        icon={<IdCard {...icon} />}
        onPress={() => setSheet("nationality")}
      >
        <Text
          numberOfLines={1}
          style={[styles.selectText, !value.nationality && styles.placeholder]}
        >
          {value.nationality || "Nationality"}
        </Text>
        <ChevronDown color={colors.chevron} size={19} strokeWidth={2} />
      </FieldShell>

      <FieldShell
        icon={<MessageSquareText {...icon} />}
        onPress={() => setSheet("requests")}
      >
        <Text
          numberOfLines={1}
          style={[styles.selectText, !value.specialRequests && styles.placeholder]}
        >
          {value.specialRequests || "Special Requests (Optional)"}
        </Text>
        <ChevronDown color={colors.chevron} size={19} strokeWidth={2} />
      </FieldShell>

      <View style={styles.secure}>
        <ShieldCheck color={colors.red} size={24} strokeWidth={1.9} />
        <View style={styles.secureText}>
          <Text style={styles.secureTitle}>Your personal information is secure</Text>
          <Text style={styles.secureBody}>
            We use encrypted technology to keep your data safe.
          </Text>
        </View>
      </View>

      <BottomSheet onClose={close} title="Nationality" visible={sheet === "nationality"}>
        <ScrollView style={styles.sheetList}>
          {NATIONALITIES.map((nationality) => (
            <Pressable
              accessibilityRole="button"
              key={nationality}
              onPress={() => {
                onChange({ nationality });
                close();
              }}
              style={styles.option}
            >
              <Text style={styles.optionText}>{nationality}</Text>
              {value.nationality === nationality && (
                <Check color={colors.red} size={20} strokeWidth={2.6} />
              )}
            </Pressable>
          ))}
        </ScrollView>
      </BottomSheet>

      <BottomSheet onClose={close} title="Country code" visible={sheet === "phoneCode"}>
        <ScrollView style={styles.sheetList}>
          {PHONE_CODES.map(({ code, label }) => (
            <Pressable
              accessibilityRole="button"
              key={code}
              onPress={() => {
                onChange({ phoneCode: code });
                close();
              }}
              style={styles.option}
            >
              <Text style={styles.optionText}>
                {code}  {label}
              </Text>
              {value.phoneCode === code && (
                <Check color={colors.red} size={20} strokeWidth={2.6} />
              )}
            </Pressable>
          ))}
        </ScrollView>
      </BottomSheet>

      <BottomSheet onClose={close} title="Special Requests" visible={sheet === "requests"}>
        <TextInput
          autoFocus
          multiline
          onChangeText={(specialRequests) => onChange({ specialRequests })}
          placeholder="e.g. late check-in, high floor, extra pillows"
          placeholderTextColor="#9A9A9C"
          style={styles.requestInput}
          textAlignVertical="top"
          value={value.specialRequests}
        />
        <Button onPress={close} style={styles.sheetButton} title="DONE" />
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 14.5,
    marginBottom: 14,
  },
  sectionSpaced: {
    marginTop: 14,
  },
  fieldWrap: {
    marginBottom: 14,
  },
  field: {
    alignItems: "center",
    backgroundColor: "#FDFDFD",
    borderColor: "#EFEFEF",
    borderRadius: 13,
    borderWidth: 1,
    flexDirection: "row",
    height: 60,
    paddingRight: 16,
  },
  fieldError: {
    borderColor: colors.red,
  },
  fieldIcon: {
    alignItems: "center",
    width: 52,
  },
  input: {
    color: colors.ink,
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 14,
    height: "100%",
  },
  code: {
    alignItems: "center",
    flexDirection: "row",
    gap: 4,
  },
  codeText: {
    color: colors.ink,
    fontFamily: fonts.regular,
    fontSize: 14,
  },
  codeDivider: {
    backgroundColor: "#E6E6E6",
    height: 24,
    marginHorizontal: 14,
    width: 1,
  },
  selectText: {
    color: colors.ink,
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 14,
  },
  placeholder: {
    color: "#9A9A9C",
  },
  error: {
    color: colors.red,
    fontFamily: fonts.regular,
    fontSize: 12,
    marginLeft: 6,
    marginTop: 5,
  },
  secure: {
    alignItems: "center",
    backgroundColor: colors.blush,
    borderRadius: 13,
    flexDirection: "row",
    marginTop: 8,
    paddingHorizontal: 18,
    paddingVertical: 18,
  },
  secureText: {
    flex: 1,
    marginLeft: 16,
  },
  secureTitle: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 13,
  },
  secureBody: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 4,
  },
  sheetList: {
    maxHeight: 340,
  },
  option: {
    alignItems: "center",
    borderBottomColor: "#eeeeee",
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    justifyContent: "space-between",
    minHeight: 54,
  },
  optionText: {
    color: colors.ink,
    fontFamily: fonts.medium,
    fontSize: 15.5,
  },
  requestInput: {
    borderColor: "#e5e5e5",
    borderRadius: 12,
    borderWidth: 1,
    color: colors.ink,
    fontFamily: fonts.regular,
    fontSize: 15,
    height: 120,
    padding: 14,
  },
  sheetButton: {
    marginHorizontal: 0,
    marginTop: 20,
    marginBottom: 12,
  },
});
