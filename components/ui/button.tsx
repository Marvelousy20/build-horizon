import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const base =
  "inline-flex min-h-11 items-center justify-center px-4 text-center text-[15px] font-medium transition-colors duration-150 rounded-[2px]";

const variants = {
  solid: "bg-petrol text-chalk hover:bg-[#243b4c]",
  outline: "border border-petrol bg-transparent text-petrol hover:bg-petrol hover:text-chalk",
  inverse: "border border-chalk bg-transparent text-chalk hover:bg-chalk hover:text-petrol",
  quiet: "border border-mist bg-paper text-petrol hover:border-petrol",
} as const;

type Variant = keyof typeof variants;

export function ButtonLink({
  href,
  variant = "solid",
  className = "",
  children,
  ...props
}: {
  href: ComponentProps<typeof Link>["href"];
  variant?: Variant;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "solid",
  className = "",
  children,
  ...props
}: {
  variant?: Variant;
  className?: string;
  children: ReactNode;
} & ComponentProps<"button">) {
  return (
    <button className={`${base} ${variants[variant]} disabled:cursor-not-allowed disabled:border-mist disabled:bg-mist disabled:text-steel ${className}`} {...props}>
      {children}
    </button>
  );
}
