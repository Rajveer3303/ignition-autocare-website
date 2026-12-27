"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { pushEvent } from "@/lib/tracking";

export default function ServiceLink({
  href,
  name,
  location,
  className,
  children,
}: {
  href: string;
  name: string;
  location: string;
  className?: string;
  children: ReactNode;
}) {
  const onClick = () => pushEvent("service_click", { service_name: name, click_location: location, destination: href });

  if (href.startsWith("#")) {
    return (
      <a href={href} onClick={onClick} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}
