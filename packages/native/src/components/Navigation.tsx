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
}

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
      {items.map(({ key, label: name, icon: Icon, active, onPress, testID }) => (
        <Pressable
          key={key}
          role="tab"
          aria-selected={active}
          aria-label={name}
          testID={testID}
          onPress={onPress}
          style={styles.tab}
        >
          <View style={[styles.pill, active && { backgroundColor: colors.accentSubtle }]}>
            <Icon size={20} color={active ? colors.accent : colors.fgMuted} />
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
      ))}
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
});
