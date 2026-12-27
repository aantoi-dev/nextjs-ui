import type { ReactElement, ReactNode } from "react";
import {
  Image,
  Pressable,
  SectionList,
  StyleSheet,
  View,
  type ImageSourcePropType,
  type SectionListProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { tokens, useTheme, withAlpha } from "../theme";
import { Glyph } from "./Icon";
import { Text } from "./Text";

/** "0:05", "1:05", "1:02:03". */
export function formatDuration(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
}

export type MediaKind = "photo" | "video";

export interface MediaTileProps {
  /** Accessible name, e.g. "Vidéo du 16 décembre, 0:14". */
  label: string;
  /** The thumbnail. Without it, `children` or a plain muted square. */
  source?: ImageSourcePropType;
  /** @default "photo" */
  kind?: MediaKind;
  /** Length of a video, in seconds: shown at the bottom right. */
  duration?: number;
  onPress?: () => void;
  /** Usually enters the selection mode. Also offered to screen readers as an action. */
  onLongPress?: () => void;
  /** Name of the long-press action for screen readers. @default "Sélectionner" */
  longPressLabel?: string;
  /** Selection mode: a round check at the top right, and the tile becomes a checkbox. */
  selectable?: boolean;
  selected?: boolean;
  /** Upload in progress, from 0 to 100: a dark veil and a bar. */
  progress?: number;
  /** Upload failed: short reason, e.g. "Trop lourd". Replaces the picture. */
  error?: string;
  /** Second line under the error, e.g. "612 Mo". */
  errorDetail?: string;
  /** Drawn preview when there is no `source`. */
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
}

/**
 * A square thumbnail of a photo or a video, in a `MediaGrid`. It shows the video length,
 * an upload in progress, a failed upload or, in selection mode, a check.
 */
export function MediaTile({
  label,
  source,
  kind = "photo",
  duration,
  onPress,
  onLongPress,
  longPressLabel = "Sélectionner",
  selectable = false,
  selected = false,
  progress,
  error,
  errorDetail,
  children,
  style,
}: MediaTileProps) {
  const { colors, fonts } = useTheme();
  const uploading = progress !== undefined && !error;
  const pct = Math.round(Math.min(Math.max(progress ?? 0, 0), 100));

  const a11y = selectable
    ? { role: "checkbox" as const, "aria-checked": selected }
    : { role: "button" as const };
  const status = error
    ? `, échec de l'envoi : ${error}`
    : uploading
      ? `, envoi en cours, ${pct} %`
      : "";

  return (
    <Pressable
      {...a11y}
      aria-label={`${label}${status}`}
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityActions={
        onLongPress && !selectable ? [{ name: "longpress", label: longPressLabel }] : undefined
      }
      onAccessibilityAction={(event) => {
        if (event.nativeEvent.actionName === "longpress") onLongPress?.();
      }}
      style={({ pressed }) => [
        styles.tile,
        { backgroundColor: colors.bgMuted, opacity: pressed && !selectable ? 0.85 : 1 },
        style,
      ]}
    >
      {error ? (
        <View
          style={[
            styles.fill,
            styles.error,
            { borderColor: colors.danger, backgroundColor: withAlpha(colors.danger, 0.08) },
          ]}
        >
          <Glyph name="warning" size={18} color={colors.danger} />
          <Text size="xs" weight="semibold" tone="danger" numberOfLines={2} style={styles.center}>
            {error}
          </Text>
          {!!errorDetail && (
            <Text size="xs" tone="muted" numberOfLines={1}>
              {errorDetail}
            </Text>
          )}
        </View>
      ) : (
        <>
          {source ? (
            <Image source={source} resizeMode="cover" style={styles.fill} aria-hidden />
          ) : (
            <View style={styles.fill} aria-hidden>
              {children}
            </View>
          )}
          {kind === "video" && duration !== undefined && !uploading && (
            <View style={styles.duration}>
              <Glyph name="play" size={9} color="#ffffff" strokeWidth={2} />
              <Text style={[styles.durationText, { fontFamily: fonts.mono.medium }]}>
                {formatDuration(duration)}
              </Text>
            </View>
          )}
          {uploading && (
            <View style={[styles.fill, styles.veil]}>
              <Text style={[styles.pct, { fontFamily: fonts.mono.medium }]}>{pct} %</Text>
              <View style={styles.track}>
                <View style={[styles.bar, { width: `${pct}%` }]} />
              </View>
            </View>
          )}
        </>
      )}
      {selectable && (
        <>
          {selected && (
            <View
              style={[styles.fill, styles.selectedRing, { borderColor: colors.accent }]}
              aria-hidden
            />
          )}
          <View
            aria-hidden
            style={[
              styles.check,
              selected
                ? { backgroundColor: colors.accentSolid, borderColor: "#ffffff" }
                : { backgroundColor: "rgba(0, 0, 0, 0.25)", borderColor: "#ffffff" },
            ]}
          >
            {selected && <Glyph name="check" size={14} color={colors.accentFg} strokeWidth={2.4} />}
          </View>
        </>
      )}
    </Pressable>
  );
}

export interface MediaSection<T> {
  /** Usually a day, e.g. "Mardi 16 décembre". */
  title: string;
  /** Shown at the right of the title, e.g. "9". */
  count?: string;
  data: T[];
}

export interface MediaGridProps<T> extends Omit<
  SectionListProps<T[], { title: string; count?: string; data: T[][] }>,
  "sections" | "renderItem" | "keyExtractor" | "renderSectionHeader"
> {
  sections: MediaSection<T>[];
  /** Usually a `MediaTile`; it is given its cell's size. */
  renderItem: (item: T, index: number) => ReactElement;
  keyExtractor: (item: T) => string;
  /** @default 3 */
  columns?: number;
  /** Space between thumbnails. @default 2 */
  gap?: number;
}

/**
 * Photos and videos in a grid of square thumbnails, grouped under titles (usually by day).
 * A virtualised list: it scrolls, so give it the room it should take (`style={{ flex: 1 }}`).
 */
export function MediaGrid<T>({
  sections,
  renderItem,
  keyExtractor,
  columns = 3,
  gap = 2,
  ...props
}: MediaGridProps<T>) {
  // SectionList renders rows: cut each section into rows of `columns` items.
  const rows = sections.map(({ title, count, data }) => ({
    title,
    count,
    data: Array.from({ length: Math.ceil(data.length / columns) }, (_, r) =>
      data.slice(r * columns, (r + 1) * columns),
    ),
  }));
  return (
    <SectionList
      sections={rows}
      keyExtractor={(row) => row.map(keyExtractor).join("|")}
      stickySectionHeadersEnabled={false}
      renderSectionHeader={({ section }) => (
        <MediaSectionHeader title={section.title} count={section.count} />
      )}
      SectionSeparatorComponent={SectionGap}
      renderItem={({ item: row, index: r, section }) => (
        <View style={[styles.row, { gap, marginBottom: gap }]}>
          {Array.from({ length: columns }, (_, c) => {
            const item = row[c];
            const index = r * columns + c;
            return (
              <View
                key={item ? keyExtractor(item) : `empty-${section.title}-${c}`}
                style={styles.cell}
              >
                {item !== undefined && renderItem(item, index)}
              </View>
            );
          })}
        </View>
      )}
      {...props}
    />
  );
}

const SectionGap = () => <View style={{ height: tokens.space[2] }} />;

function MediaSectionHeader({ title, count }: { title: string; count?: string }) {
  return (
    <View style={styles.header}>
      <Text role="heading" size="sm" weight="semibold" numberOfLines={1} style={styles.flex}>
        {title}
      </Text>
      {!!count && (
        <Text size="sm" tone="subtle">
          {count}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  tile: { aspectRatio: 1, overflow: "hidden" },
  fill: { ...StyleSheet.absoluteFill },
  center: { textAlign: "center" },
  flex: { flex: 1 },
  error: {
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    padding: tokens.space[2],
    borderWidth: 1.5,
    borderStyle: "dashed",
  },
  duration: {
    position: "absolute",
    right: 5,
    bottom: 5,
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    height: 20,
    paddingHorizontal: 6,
    borderRadius: 5,
    backgroundColor: "rgba(12, 10, 9, 0.62)",
  },
  durationText: { color: "#ffffff", fontSize: 11, lineHeight: 14 },
  veil: {
    justifyContent: "flex-end",
    gap: 5,
    padding: tokens.space[2],
    backgroundColor: "rgba(12, 10, 9, 0.55)",
  },
  pct: { color: "#ffffff", fontSize: 11.5, lineHeight: 15 },
  track: {
    height: 4,
    borderRadius: tokens.radius.full,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
  bar: { height: "100%", borderRadius: tokens.radius.full, backgroundColor: "#ffffff" },
  selectedRing: { borderWidth: 3, backgroundColor: "rgba(255, 255, 255, 0.18)" },
  check: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderRadius: tokens.radius.full,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: tokens.space[3],
    paddingHorizontal: tokens.space[4],
    paddingTop: tokens.space[2],
    paddingBottom: tokens.space[2],
  },
  row: { flexDirection: "row" },
  cell: { flex: 1 },
});
