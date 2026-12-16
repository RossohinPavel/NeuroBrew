export {};

interface SessionPayload {
  userId: number;
  jti?: string;
  iat?: number;
  exp?: number;
}

declare module "@fastify/jwt" {
  interface FastifyJWT {
    namespaces: "access" | "refresh";
    payload: SessionPayload;
  }
}
