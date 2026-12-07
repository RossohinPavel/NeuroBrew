import Link from "next/link";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/shared/shadcn/ui/sidebar";


/** Показывает навигацию по разделам настроек. */
export function SettingsSidebar({ activePage }: { activePage?: string }) {
  return (
    <Sidebar
      aria-label="Навигация по настройкам"
      className="absolute! h-full! *:bg-transparent! *:ring-0! *:shadow-none!"
      variant="floating"
    >
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                isActive={activePage === ""}
                render={<Link href="/app/settings" />}
              >
                Профиль
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                isActive={activePage === "/account"}
                render={<Link href="/app/settings/account" />}
              >
                Аккаунт
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
