import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "hover" | "bordered";
  padding?: "sm" | "md" | "lg";
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  variant = "default",
  padding = "md",
}) => {
  const baseClasses = "bg-white rounded-lg border border-gray-200";

  const variantClasses = {
    default: "",
    hover:
      "transition-all duration-200 hover:shadow-lg hover:-translate-y-1 cursor-pointer",
    bordered: "border-2 border-gray-300",
  };

  const paddingClasses = {
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  };

  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${paddingClasses[padding]} ${className}`;

  return <div className={combinedClasses}>{children}</div>;
};
