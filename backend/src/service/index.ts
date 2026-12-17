import { Avatar } from "./avatar.js";
import fastifyPlugin from "fastify-plugin";


export type ServiceRegistry = {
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
      avatar: new Avatar(server),
    });
  },
  { name: "service" },
);
