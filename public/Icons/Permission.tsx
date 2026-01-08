import { SvgIconProps } from "@mui/material/SvgIcon";
import SvgIcon from "./SvgIcon";

interface PermissionProps {
  color?: SvgIconProps["color"];
  size?: SvgIconProps["fontSize"];
}

export default function Permission({ color, size }: PermissionProps) {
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
          d="M6.21345 8.85429H8.27345V13.6543C8.27345 14.361 9.15344 14.6943 9.62011 14.161L14.6668 8.42762C15.1068 7.92762 14.7535 7.14762 14.0868 7.14762H12.0268V2.34762C12.0268 1.64096 11.1468 1.30762 10.6801 1.84096L5.63346 7.57429C5.20012 8.07429 5.55345 8.85429 6.21345 8.85429Z"
          stroke="#1E40AE"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.66667 2.66602H1"
          stroke="#1E40AE"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5 13.334H1"
          stroke="#1E40AE"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3 8H1"
          stroke="#1E40AE"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </SvgIcon>
  );
}
