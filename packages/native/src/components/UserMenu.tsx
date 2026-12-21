import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens, useTheme } from "../theme";
import { Avatar } from "./Avatar";
import type { IconComponent } from "./Icon";
import { Overlay } from "./Overlay";
import { Text } from "./Text";

export interface UserMenuItem {
  label: string;
  onSelect: () => void;
  icon?: IconComponent;
  /** Red styling for destructive actions such as signing out. */
  variant?: "default" | "danger";
  /** Draws a separator above this entry. */
  separatorBefore?: boolean;
  testID?: string;
}

export interface UserMenuProps {
  user: { name: string; email?: string; image?: string };
  items: UserMenuItem[];
  /** Accessible label of the avatar button. @default "Menu du compte" */
  triggerLabel?: string;
  testID?: string;
}

/** Avatar button that opens the account menu under the bar. */
export function UserMenu({ user, items, triggerLabel = "Menu du compte", testID }: UserMenuProps) {
  const { colors, shadow } = useTheme();
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Pressable
        role="button"
        aria-label={`${triggerLabel} (${user.name})`}
        aria-expanded={open}
        testID={testID}
        hitSlop={6}
        onPress={() => setOpen(true)}
        style={[styles.trigger, { borderColor: open ? colors.accent : "transparent" }]}
      >
        <Avatar name={user.name} src={user.image} decorative />
      </Pressable>
      <Overlay
        open={open}
        onClose={close}
        dimmed={false}
        style={{
          alignItems: "flex-end",
          paddingTop: insets.top + tokens.navbarHeight - tokens.space[1],
          paddingHorizontal: tokens.space[2],
        }}
      >
        <View
          role="menu"
          aria-label={triggerLabel}
          onAccessibilityEscape={close}
          style={[
            styles.menu,
            {
              backgroundColor: colors.bgElevated,
              borderColor: colors.border,
              boxShadow: shadow.lg,
            },
          ]}
        >
          <View style={styles.header}>
            <Avatar name={user.name} src={user.image} size="lg" decorative />
            <View style={styles.identity}>
              <Text size="sm" weight="semibold">
                {user.name}
              </Text>
              {!!user.email && (
                <Text size="xs" tone="muted" numberOfLines={1}>
                  {user.email}
                </Text>
              )}
            </View>
          </View>
          {items.map((item, index) => {
            const { icon: Icon } = item;
            const danger = item.variant === "danger";
            return (
              <View key={item.label}>
                {(index === 0 || item.separatorBefore) && (
                  <View style={[styles.separator, { backgroundColor: colors.border }]} />
                )}
                <Pressable
                  role="menuitem"
                  testID={item.testID}
                  onPress={() => {
                    close();
                    item.onSelect();
                  }}
                  style={({ pressed }) => [
                    styles.item,
                    pressed && { backgroundColor: colors.bgMuted },
                  ]}
                >
                  {Icon && <Icon size={16} color={danger ? colors.danger : colors.fgMuted} />}
                  <Text size="sm" tone={danger ? "danger" : "default"}>
                    {item.label}
                  </Text>
                </Pressable>
              </View>
            );
          })}
        </View>
      </Overlay>
    </>
  );
}

const styles = StyleSheet.create({
  trigger: { padding: 1, borderWidth: 2, borderRadius: tokens.radius.full },
  menu: {
    minWidth: 240,
    maxWidth: "100%",
    padding: tokens.space[1],
    borderWidth: 1,
    borderRadius: tokens.radius.lg,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: tokens.space[3],
    padding: tokens.space[2],
    paddingBottom: tokens.space[3],
  },
  identity: { flexShrink: 1 },
  separator: { height: 1, marginVertical: tokens.space[1], marginHorizontal: -tokens.space[1] },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: tokens.space[2],
    minHeight: 44,
    paddingHorizontal: tokens.space[2],
    borderRadius: tokens.radius.md,
  },
});
