import React from "react";
import MuiSvgIcon, { SvgIconProps } from "@mui/material/SvgIcon";

interface SvgIconComponentProps extends SvgIconProps {
  children: React.ReactNode;
}

export default function SvgIcon({
  color,
  fontSize,
  children,
  ...rest
}: SvgIconComponentProps) {
  const isMuiFontSize =
    fontSize === "small" ||
    fontSize === "medium" ||
    fontSize === "large" ||
    fontSize === "inherit";

  return (
    <MuiSvgIcon
      color={color}
      fontSize={isMuiFontSize ? fontSize : "medium"}
      sx={isMuiFontSize ? undefined : { fontSize }}
      {...rest}
    >
      {children}
    </MuiSvgIcon>
  );
}
