"use client";

import { Fragment } from "react";
import type { Permission } from "@shared/admin/viewerSchema";
import { ConsoleLink } from "./ConsoleLink";
import { useCan } from "./viewer";

/** A link only for viewers who can open the target page; everyone else reads the text. */
export function GatedLink({
  need,
  href,
  className = "text-primary hover:underline",
  testId,
  children,
}: {
  need: Permission;
  href: string;
  className?: string;
  testId?: string;
  children: React.ReactNode;
}) {
  if (!useCan()(need)) return <>{children}</>;
  return (
    <ConsoleLink href={href} className={className} data-testid={testId}>
      {children}
    </ConsoleLink>
  );
}

export const machinePath = (sn: string) => `/${encodeURIComponent(sn)}`;

export function MachineLinks({ sns }: { sns: string[] }) {
  return (
    <>
      {sns.map((sn, i) => (
        <Fragment key={sn}>
          {i > 0 && ", "}
          <GatedLink need="machines.list.view" href={machinePath(sn)}>
            {sn}
          </GatedLink>
        </Fragment>
      ))}
    </>
  );
}
