import imageCompression from "browser-image-compression";

export interface CompressionOptions {
  maxSizeMB?: number;
  maxWidthOrHeight?: number;
  useWebWorker?: boolean;
}

export async function compressListingImage(
  imageFile: File,
  options: CompressionOptions = {}
): Promise<File> {
  const defaultOptions = {
    maxSizeMB: 1,
    maxWidthOrHeight: 1920,
    useWebWorker: true,
    ...options,
  };

  try {
    return await imageCompression(imageFile, defaultOptions);
  } catch (error) {
    console.warn("Image compression failed, using original file:", error);
    return imageFile;
  }
}

