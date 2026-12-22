"use client";

import { useAuth } from "@/entities/auth";
import { Button } from "@/shared/shadcn/ui/button";


export default function Page() {
  const { hasSession, clearToken, getToken } = useAuth();

  const testTokenRefresh = async () => {
    clearToken();
    const token = await getToken();

    // eslint-disable-next-line no-console -- Результат ручной проверки обновления токена.
    console.log(token);
  };

  return (
    <main>
      <h1>Тестовая страница NeuroBrew</h1>
      <p>{hasSession ? "Сессия есть" : "Сессии нет"}</p>
      {process.env.NODE_ENV === "development" && (
        <Button
          type="button"
          onClick={() => {
            void testTokenRefresh();
          }}
        >
          Проверить обновление токена
        </Button>
      )}
    </main>
  );
}
