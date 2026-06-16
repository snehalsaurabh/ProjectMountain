const CLOUDINARY_CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME;

export function getImageUrl(path: string): string {
  if (!path) return "/images/placeholder-mountain.svg";

  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  if (CLOUDINARY_CLOUD_NAME && !path.startsWith("/")) {
    return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${path}`;
  }

  return path.startsWith("/") ? path : `/${path}`;
}

export function isCloudinaryEnabled(): boolean {
  return Boolean(CLOUDINARY_CLOUD_NAME);
}
