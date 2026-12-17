import { Avatar } from "./avatar.js";
import { User } from "./user.js";
import fastifyPlugin from "fastify-plugin";


export type ServiceRegistry = {
  avatar: Avatar;
  user: User;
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
      user: new User(server),
    });
  },
  { name: "service" },
);
