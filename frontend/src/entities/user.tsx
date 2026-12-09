import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { lookupUser } from "@/shared/api/generated/endpoints";


/** Загружает и показывает кешируемые сведения о пользователе. */
export async function User({ username }: { username: string }) {
  "use cache: remote";

  const response = await lookupUser({ username });

  if (response.status !== 200) {
    cacheLife({ expire: 0 });

    throw new Error(`Failed to load user "${username}" (HTTP ${response.status})`);
  }

  const user = response.data;

  cacheLife("hours");
  cacheTag(`user:${user.id}`);

  return (
    <dl className="space-y-4 p-6 text-sm">
      <div>
        <dt className="text-muted-foreground">Логин</dt>
        <dd className="break-words">{user.username}</dd>
      </div>
      <div>
        <dt className="text-muted-foreground">Email</dt>
        <dd className="break-words">{user.email}</dd>
      </div>
      <div>
        <dt className="text-muted-foreground">Дата создания</dt>
        <dd>
          <time dateTime={user.createdAt}>
            {new Date(user.createdAt).toLocaleDateString("ru-RU")}
          </time>
        </dd>
      </div>
    </dl>
  );
}
