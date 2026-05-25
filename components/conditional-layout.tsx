"use client";

import { usePathname } from "next/navigation";
import { Footer } from "./footer";
import { Navigation } from "./navigation";

export function ConditionalLayout({ 
  children 
}: { 
  children: React.ReactNode; 
}) {
  const pathname = usePathname();
  const isAuthPage = pathname?.startsWith("/auth");

  return (
    <>
      {!isAuthPage && <div className="site-rails" aria-hidden />}
      {!isAuthPage && <Navigation />}
      {children}
      {!isAuthPage && <Footer />}
    </>
  );
}