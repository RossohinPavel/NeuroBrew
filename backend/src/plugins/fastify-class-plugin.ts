import type { FastifyInstance, FastifyPluginOptions } from "fastify";


export abstract class FastifyClassPlugin<
  TServer extends Partial<FastifyInstance> = FastifyInstance,
  TOptions extends FastifyPluginOptions = FastifyPluginOptions,
> {
  protected readonly server: TServer;
  protected readonly options: TOptions | undefined;

  constructor(server: TServer, options?: TOptions) {
    this.server = server;
    this.options = options;
  }
}
