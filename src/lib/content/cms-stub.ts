import type { ContentProvider } from "./provider";
import { localContentProvider } from "./local";

/**
 * CMS provider stub — replace this implementation when a CMS is chosen.
 * The interface remains identical; only this file and env config need to change.
 */
export const cmsContentProvider: ContentProvider = {
  ...localContentProvider,
};

export function getCmsContentProvider(): ContentProvider {
  const provider = process.env.CONTENT_PROVIDER ?? "local";

  if (provider === "local") {
    return localContentProvider;
  }

  // Future: return sanityContentProvider or contentfulContentProvider
  return cmsContentProvider;
}
