import { cn } from "@/lib/utils";
import * as React from "react";

type TypographyProps = {
  children: React.ReactNode;
  className?: string;
};

const headingStyles = [
  "scroll-m-20 text-4xl font-bold text-balance text-neutral-900 dark:text-neutral-50", // H1
  "scroll-m-20 text-3xl font-semibold text-neutral-900 dark:text-neutral-50", // H2
  "scroll-m-20 text-2xl font-bold text-balance text-neutral-900 dark:text-neutral-50", // H3
  "scroll-m-20 text-xl font-semibold text-balance text-neutral-900 dark:text-neutral-50", // H4
  "scroll-m-20 text-lg font-medium text-balance text-neutral-900 dark:text-neutral-50", // H5
  "scroll-m-20 text-base tracking-tight font-medium text-balance text-neutral-900 dark:text-neutral-50", // H6
];

function Heading({
  as,
  level,
  children,
  className,
}: TypographyProps & { as: any; level: number }) {
  const Tag = as as React.ElementType;
  return (
    <Tag className={cn(headingStyles[level - 1], className)}>
      {children}
    </Tag>
  );
}

export function H1(props: TypographyProps) {
  return <Heading as="h1" level={1} {...props} />;
}
export function H2(props: TypographyProps) {
  return <Heading as="h2" level={2} {...props} />;
}
export function H3(props: TypographyProps) {
  return <Heading as="h3" level={3} {...props} />;
}
export function H4(props: TypographyProps) {
  return <Heading as="h4" level={4} {...props} />;
}
export function H5(props: TypographyProps) {
  return <Heading as="h5" level={5} {...props} />;
}
export function H6(props: TypographyProps) {
  return <Heading as="h6" level={6} {...props} />;
}

export function P({ children, className }: TypographyProps) {
  return (
    <p className={cn("leading-5 text-neutral-600 dark:text-neutral-300 tracking-tight text-sm", className)}>
      {children}
    </p>
  );
}

