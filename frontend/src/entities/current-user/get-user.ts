import "server-only";

import { cookies } from "next/headers";
import { getApiOptions } from "@/entities/session";
import { getUser } from "@/shared/api/generated/endpoints";


export const getCurrentUser = async () => {
  const options = getApiOptions(await cookies());

  if (options === undefined) {
    return undefined;
  }

  const response = await getUser(options);

  return response.status === 200 ? response.data : undefined;
};
