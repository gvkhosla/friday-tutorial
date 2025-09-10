import React from "react";
import { IconProps } from "../types";

const RocketIcon: React.FC<IconProps> = ({ color = "currentColor", ...props }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill={color}
      {...props}
    >
      <path d="M12 2c2.7 0 6.5 1.8 6.5 1.8s.7 3.8-1 6.5l3 3-2 2-3-3c-2.7 1.7-6.5 1-6.5 1S2 14.7 2 12c0-4 8-10 10-10zm-1 11a1 1 0 102 0 1 1 0 00-2 0zm-3.5 3.5l-2 4.5 4.5-2L7.5 16.5z" />
    </svg>
  );
};

export default RocketIcon;
