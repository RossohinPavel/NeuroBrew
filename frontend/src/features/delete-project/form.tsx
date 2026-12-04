"use client";

import { valibotResolver } from "@hookform/resolvers/valibot";
import { DeleteProjectRequestSchema, type DeleteProjectRequest } from "@shared/contracts";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Button } from "@/shared/shadcn/ui/button";
import { deleteProjectAction } from "./action";


/** Отправляет запрос на удаление проекта и показывает ошибку формы. */
export function DeleteProjectForm({
  project,
  username,
}: {
  project: string;
  username: string;
}) {
  const router = useRouter();
  const form = useForm<DeleteProjectRequest>({
    resolver: valibotResolver(DeleteProjectRequestSchema),
    defaultValues: { name: project },
  });

  const onSubmit = async (formData: DeleteProjectRequest) => {
    form.clearErrors("root.server");
    const { success, error } = await deleteProjectAction(formData);

    if (!success) {
      form.setError("root.server", { message: error.message, type: "server" });
      return;
    }

    router.push(`/${encodeURIComponent(username)}?tab=projects`);
  };

  return (
    <form
      className="flex flex-col items-end gap-2"
      onSubmit={(event) => {
        void form.handleSubmit(onSubmit)(event);
      }}
    >
      <input type="hidden" {...form.register("name")} />
      <Button
        className="bg-destructive text-white hover:bg-destructive/80"
        disabled={form.formState.isSubmitting}
        type="submit"
        variant="destructive"
      >
        {form.formState.isSubmitting ? "Удаление..." : "Удалить проект"}
      </Button>
      {form.formState.errors.root?.server && (
        <p className="text-sm text-destructive" role="alert">
          {form.formState.errors.root.server.message}
        </p>
      )}
    </form>
  );
}
