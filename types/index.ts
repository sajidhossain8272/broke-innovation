export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type WithClassName<T = unknown> = T & {
  className?: string;
};
