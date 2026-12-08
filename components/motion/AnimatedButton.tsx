"use client";

import Link from "next/link";
import { ReactNode } from "react";
import { motion } from "framer-motion";

type Variant = "primary" | "secondary" | "tertiary" | "ghost";

type AnimatedButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: Variant;
  className?: string;
  disabled?: boolean;
};

const variantClass: Record<Variant, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  tertiary: "btn-tertiary",
  ghost: "btn-ghost",
};

export default function AnimatedButton({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  disabled = false,
}: AnimatedButtonProps) {
  const classes = `${variantClass[variant]} relative overflow-hidden group ${className}`;

  const content = (
    <>
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
    </>
  );

  const motionProps = {
    whileHover: disabled ? undefined : { scale: 1.03, y: -2 },
    whileTap: disabled ? undefined : { scale: 0.98 },
    transition: { type: "spring" as const, stiffness: 400, damping: 25 },
  };

  if (href) {
    const wrapperClass = className.includes("w-full") ? "block w-full" : "inline-block";
    return (
      <motion.div {...motionProps} className={wrapperClass}>
        <Link href={href} className={classes}>
          {content}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}
