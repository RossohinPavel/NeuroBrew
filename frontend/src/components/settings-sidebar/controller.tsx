"use client";

import { usePathname } from "next/navigation";
import { SettingsSidebar } from "./main";


/** Определяет активную страницу настроек по текущему адресу. */
export function SettingsSidebarController() {
  const pathname = usePathname();
  const activePage = pathname.slice("/app/settings".length);

  return <SettingsSidebar activePage={activePage} />;
}
