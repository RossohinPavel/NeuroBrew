import * as v from "valibot";

export const EmailInputSchema = v.pipe(
  v.string(),
  v.email(),
);

// Пароль ограничен печатными ASCII-символами без пробелов и требует буквы обоих регистров и цифру.
export const NewPasswordInputSchema = v.pipe(
  v.string(),
  v.minLength(8),
  v.maxLength(128),
  v.regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])[\x21-\x7E]+$/),
);

export const ExistingPasswordInputSchema = v.pipe(
  v.string(),
  v.minLength(1),
  v.maxLength(128),
);

// Идентификатор записи, созданный PostgreSQL в столбце integer identity.
export const PostgresIdInputSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(2147483647),
);

export const PostgresIdParamsSchema = v.object({
  id: PostgresIdInputSchema,
});

// Имя проекта допускает латинские буквы, цифры и одиночные дефисы внутри имени.
// Значение new зарезервировано для маршрута создания проекта.
// Проверка через regex сохраняется при преобразовании схемы в JSON Schema.
export const ProjectNameInputSchema = v.pipe(
  v.string(),
  v.maxLength(128),
  v.notValue("new"),
  v.regex(/^(?!-)(?!.*--)(?!.*-$)[A-Za-z0-9-]+$/),
);

// Имя пользователя допускает латинские буквы, цифры и одиночные дефисы внутри имени.
// Значения app и new зарезервированы для маршрутов приложения.
export const UsernameInputSchema = v.pipe(
  v.string(),
  v.maxLength(64),
  v.notValues(["app", "new"]),
  v.regex(/^(?!-)(?!.*--)(?!.*-$)[A-Za-z0-9-]+$/),
);

export type PostgresIdParams = v.InferInput<typeof PostgresIdParamsSchema>;
