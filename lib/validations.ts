export function isValidUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

export function formatUrl(url: string): string {
  // If URL doesn't start with http:// or https://, add https://
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    return `https://${url}`
  }
  return url
}

export function isValidUsername(username: string): boolean {
  // Username should be 3-30 characters, alphanumeric with hyphens and underscores
  const usernameRegex = /^[a-zA-Z0-9_-]{3,30}$/
  return usernameRegex.test(username)
}

export function sanitizeUsername(username: string): string {
  // Remove special characters and convert to lowercase
  return username
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "")
    .slice(0, 30)
}

export function validateLinkTitle(title: string): { valid: boolean; error?: string } {
  if (!title || title.trim().length === 0) {
    return { valid: false, error: "Title is required" }
  }
  if (title.length > 100) {
    return { valid: false, error: "Title must be less than 100 characters" }
  }
  return { valid: true }
}

export function validateLinkUrl(url: string): { valid: boolean; error?: string } {
  if (!url || url.trim().length === 0) {
    return { valid: false, error: "URL is required" }
  }
  
  const formattedUrl = formatUrl(url)
  if (!isValidUrl(formattedUrl)) {
    return { valid: false, error: "Please enter a valid URL" }
  }
  
  return { valid: true }
}
