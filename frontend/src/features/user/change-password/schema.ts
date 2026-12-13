import { ChangePasswordRequestSchema } from "@shared/contracts";
import * as v from "valibot";


/** Проверяет форму смены пароля, включая подтверждение нового пароля. */
export const ChangePasswordFormSchema = v.pipe(
  v.object({
    ...ChangePasswordRequestSchema.entries,
    newPasswordConfirmation: v.string(),
  }),
  v.forward(
    v.partialCheck(
      [["newPassword"], ["newPasswordConfirmation"]],
      ({ newPassword, newPasswordConfirmation }) => newPassword === newPasswordConfirmation,
      "Passwords do not match.",
    ),
    ["newPasswordConfirmation"],
  ),
);

export type ChangePasswordFormData = v.InferInput<typeof ChangePasswordFormSchema>;
