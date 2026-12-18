"use client";

import { RiDeleteBinLine, RiPencilLine, RiUserLine } from "@remixicon/react";
import { useRef, useTransition } from "react";
import { useCurrentUser } from "@/entities/current-user/provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/shadcn/ui/avatar";
import { Button } from "@/shared/shadcn/ui/button";
import { ButtonGroup } from "@/shared/shadcn/ui/button-group";
import { cn } from "@/shared/shadcn/utils";
import { deleteAvatarAction, uploadAvatarAction } from "./action";


export function UpdateAvatarForm({ className }: { className?: string }) {
  const avatar = useCurrentUser()?.avatar;

  return (
    <div className={cn("relative size-[256px]", className)}>
      <Avatar className="size-full">
        {avatar && (
          <AvatarImage
            alt="Аватар профиля"
            src={avatar}
          />
        )}
        <AvatarFallback
          aria-label="Аватар профиля"
          role="img"
        >
          <RiUserLine
            aria-hidden="true"
            className="size-24"
          />
        </AvatarFallback>
      </Avatar>
      <ButtonGroup
        aria-label="Действия с аватаром"
        className="absolute bottom-2 left-2"
      >
        <UploadAvatarForm />
        <DeleteAvatarButton />
      </ButtonGroup>
    </div>
  );
}

function UploadAvatarForm() {
  const fileInput = useRef<HTMLInputElement>(null);

  return (
    <>
      <form
        action={uploadAvatarAction}
        hidden
      >
        <input
          accept="image/png,image/jpeg,image/webp"
          name="file"
          onChange={(event) => {
            const input = event.currentTarget;

            if (input.files?.length) {
              input.form?.requestSubmit();
            }
          }}
          ref={fileInput}
          required
          type="file"
        />
      </form>
      <Button
        aria-label="Редактировать аватар"
        className="dark:bg-background dark:hover:bg-muted"
        onClick={() => fileInput.current?.click()}
        size="icon"
        type="button"
        variant="outline"
      >
        <RiPencilLine aria-hidden="true" />
      </Button>
    </>
  );
}

function DeleteAvatarButton() {
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      aria-busy={isPending}
      aria-label="Удалить аватар"
      className="dark:bg-background dark:hover:bg-muted"
      disabled={isPending}
      onClick={() => {
        startTransition(deleteAvatarAction);
      }}
      size="icon"
      type="button"
      variant="outline"
    >
      <RiDeleteBinLine aria-hidden="true" />
    </Button>
  );
}
