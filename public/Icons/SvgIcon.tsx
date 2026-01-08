import React from "react";
import MuiSvgIcon, { SvgIconProps } from "@mui/material/SvgIcon";

interface SvgIconComponentProps extends Omit<SvgIconProps, "fontSize"> {
  children: React.ReactNode;
  fontSize?: SvgIconProps["fontSize"] | number;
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
