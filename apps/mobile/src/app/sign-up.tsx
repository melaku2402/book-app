import { router, useLocalSearchParams } from "expo-router";
import { Lock, Mail, User } from "lucide-react-native";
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
import { isValidEmail, MIN_PASSWORD_LENGTH } from "@/lib/validation";
import { useAuth } from "@/store/auth-context";
import { colors, fonts } from "@/theme";

type Values = {
  fullName: string;
  email: string;
  password: string;
  confirm: string;
};
type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = { fullName: "", email: "", password: "", confirm: "" };

function validate(values: Values): Errors {
  const errors: Errors = {};

  if (values.fullName.trim().length < 2) errors.fullName = "Enter your full name";
  if (!isValidEmail(values.email)) errors.email = "Enter a valid email address";
  if (values.password.length < MIN_PASSWORD_LENGTH)
    errors.password = `Use at least ${MIN_PASSWORD_LENGTH} characters`;
  if (values.confirm !== values.password) errors.confirm = "Passwords do not match";

  return errors;
}

export default function SignUpScreen() {
  const { redirect } = useLocalSearchParams<{ redirect?: string }>();
  const { signUp } = useAuth();
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const update = (key: keyof Values) => (value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const submit = async () => {
    const found = validate(values);
    setErrors(found);
    setFormError(null);
    if (Object.keys(found).length > 0) return;

    setBusy(true);
    try {
      await signUp({
        fullName: values.fullName,
        email: values.email,
        password: values.password,
      });
      finishAuth(redirect);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Something went wrong.");
      setBusy(false);
    }
  };

  const goToLogin = () =>
    router.replace({
      pathname: "/login",
      params: redirect ? { redirect } : {},
    });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.screen}
    >
      <ScreenHeader title="Sign Up" />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>Create Account</Text>
        <Text style={styles.subheading}>
          Sign up to book hotels and manage your stays.
        </Text>

        {formError ? (
          <View style={styles.banner}>
            <Text style={styles.bannerText}>{formError}</Text>
          </View>
        ) : null}

        <AuthField
          autoCapitalize="words"
          autoComplete="name"
          error={errors.fullName}
          icon={User}
          onChangeText={update("fullName")}
          placeholder="Full Name"
          value={values.fullName}
        />
        <AuthField
          autoCapitalize="none"
          autoComplete="email"
          autoCorrect={false}
          error={errors.email}
          icon={Mail}
          keyboardType="email-address"
          onChangeText={update("email")}
          placeholder="Email Address"
          value={values.email}
        />
        <AuthField
          autoCapitalize="none"
          autoComplete="new-password"
          error={errors.password}
          icon={Lock}
          onChangeText={update("password")}
          placeholder="Password"
          secure
          value={values.password}
        />
        <AuthField
          autoCapitalize="none"
          autoComplete="new-password"
          error={errors.confirm}
          icon={Lock}
          onChangeText={update("confirm")}
          onSubmitEditing={submit}
          placeholder="Confirm Password"
          returnKeyType="done"
          secure
          value={values.confirm}
        />

        <Text style={styles.terms}>
          By signing up you agree to our Terms of Service and Privacy Policy.
        </Text>

        <View style={styles.switchRow}>
          <Text style={styles.switchText}>Already have an account? </Text>
          <Pressable accessibilityRole="button" onPress={goToLogin}>
            <Text style={styles.link}>Log In</Text>
          </Pressable>
        </View>
      </ScrollView>
      <ScreenFooter>
        <Button loading={busy} onPress={submit} title="SIGN UP" />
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
  terms: {
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 12.5,
    lineHeight: 18,
    marginTop: 4,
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
});