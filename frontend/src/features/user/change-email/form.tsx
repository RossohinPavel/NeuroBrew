"use client";

import { valibotResolver } from "@hookform/resolvers/valibot";
import { ChangeEmailRequestSchema } from "@shared/contracts";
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
import { changeEmailAction } from "./action";
import type { ChangeEmailRequest } from "@shared/contracts";


/** Отправляет новый email и закрывает диалог после сохранения. */
export function ChangeEmailForm() {
  const [open, setOpen] = useState(false);
  const form = useForm<ChangeEmailRequest>({
    resolver: valibotResolver(ChangeEmailRequestSchema),
    defaultValues: { email: "" },
    mode: "onChange",
  });

  const onOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);

    if (!nextOpen) form.reset();
  };

  const onSubmit = async (formData: ChangeEmailRequest) => {
    const { success } = await changeEmailAction(formData);

    if (success) onOpenChange(false);
  };

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogTrigger
        render={<Button className="self-start" type="button" variant="outline" />}
      >
        Изменить email
      </DialogTrigger>
      <DialogContent>
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            void form.handleSubmit(onSubmit)(event);
          }}
        >
          <DialogHeader>
            <DialogTitle>Изменить email</DialogTitle>
            <DialogDescription>
              Укажите новый email для вашего аккаунта.
            </DialogDescription>
          </DialogHeader>
          <Controller
            control={form.control}
            name="email"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="new-email">Новый email</FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  id="new-email"
                  required
                  type="email"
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
