import sharp from "sharp";


export const prepareAvatar = async (input: Buffer): Promise<Buffer | undefined> => {
  try {
    return await sharp(input)
      .autoOrient()
      .resize(256, 256, { fit: "cover" })
      .webp({ quality: 80 })
      .toBuffer();
  } catch {
    return undefined;
  }
};

export const avatarToDataUrl = (data: Buffer): string =>
  `data:image/webp;base64,${data.toString("base64")}`;
