import React from "react";

type CardProps = {
  children?: React.ReactNode;
  onClick?: () => void;
  width?: string | number;
  className?: string;
};

const Card = ({ children, onClick, width, className }: CardProps) => {
  return (
    <div
      className={`rounded-2xl border border-slate-200 shadow-sm transition-shadow duration-200 hover:shadow-md overflow-hidden ${className || ""}`}
      role={onClick ? "button" : undefined}
      onClick={onClick}
      style={{ width: width || "100%" }}
    >
      {children}
    </div>
  );
};

export default Card;
