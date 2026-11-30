import { Suspense } from "react";
import {
  ProfileNavigation,
  ProfileNavigationSkeleton,
} from "@/components/profile-navigation";
import { Separator } from "@/shared/shadcn/ui/separator";


/** Показывает навигацию профиля над содержимым страницы пользователя. */
export default function Layout({ children }: LayoutProps<"/[username]">) {
  return (
    <>
      <Suspense fallback={<ProfileNavigationSkeleton />}>
        <ProfileNavigation />
      </Suspense>
      <Separator />
      {children}
    </>
  );
}
