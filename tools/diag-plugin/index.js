/* eslint-disable */
// Temporary: reports why a deploy preview build failed. Removed after diagnosis.
import { createRequire } from 'node:module'
import { existsSync } from 'node:fs'
import path from 'node:path'

const send = async (tag, text) => {
  const clean = String(text || '').replace(/re_[A-Za-z0-9_]+/g, 're_hidden').replace(/[ \t]+/g, ' ')
  for (let i = 0; i < Math.min(clean.length, 3000); i += 300) {
    try {
      await fetch(`https://www.tanmayresume.com/__diag4?t=${tag}&i=${String(i / 300).padStart(2, '0')}&m=${encodeURIComponent(clean.slice(i, i + 300))}`)
    } catch {}
  }
}

const linkReport = async (publishDir) => {
  const candidates = ['.netlify/plugins/node_modules', 'node_modules'].map((d) => path.resolve(d, 'netlify-plugin-checklinks/lib/index.js'))
  const entry = candidates.find((c) => existsSync(c))
  if (!entry) return 'checklinks not found'
  const req = createRequire(entry)
  const TapRender = req('@munter/tap-render')
  const hyperlink = req('hyperlink')
  const globby = req('globby')
  const t = new TapRender()
  let out = ''
  t.on('data', (d) => { out += d })
  await hyperlink({ inputUrls: globby.sync(['*.html'], { cwd: publishDir }), recursive: true, followSourceMaps: false, canonicalRoot: process.env.URL, root: publishDir, skipFilter: () => false, todoFilter: () => false, internalOnly: true, pretty: true }, t)
  const res = t.close()
  const lines = out.split('\n')
  const bad = []
  lines.forEach((l, i) => { if (l.startsWith('not ok')) bad.push(lines.slice(i, i + 12).filter((x) => /not ok|actual|expected|at:|operator/.test(x)).join(' ~ ')) })
  return `ctx=${process.env.CONTEXT} url=${process.env.URL} pass=${res.pass} fail=${res.fail} :: ${bad.join(' ## ')}`
}

export const onSuccess = async () => send('ok', 'build-succeeded ctx=' + process.env.CONTEXT)
export const onError = async ({ error, constants }) => {
  let report = ''
  try { report = await linkReport(constants.PUBLISH_DIR) } catch (e) { report = 'report failed: ' + e.message }
  await send('err', `${error && error.message} || ${report}`)
}
