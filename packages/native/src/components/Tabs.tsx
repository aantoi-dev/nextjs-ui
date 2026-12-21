import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentRef,
  type ReactNode,
} from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { useTheme } from "../theme";
import type { IconComponent } from "./Icon";
import { Text } from "./Text";

interface TabsState {
  value: string;
  onValueChange: (value: string) => void;
  onPlace: (value: string, x: number, width: number) => void;
}

const TabsContext = createContext<TabsState | null>(null);

export interface TabsListProps {
  value: string;
  onValueChange: (value: string) => void;
  /** Accessible name of the tab list, e.g. "Semaines". */
  label: string;
  children: ReactNode;
}

/**
 * Row of underlined tabs. It scrolls sideways when it does not fit, and keeps the chosen
 * tab in view. On the web, `Tabs` holds the value; here the list does, since the content
 * is ordinary React: render what the value asks for.
 */
export function TabsList({ value, onValueChange, label, children }: TabsListProps) {
  const { colors } = useTheme();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const [width, setWidth] = useState(0);
  const [places, setPlaces] = useState<Record<string, { x: number; width: number }>>({});
  const place = places[value];

  useEffect(() => {
    if (place && width) {
      scroll.current?.scrollTo({ x: Math.max(0, place.x - (width - place.width) / 2) });
    }
  }, [place, width]);

  const onPlace = (tab: string, x: number, tabWidth: number) =>
    setPlaces((current) =>
      current[tab]?.x === x && current[tab].width === tabWidth
        ? current
        : { ...current, [tab]: { x, width: tabWidth } },
    );

  return (
    <TabsContext.Provider value={{ value, onValueChange, onPlace }}>
      <View
        role="tablist"
        aria-label={label}
        style={{ borderBottomWidth: 1, borderColor: colors.border }}
      >
        <ScrollView
          ref={scroll}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
        >
          {children}
        </ScrollView>
      </View>
    </TabsContext.Provider>
  );
}

export interface TabsTriggerProps {
  value: string;
  /** Small icon before the label, e.g. a check for a finished step. */
  icon?: IconComponent;
  /** Accessible name, when the label is short, e.g. "S2". */
  label?: string;
  testID?: string;
  children: string;
}

export function TabsTrigger({ value, icon: Icon, label, testID, children }: TabsTriggerProps) {
  const { colors } = useTheme();
  const tabs = useContext(TabsContext);
  if (!tabs) throw new Error("TabsTrigger goes inside a TabsList");
  const active = tabs.value === value;
  return (
    <Pressable
      role="tab"
      aria-selected={active}
      aria-label={label}
      testID={testID}
      onPress={() => tabs.onValueChange(value)}
      onLayout={({ nativeEvent: { layout } }) => tabs.onPlace(value, layout.x, layout.width)}
      style={styles.tab}
    >
      {Icon && <Icon size={14} color={colors.successFg} />}
      <Text size="sm" weight={active ? "semibold" : "medium"} tone={active ? "default" : "subtle"}>
        {children}
      </Text>
      {active && <View style={[styles.line, { backgroundColor: colors.accent }]} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tab: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    minHeight: 48,
    paddingHorizontal: 14,
  },
  line: {
    position: "absolute",
    right: 10,
    bottom: 0,
    left: 10,
    height: 3,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
});
