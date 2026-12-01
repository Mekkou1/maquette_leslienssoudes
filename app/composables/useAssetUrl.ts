export function useAssetUrl() {
  const config = useRuntimeConfig()
  const baseURL = config.app.baseURL || '/'
  const normalizedBase = baseURL.endsWith('/') ? baseURL : `${baseURL}/`

  return (path: string) => {
    if (!path) return path
    if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('blob:')) {
      return path
    }
    const cleanPath = path.replace(/^\/+/, '')
    return `${normalizedBase}${cleanPath}`
  }
}
