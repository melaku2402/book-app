import { Eye, EyeOff, type LucideIcon } from "lucide-react-native";
import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";
import { colors, fonts } from "@/theme";

type AuthFieldProps = Omit<TextInputProps, "style" | "secureTextEntry"> & {
  icon: LucideIcon;
  error?: string;
  /** Password field: hides the text and shows a show / hide toggle. */
  secure?: boolean;
};

export default function AuthField({
  icon: Icon,
  error,
  secure,
  ...input
}: AuthFieldProps) {
  const [hidden, setHidden] = useState(true);

  return (
    <View style={styles.wrap}>
      <View style={[styles.field, !!error && styles.fieldError]}>
        <View style={styles.icon}>
          <Icon color={colors.gray} size={20} strokeWidth={1.8} />
        </View>
        <TextInput
          {...input}
          placeholderTextColor="#9A9A9C"
          secureTextEntry={secure && hidden}
          style={styles.input}
        />
        {secure ? (
          <Pressable
            accessibilityLabel={hidden ? "Show password" : "Hide password"}
            accessibilityRole="button"
            hitSlop={10}
            onPress={() => setHidden((current) => !current)}
            style={styles.eye}
          >
            {hidden ? (
              <Eye color={colors.gray} size={20} strokeWidth={1.8} />
            ) : (
              <EyeOff color={colors.gray} size={20} strokeWidth={1.8} />
            )}
          </Pressable>
        ) : null}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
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
  },
  fieldError: {
    borderColor: colors.red,
  },
  icon: {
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
  eye: {
    alignItems: "center",
    justifyContent: "center",
    width: 50,
  },
  error: {
    color: colors.red,
    fontFamily: fonts.regular,
    fontSize: 12,
    marginLeft: 6,
    marginTop: 5,
  },
});