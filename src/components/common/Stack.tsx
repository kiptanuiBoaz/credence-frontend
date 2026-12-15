import type { CSSProperties } from "react";
import MaterialStack, { type StackProps } from "@mui/material/Stack";

type TFlexStackProps = StackProps &
  Pick<CSSProperties, "alignItems" | "justifyContent" | "flexWrap">;

export function Stack({
  alignItems,
  justifyContent,
  flexWrap,
  sx,
  ...props
}: TFlexStackProps) {
  const styles = Array.isArray(sx) ? sx : sx ? [sx] : [];

  return (
    <MaterialStack
      {...props}
      sx={[...styles, { alignItems, justifyContent, flexWrap }]}
    />
  );
}
