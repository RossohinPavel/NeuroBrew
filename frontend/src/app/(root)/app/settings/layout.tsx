import { Suspense } from "react";
import { SettingsSidebar, SettingsSidebarController } from "@/components/settings-sidebar";
import { SidebarInset, SidebarProvider } from "@/shared/shadcn/ui/sidebar";


/** Размещает навигацию рядом с содержимым настроек. */
export default function Layout({ children }: LayoutProps<"/app/settings">) {
  return (
    <SidebarProvider
      className="relative mx-auto mt-2 min-h-0 flex-1"
      style={{ maxWidth: "calc(1024px + var(--sidebar-width))" }}
    >
      <Suspense fallback={<SettingsSidebar />}>
        <SettingsSidebarController />
      </Suspense>
      <SidebarInset className="min-w-0">{children}</SidebarInset>
    </SidebarProvider>
  );
}
