"use client";

import { valibotResolver } from "@hookform/resolvers/valibot";
import { ChangeUsernameRequestSchema } from "@shared/contracts";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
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
import { Field, FieldError, FieldLabel } from "@/shared/shadcn/ui/field";
import { Input } from "@/shared/shadcn/ui/input";
import { changeUsernameAction } from "./action";
import type { ChangeUsernameRequest } from "@shared/contracts";


/** Отправляет новый username и обновляет данные страницы после сохранения. */
export function ChangeUsernameForm() {
  const [open, setOpen] = useState(false);
  const form = useForm<ChangeUsernameRequest>({
    resolver: valibotResolver(ChangeUsernameRequestSchema),
    defaultValues: { username: "" },
    mode: "onChange",
  });

  const onOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);

    if (!nextOpen) form.reset();
  };

  const onSubmit = async (formData: ChangeUsernameRequest) => {
    const { success } = await changeUsernameAction(formData);

    if (success) onOpenChange(false);
  };

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogTrigger
        render={<Button className="self-start" type="button" variant="outline" />}
      >
        Изменить username
      </DialogTrigger>
      <DialogContent>
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            void form.handleSubmit(onSubmit)(event);
          }}
        >
          <DialogHeader>
            <DialogTitle>Изменить username</DialogTitle>
            <DialogDescription>
              Новый username будет использоваться в ссылках на ваш профиль и проекты.
            </DialogDescription>
          </DialogHeader>
          <Controller
            control={form.control}
            name="username"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="new-username">Новый username</FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  id="new-username"
                  required
                  type="text"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <DialogFooter>
            <Button
              className="w-full"
              disabled={form.formState.isSubmitting}
              type="submit"
            >
              Сохранить
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
