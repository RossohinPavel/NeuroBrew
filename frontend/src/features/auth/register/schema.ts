import { RegisterRequestSchema } from "@shared/contracts";
import * as v from "valibot";


export const RegisterFormSchema = v.pipe(
  v.object({
    ...RegisterRequestSchema.entries,
    passwordConfirmation: v.string(),
  }),
  v.forward(
    v.partialCheck(
      [["password"], ["passwordConfirmation"]],
      ({ password, passwordConfirmation }) => password === passwordConfirmation,
      "Пароли не совпадают.",
    ),
    ["passwordConfirmation"],
  ),
);

export type RegisterFormData = v.InferInput<typeof RegisterFormSchema>;
