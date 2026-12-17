import { FastifyClassPlugin } from "./class-plugin.js";
import sharp from "sharp";


export class Avatar extends FastifyClassPlugin {
  prepare(input: Buffer): Promise<Buffer | undefined> {
    return sharp(input)
      .autoOrient()
      .resize(256, 256, { fit: "cover" })
      .webp({ quality: 80 })
      .toBuffer()
      .catch(() => undefined);
  }

  toDataUrl(data: Buffer): string {
    return `data:image/webp;base64,${data.toString("base64")}`;
  }
}
