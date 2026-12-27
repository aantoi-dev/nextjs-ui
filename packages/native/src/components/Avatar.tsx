import { useState } from "react";
import { Image, StyleSheet, View } from "react-native";
import { tokens, useTheme } from "../theme";
import { Text } from "./Text";

export type AvatarSize = "sm" | "md" | "lg" | "xl";

export interface AvatarProps {
  /** Person's name: used for the label and the initials fallback. */
  name: string;
  /** Image URL. Falls back to initials when missing or when it fails to load. */
  src?: string;
  /** @default "md" */
  size?: AvatarSize;
  /** Hides the avatar from screen readers (e.g. when a parent already has a label). */
  decorative?: boolean;
}

const SIZES = { sm: [28, 11], md: [32, 12], lg: [40, 14], xl: [48, 17] } as const;

/** Initials from a name: "Ada Lovelace" → "AL", "ada" → "A". */
export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return (first + last).toUpperCase();
}

/** Round profile picture with an initials fallback. */
export function Avatar({ name, src, size = "md", decorative = false }: AvatarProps) {
  const { colors } = useTheme();
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [box, fontSize] = SIZES[size];
  return (
    <View
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": name })}
      style={[
        styles.avatar,
        {
          width: box,
          height: box,
          borderColor: colors.border,
          backgroundColor: colors.accentSubtle,
        },
      ]}
    >
      {!!src && failedSrc !== src ? (
        <Image source={{ uri: src }} style={styles.image} onError={() => setFailedSrc(src)} />
      ) : (
        <Text
          weight="semibold"
          tone="accent"
          allowFontScaling={false}
          style={{ fontSize, lineHeight: fontSize + 2 }}
        >
          {getInitials(name)}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderWidth: 1,
    borderRadius: tokens.radius.full,
  },
  image: { width: "100%", height: "100%" },
});
