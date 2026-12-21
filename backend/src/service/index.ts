import { Auth } from "./auth/index.js";
import { Avatar } from "./avatar.js";
import fastifyPlugin from "fastify-plugin";


export type ServiceRegistry = {
  auth: Auth;
  avatar: Avatar;
};

declare module "fastify" {
  interface FastifyInstance {
    service: ServiceRegistry;
  }
}

export const servicePlugin = fastifyPlugin(
  (server) => {
    server.decorate("service", {
      auth: new Auth(server),
      avatar: new Avatar(server),
    });
  },
  { name: "service" },
);
