"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { consoleHref } from "./consolePaths";
import { useViewer } from "./viewer";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

export function useConsoleHref(): (path?: string) => string {
  const { role } = useViewer();
  return (path = "/") => consoleHref(role, path);
}

export function ConsoleLink({ href, ...rest }: Props) {
  const toConsole = useConsoleHref();
  return <Link href={toConsole(href)} {...rest} />;
}
