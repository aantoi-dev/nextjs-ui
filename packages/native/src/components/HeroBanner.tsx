import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import Svg, { Defs, LinearGradient, Rect, Stop } from "react-native-svg";
import { tokens, useTheme } from "../theme";
import type { IconComponent } from "./Icon";
import { Heading, Text } from "./Text";

export interface HeroBannerProps {
  title: string;
  /** Small mono line above the title, e.g. "Programme force". */
  eyebrow?: string;
  description?: string;
  /** A row under the description, typically `HeroBannerChip`s. */
  meta?: ReactNode;
  /** Background covering the banner, e.g. an image. A warm gradient when missing. */
  media?: ReactNode;
  /** Content under the photo, e.g. a `Progress` and a `Button`. */
  aside?: ReactNode;
  /** Element at the top left, e.g. `<IconButton variant="overlay" …/>`. */
  previous?: ReactNode;
  /** Element at the top right. */
  next?: ReactNode;
}

const DARK = "rgb(12, 10, 9)";

/** Banner with a photo, a dark gradient for legibility and the text at the bottom. */
export function HeroBanner({
  title,
  eyebrow,
  description,
  meta,
  media,
  aside,
  previous,
  next,
}: HeroBannerProps) {
  const { colors } = useTheme();
  return (
    <View>
      <View style={styles.media}>
        <View style={StyleSheet.absoluteFill} aria-hidden>
          {media ?? <Gradient />}
        </View>
        <View style={StyleSheet.absoluteFill} aria-hidden>
          <Scrim />
        </View>
        <View style={styles.content}>
          {!!eyebrow && (
            <Text size="xs" mono weight="medium" style={styles.eyebrow}>
              {eyebrow}
            </Text>
          )}
          <Heading level={1} style={styles.title}>
            {title}
          </Heading>
          {!!description && (
            <Text size="sm" style={styles.description}>
              {description}
            </Text>
          )}
          {!!meta && <View style={styles.meta}>{meta}</View>}
        </View>
        {/* Last, so that the text never covers the buttons. */}
        {!!previous && <View style={[styles.arrow, { left: tokens.space[3] }]}>{previous}</View>}
        {!!next && <View style={[styles.arrow, { right: tokens.space[3] }]}>{next}</View>}
      </View>
      {!!aside && (
        <View
          style={[styles.aside, { backgroundColor: colors.bgElevated, borderColor: colors.border }]}
        >
          {aside}
        </View>
      )}
    </View>
  );
}

function Gradient() {
  return (
    <Svg width="100%" height="100%">
      <Defs>
        <LinearGradient id="vulcan-hero" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#1f140f" />
          <Stop offset="0.45" stopColor="#4a1d0c" />
          <Stop offset="0.8" stopColor="#a8400f" />
          <Stop offset="1" stopColor="#e8790f" />
        </LinearGradient>
      </Defs>
      <Rect width="100%" height="100%" fill="url(#vulcan-hero)" />
    </Svg>
  );
}

function Scrim() {
  return (
    <Svg width="100%" height="100%">
      <Defs>
        <LinearGradient id="vulcan-scrim" x1="0" y1="1" x2="0" y2="0">
          <Stop offset="0" stopColor={DARK} stopOpacity="0.88" />
          <Stop offset="0.45" stopColor={DARK} stopOpacity="0.45" />
          <Stop offset="1" stopColor={DARK} stopOpacity="0.05" />
        </LinearGradient>
      </Defs>
      <Rect width="100%" height="100%" fill="url(#vulcan-scrim)" />
    </Svg>
  );
}

/** Translucent pill for the `meta` row of a `HeroBanner`. */
export function HeroBannerChip({
  icon: Icon,
  children,
}: {
  icon?: IconComponent;
  children: string;
}) {
  return (
    <View style={styles.chip}>
      {Icon && <Icon size={13} color="#ffffff" />}
      <Text weight="medium" style={styles.chipText}>
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  media: { minHeight: 360, justifyContent: "flex-end", overflow: "hidden" },
  arrow: { position: "absolute", top: tokens.space[3] },
  content: {
    gap: tokens.space[2],
    paddingTop: 72,
    paddingHorizontal: tokens.space[4],
    paddingBottom: 20,
  },
  eyebrow: {
    fontSize: 11,
    letterSpacing: 1.3,
    textTransform: "uppercase",
    color: tokens.onPhoto.eyebrow,
  },
  title: { fontSize: 34, lineHeight: 36, color: "#ffffff" },
  description: { color: "rgba(255, 255, 255, 0.82)" },
  meta: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 2 },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    minHeight: 28,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: tokens.radius.full,
    borderColor: "rgba(255, 255, 255, 0.3)",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  chipText: { fontSize: 13, lineHeight: 18, color: "#ffffff" },
  aside: { gap: tokens.space[3], padding: tokens.space[4], borderBottomWidth: 1 },
});
