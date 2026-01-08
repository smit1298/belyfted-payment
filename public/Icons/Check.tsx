import { SvgIconProps } from "@mui/material/SvgIcon";
import SvgIcon from "./SvgIcon";

interface CheckProps {
  color?: SvgIconProps["color"];
  size?: SvgIconProps["fontSize"];
}

export default function Check({ color, size }: CheckProps) {
  return (
    <SvgIcon color={color} fontSize={size}>
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M13.3334 4L6.00008 11.3333L2.66675 8"
          stroke="#22C45E"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </SvgIcon>
  );
}
