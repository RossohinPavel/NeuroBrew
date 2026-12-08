import type { UserResponse } from "@shared/contracts";


export type SessionPayload = Pick<UserResponse, "id" | "username">;
