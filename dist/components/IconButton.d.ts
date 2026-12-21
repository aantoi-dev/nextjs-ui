import { type PressableProps, type StyleProp, type ViewStyle } from "react-native";
import type { IconComponent } from "./Icon";
export type IconButtonVariant = "ghost" | "secondary" | "overlay";
export type IconButtonSize = "sm" | "md" | "lg";
export interface IconButtonProps extends Omit<PressableProps, "children" | "style"> {
    /** Accessible name, required since the button shows only an icon. */
    label: string;
    icon: IconComponent;
    /** `overlay`: round and translucent, on top of a photo. @default "ghost" */
    variant?: IconButtonVariant;
    /** sm 32, md 40, lg 48. @default "md" */
    size?: IconButtonSize;
    style?: StyleProp<ViewStyle>;
}
/** Button that shows only an icon. */
export declare function IconButton({ label, icon: Icon, variant, size, disabled, style, ...props }: IconButtonProps): import("react").JSX.Element;
