import { router, useLocalSearchParams } from "expo-router";
import { Lock, Mail } from "lucide-react-native";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import AuthField from "@/components/auth/AuthField";
import ScreenHeader from "@/components/ScreenHeader";
import Button from "@/components/ui/Button";
import ScreenFooter from "@/components/ui/ScreenFooter";
import { finishAuth } from "@/lib/auth-redirect";
import { isValidEmail } from "@/lib/validation";
import { useAuth } from "@/store/auth-context";
import { colors, fonts } from "@/theme";

type Errors = { email?: string; password?: string };

export default function LoginScreen() {
  const { redirect } = useLocalSearchParams<{ redirect?: string }>();
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    const found: Errors = {};
    if (!isValidEmail(email)) found.email = "Enter a valid email address";
    if (!password) found.password = "Enter your password";

    setErrors(found);
    setFormError(null);
    if (Object.keys(found).length > 0) return;

    setBusy(true);
    try {
      await signIn(email, password);
      finishAuth(redirect);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Something went wrong.");
      setBusy(false);
    }
  };

  const goToSignUp = () =>
    router.replace({
      pathname: "/sign-up",
      params: redirect ? { redirect } : {},
    });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.screen}
    >
      <ScreenHeader title="Log In" />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>Welcome Back</Text>
        <Text style={styles.subheading}>Log in to book your perfect stay.</Text>

        {formError ? (
          <View style={styles.banner}>
            <Text style={styles.bannerText}>{formError}</Text>
          </View>
        ) : null}

        <AuthField
          autoCapitalize="none"
          autoComplete="email"
          autoCorrect={false}
          error={errors.email}
          icon={Mail}
          keyboardType="email-address"
          onChangeText={(value) => {
            setEmail(value);
            setErrors((current) => ({ ...current, email: undefined }));
          }}
          placeholder="Email Address"
          value={email}
        />
        <AuthField
          autoCapitalize="none"
          autoComplete="current-password"
          error={errors.password}
          icon={Lock}
          onChangeText={(value) => {
            setPassword(value);
            setErrors((current) => ({ ...current, password: undefined }));
          }}
          onSubmitEditing={submit}
          placeholder="Password"
          returnKeyType="done"
          secure
          value={password}
        />

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push("/forgot-password")}
          style={styles.forgot}
        >
          <Text style={styles.link}>Forgot password?</Text>
        </Pressable>

        <View style={styles.switchRow}>
          <Text style={styles.switchText}>Don't have an account? </Text>
          <Pressable accessibilityRole="button" onPress={goToSignUp}>
            <Text style={styles.link}>Sign Up</Text>
          </Pressable>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => {
            setEmail("demo@hotel.com");
            setPassword("123456");
            setErrors({});
            setFormError(null);
          }}
          style={styles.demo}
        >
          <Text style={styles.demoTitle}>Demo account (temporary)</Text>
          <Text style={styles.demoText}>
            demo@hotel.com / 123456 — tap to fill. Removed when the real server
            is connected.
          </Text>
        </Pressable>
      </ScrollView>
      <ScreenFooter>
        <Button loading={busy} onPress={submit} title="LOG IN" />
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
    paddingBottom: 20,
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
    marginBottom: 26,
    marginTop: 6,
  },
  banner: {
    backgroundColor: colors.blush,
    borderRadius: 12,
    marginBottom: 16,
    padding: 14,
  },
  bannerText: {
    color: colors.red,
    fontFamily: fonts.medium,
    fontSize: 13.5,
  },
  forgot: {
    alignSelf: "flex-end",
    paddingVertical: 4,
  },
  link: {
    color: colors.red,
    fontFamily: fonts.semibold,
    fontSize: 14,
  },
  switchRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 26,
  },
  switchText: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 14,
  },
  demo: {
    backgroundColor: "#F7F7F8",
    borderRadius: 12,
    marginTop: 30,
    padding: 14,
  },
  demoTitle: {
    color: colors.ink,
    fontFamily: fonts.semibold,
    fontSize: 13,
  },
  demoText: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 12.5,
    lineHeight: 18,
    marginTop: 4,
  },
});