import { router } from "expo-router";
import { Mail, MailCheck } from "lucide-react-native";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import AuthField from "@/components/auth/AuthField";
import ScreenHeader from "@/components/ScreenHeader";
import Button from "@/components/ui/Button";
import ScreenFooter from "@/components/ui/ScreenFooter";
import { requestPasswordReset } from "@/lib/api";
import { isValidEmail } from "@/lib/validation";
import { colors, fonts } from "@/theme";

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async () => {
    if (!isValidEmail(email)) {
      setError("Enter a valid email address");
      return;
    }

    setError(undefined);
    setBusy(true);
    try {
      await requestPasswordReset(email);
      setSent(true);
    } catch {
      setError("Could not send the email. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.screen}
    >
      <ScreenHeader title="Forgot Password" />

      {sent ? (
        <View style={styles.sent}>
          <View style={styles.sentCircle}>
            <MailCheck color={colors.red} size={36} strokeWidth={1.8} />
          </View>
          <Text style={styles.sentTitle}>Check your email</Text>
          <Text style={styles.sentText}>
            If an account exists for {email.trim()}, we sent a link to reset the
            password.
          </Text>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.heading}>Reset Password</Text>
          <Text style={styles.subheading}>
            Enter your email and we will send you a link to choose a new
            password.
          </Text>
          <AuthField
            autoCapitalize="none"
            autoComplete="email"
            autoCorrect={false}
            error={error}
            icon={Mail}
            keyboardType="email-address"
            onChangeText={(value) => {
              setEmail(value);
              setError(undefined);
            }}
            onSubmitEditing={submit}
            placeholder="Email Address"
            returnKeyType="done"
            value={email}
          />
        </ScrollView>
      )}

      <ScreenFooter>
        {sent ? (
          <Button onPress={() => router.back()} title="BACK TO LOG IN" />
        ) : (
          <Button loading={busy} onPress={submit} title="SEND RESET LINK" />
        )}
      </ScreenFooter>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.white,
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  heading: {
    color: colors.ink,
    fontFamily: fonts.bold,
    fontSize: 28,
  },
  subheading: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 14.5,
    lineHeight: 21,
    marginBottom: 26,
    marginTop: 6,
  },
  sent: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 40,
  },
  sentCircle: {
    alignItems: "center",
    backgroundColor: colors.blush,
    borderRadius: 48,
    height: 96,
    justifyContent: "center",
    width: 96,
  },
  sentTitle: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 20,
    marginTop: 22,
  },
  sentText: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
    textAlign: "center",
  },
});