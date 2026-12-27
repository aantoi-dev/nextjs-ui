import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { tokens, useTheme } from "../theme";
import { Button } from "./Button";
import { Glyph, type IconComponent } from "./Icon";
import { Progress } from "./Progress";
import { Text } from "./Text";

export type UploadStatus = "waiting" | "uploading" | "done" | "error";

export interface UploadItem {
  key: string;
  /** File name, e.g. "squat-face.mp4". */
  name: string;
  /** Readable size, e.g. "42 Mo". */
  size?: string;
  status: UploadStatus;
  /** From 0 to 100, while uploading. */
  progress?: number;
  /** Why it failed, e.g. "Trop lourd : 500 Mo maximum." */
  error?: string;
  /** Icon of the kind of file (photo, video…), drawn in grey. */
  icon?: IconComponent;
}

export interface UploadListLabels {
  waiting: string;
  done: string;
  error: string;
  remove: string;
  retry: string;
}

export interface UploadListProps {
  items: UploadItem[];
  /** Takes a failed or finished item off the list. */
  onRemove?: (key: string) => void;
  /** Tries a failed item again. */
  onRetry?: (key: string) => void;
  /** French by default. */
  labels?: Partial<UploadListLabels>;
  style?: StyleProp<ViewStyle>;
}

const LABELS: UploadListLabels = {
  waiting: "En attente",
  done: "Ajouté",
  error: "Échec",
  remove: "Retirer",
  retry: "Réessayer",
};

/** Files being sent: a bar while uploading, the reason and actions when one fails. */
export function UploadList({ items, onRemove, onRetry, labels, style }: UploadListProps) {
  const { colors } = useTheme();
  const l = { ...LABELS, ...labels };
  return (
    <View role="list" style={style}>
      {items.map((item) => {
        const failed = item.status === "error";
        const pct = Math.round(item.progress ?? 0);
        const status =
          item.status === "uploading"
            ? `${pct} %`
            : item.status === "done"
              ? l.done
              : item.status === "waiting"
                ? l.waiting
                : l.error;
        const Icon = item.icon;
        return (
          <View
            key={item.key}
            role="listitem"
            style={[styles.item, { borderColor: colors.border }]}
          >
            <View style={styles.line}>
              {failed ? (
                <Glyph name="warning" size={17} color={colors.danger} />
              ) : (
                Icon && <Icon size={17} color={colors.fgMuted} />
              )}
              <Text size="sm" numberOfLines={1} style={styles.flex}>
                {item.name}
                {!!item.size && <Text size="sm" tone="subtle">{`  ${item.size}`}</Text>}
              </Text>
              <Text
                size="xs"
                mono
                tone={failed ? "danger" : item.status === "done" ? "success" : "muted"}
              >
                {status}
              </Text>
            </View>
            {item.status === "uploading" && (
              <Progress
                size="sm"
                value={pct}
                label={`Envoi de ${item.name}`}
                valueText={`${pct} %`}
                successOnComplete={false}
              />
            )}
            {failed && (
              <View style={styles.line}>
                <Text size="xs" tone="danger" style={styles.flex}>
                  {item.error}
                </Text>
                {onRetry && (
                  <Button size="sm" variant="ghost" onPress={() => onRetry(item.key)}>
                    {l.retry}
                  </Button>
                )}
                {onRemove && (
                  <Button
                    size="sm"
                    variant="secondary"
                    aria-label={`${l.remove} ${item.name}`}
                    onPress={() => onRemove(item.key)}
                  >
                    {l.remove}
                  </Button>
                )}
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  item: { gap: 6, paddingVertical: 11, borderTopWidth: 1 },
  line: { flexDirection: "row", alignItems: "center", gap: tokens.space[2] },
  flex: { flex: 1 },
});
