import type { ReactNode } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens, useTheme } from "../theme";
import type { IconComponent } from "./Icon";
import { Text } from "./Text";

export interface NavbarProps {
  /** Logo, on the left. */
  logo: ReactNode;
  /** Right-hand area, typically a theme button and a `UserMenu`. */
  profile?: ReactNode;
}

/** Bar at the top of the app. Opaque: the web's blur would cost too much on a phone. */
export function Navbar({ logo, profile }: NavbarProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        paddingTop: insets.top,
        backgroundColor: colors.bg,
        borderBottomWidth: 1,
        borderColor: colors.border,
      }}
    >
      <View style={styles.bar}>
        {logo}
        <View style={styles.end}>{profile}</View>
      </View>
    </View>
  );
}

export interface TabBarItem {
  key: string;
  label: string;
  icon: IconComponent;
  active: boolean;
  onPress: () => void;
  testID?: string;
  /** Count on the icon, e.g. unread messages. Hidden at 0; "99+" above 99. */
  badge?: number;
  /** Spoken text of the badge. @default (n) => `${n} non lu(s)` */
  badgeLabel?: (count: number) => string;
}

const unread = (n: number) => `${n} non lu${n > 1 ? "s" : ""}`;

/** Main navigation, at the bottom of the screen. The same on both systems. */
export function TabBar({ items, label }: { items: TabBarItem[]; label: string }) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <View
      role="tablist"
      aria-label={label}
      style={[
        styles.tabs,
        { paddingBottom: insets.bottom, backgroundColor: colors.bg, borderColor: colors.border },
      ]}
    >
      {items.map(
        ({
          key,
          label: name,
          icon: Icon,
          active,
          onPress,
          testID,
          badge = 0,
          badgeLabel = unread,
        }) => (
          <Pressable
            key={key}
            role="tab"
            aria-selected={active}
            aria-label={badge > 0 ? `${name}, ${badgeLabel(badge)}` : name}
            testID={testID}
            onPress={onPress}
            style={styles.tab}
          >
            <View style={[styles.pill, active && { backgroundColor: colors.accentSubtle }]}>
              <Icon size={20} color={active ? colors.accent : colors.fgMuted} />
              {badge > 0 && (
                <View
                  aria-hidden
                  style={[
                    styles.badge,
                    { backgroundColor: colors.accentSolid, borderColor: colors.bg },
                  ]}
                >
                  <Text
                    size="xs"
                    weight="semibold"
                    style={[styles.badgeText, { color: colors.accentFg }]}
                  >
                    {badge > 99 ? "99+" : badge}
                  </Text>
                </View>
              )}
            </View>
            <Text
              size="xs"
              weight={active ? "semibold" : "medium"}
              tone={active ? "accent" : "muted"}
              numberOfLines={1}
              maxFontSizeMultiplier={1.4}
            >
              {name}
            </Text>
          </Pressable>
        ),
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    minHeight: tokens.navbarHeight,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: tokens.space[4],
    paddingHorizontal: tokens.space[4],
  },
  end: { flexDirection: "row", alignItems: "center", gap: tokens.space[2] },
  tabs: { flexDirection: "row", borderTopWidth: 1 },
  tab: { flex: 1, alignItems: "center", gap: 2, paddingTop: 8, paddingBottom: 6 },
  pill: { paddingHorizontal: 18, paddingVertical: 4, borderRadius: tokens.radius.full },
  badge: {
    position: "absolute",
    top: -4,
    left: 34,
    minWidth: 20,
    height: 20,
    paddingHorizontal: 5,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: tokens.radius.full,
    borderWidth: 2,
  },
  badgeText: { fontSize: 11, lineHeight: 13, fontVariant: ["tabular-nums"] },
});
