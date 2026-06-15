/**
 * Helper function to strip HTML tags from rich text content
 * @param {string} html - HTML string to be stripped
 * @returns {string} - Clean plain text
 */
export function stripHtml(html) {
  if (!html) return "";
  // Regular expression to strip HTML tags cleanly
  return html.replace(/<\/?[^>]+(>|$)/g, "");
}
