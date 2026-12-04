"use client";

import Link from "next/link";
import { useAuth } from "@/entities/session/provider";
import { Button } from "@/shared/shadcn/ui/button";
import { Separator } from "@/shared/shadcn/ui/separator";
import type { ReactNode } from "react";


/** Показывает вкладку проектов и действие создания для владельца профиля. */
export function ProjectsTab({
  username,
  children,
}: {
  username: string;
  children: ReactNode;
}) {
  const isAuthor = useAuth()?.username === username;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-3">
        <div>Проекты</div>
        {isAuthor && (
          <Button nativeButton={false} render={<Link href="/new" />}>
            New
          </Button>
        )}
      </div>
      <div className="px-3">
        <Separator />
      </div>
      {children}
    </div>
  );
}
