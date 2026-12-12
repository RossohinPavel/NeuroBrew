"use client";

import { valibotResolver } from "@hookform/resolvers/valibot";
import { CreateFileRequestSchema, type CreateFileRequest } from "@shared/contracts";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/shared/shadcn/ui/button";
import { Field, FieldError, FieldLabel } from "@/shared/shadcn/ui/field";
import { Input } from "@/shared/shadcn/ui/input";
import { RadioGroup, RadioGroupItem } from "@/shared/shadcn/ui/radio-group";
import { Textarea } from "@/shared/shadcn/ui/textarea";
import { buildUriPath } from "@/shared/utils";
import { createFileAction } from "./action";


const fileTypes: CreateFileRequest["type"][] = ["skill", "rule", "agentsmd"];

/** Принимает тип, имя и содержимое нового файла проекта. */
export function CreateFileForm({
  username,
  project,
  type,
}: {
  username: string;
  project: string;
  type?: string;
}) {
  const router = useRouter();
  const projectHref = buildUriPath(username, project);
  const form = useForm<CreateFileRequest>({
    resolver: valibotResolver(CreateFileRequestSchema),
    defaultValues: {
      projectName: project,
      type: fileTypes.find((fileType) => fileType === type) ?? "agentsmd",
      name: "",
      content: "",
    },
  });

  const onSubmit = async (formData: CreateFileRequest) => {
    form.clearErrors("root.server");
    const { success, error } = await createFileAction(formData);

    if (!success) {
      form.setError("root.server", { message: error.message, type: "server" });
      return;
    }

    router.push(projectHref);
  };

  return (
    <form
      autoComplete="off"
      className="flex min-h-0 flex-1 flex-col gap-4"
      onChange={() => form.clearErrors("root.server")}
      onSubmit={(event) => {
        void form.handleSubmit(onSubmit)(event);
      }}
    >
      <Controller
        control={form.control}
        name="type"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <RadioGroup
              aria-invalid={fieldState.invalid}
              aria-label="Тип файла"
              className="flex w-auto gap-4"
              inputRef={field.ref}
              name={field.name}
              onBlur={field.onBlur}
              onValueChange={field.onChange}
              required
              value={field.value}
            >
              <Field className="w-auto" orientation="horizontal">
                <RadioGroupItem id="new-file-type-agentsmd" value="agentsmd" />
                <FieldLabel htmlFor="new-file-type-agentsmd">AGENTS.md</FieldLabel>
              </Field>
              <Field className="w-auto" orientation="horizontal">
                <RadioGroupItem id="new-file-type-rule" value="rule" />
                <FieldLabel htmlFor="new-file-type-rule">Правило</FieldLabel>
              </Field>
              <Field className="w-auto" orientation="horizontal">
                <RadioGroupItem id="new-file-type-skill" value="skill" />
                <FieldLabel htmlFor="new-file-type-skill">Скил</FieldLabel>
              </Field>
            </RadioGroup>
            {fieldState.invalid && (
              <FieldError errors={[fieldState.error]} />
            )}
          </Field>
        )}
      />
      <Controller
        control={form.control}
        name="name"
        render={({ field, fieldState }) => (
          <Field className="w-64 max-w-full" data-invalid={fieldState.invalid}>
            <FieldLabel className="sr-only" htmlFor="new-file-name">Имя файла</FieldLabel>
            <Input
              {...field}
              aria-invalid={fieldState.invalid}
              id="new-file-name"
              placeholder="Имя файла"
              required
              type="text"
            />
            {fieldState.invalid && (
              <FieldError errors={[fieldState.error]} />
            )}
          </Field>
        )}
      />
      {form.formState.errors.root?.server && (
        <FieldError errors={[form.formState.errors.root.server]} />
      )}
      <Controller
        control={form.control}
        name="content"
        render={({ field, fieldState }) => (
          <Field className="min-h-0 flex-1" data-invalid={fieldState.invalid}>
            <FieldLabel className="sr-only" htmlFor="new-file-content">Содержимое файла</FieldLabel>
            <Textarea
              {...field}
              aria-invalid={fieldState.invalid}
              className="min-h-0 flex-1 resize-none field-sizing-fixed"
              id="new-file-content"
              placeholder="Содержимое файла"
              required
            />
            {fieldState.invalid && (
              <FieldError errors={[fieldState.error]} />
            )}
          </Field>
        )}
      />
      <div className="flex justify-end">
        <Button disabled={form.formState.isSubmitting} type="submit">
          {form.formState.isSubmitting ? "Сохранение..." : "Сохранить"}
        </Button>
      </div>
    </form>
  );
}
