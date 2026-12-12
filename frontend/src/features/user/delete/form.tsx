"use client";

import { Button } from "@/shared/shadcn/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/shadcn/ui/dialog";
import { deleteUserAction } from "./action";


/** Открывает диалог подтверждения удаления аккаунта. */
export function DeleteUserForm() {
  return (
    <Dialog>
      <DialogTrigger
        render={<Button className="self-start" type="button" variant="destructive" />}
      >
        Удалить аккаунт
      </DialogTrigger>
      <DialogContent>
        <form action={deleteUserAction} className="grid gap-4">
          <DialogHeader>
            <DialogTitle>Удалить аккаунт?</DialogTitle>
            <DialogDescription>
              Аккаунт и связанные с ним данные будут удалены без возможности восстановления.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button className="w-full" type="submit" variant="destructive">
              Удалить аккаунт
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
