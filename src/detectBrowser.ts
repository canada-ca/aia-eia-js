export function isEdgeBrowser(): boolean {
  if (typeof navigator === "undefined") {
    return false;
  }
  return /\b(?:Edg|EdgA|EdgiOS|Edge)\//.test(navigator.userAgent);
}
