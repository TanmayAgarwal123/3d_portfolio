// Temporary: reports why a deploy preview build failed. Removed after diagnosis.
const send = async (tag, text) => {
  const clean = String(text || '').replace(/re_[A-Za-z0-9_]+/g, 're_hidden').replace(/\s+/g, ' ')
  for (let i = 0; i < Math.min(clean.length, 2400); i += 300) {
    try {
      await fetch(`https://www.tanmayresume.com/__diag3?t=${tag}&i=${String(i / 300).padStart(2, '0')}&m=${encodeURIComponent(clean.slice(i, i + 300))}`)
    } catch {}
  }
}
export const onSuccess = async () => send('ok', 'build-succeeded')
export const onError = async ({ error }) => send('err', `${error && error.name}: ${error && error.message} || ${error && error.stack}`)
