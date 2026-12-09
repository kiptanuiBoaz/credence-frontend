import type { CSSProperties } from "react";
import MaterialStack, { type StackProps } from "@mui/material/Stack";

type FlexStackProps = StackProps &
  Pick<CSSProperties, "alignItems" | "justifyContent" | "flexWrap">;

export function Stack({
  alignItems,
  justifyContent,
  flexWrap,
  sx,
  ...props
}: FlexStackProps) {
  const styles = Array.isArray(sx) ? sx : sx ? [sx] : [];

  return (
    <MaterialStack
      {...props}
      sx={[...styles, { alignItems, justifyContent, flexWrap }]}
    />
  );
}
