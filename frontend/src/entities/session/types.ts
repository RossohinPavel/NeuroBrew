import type { CurrentUserResponse } from "@shared/contracts";


export type SessionPayload = Pick<CurrentUserResponse, "id" | "username">;
