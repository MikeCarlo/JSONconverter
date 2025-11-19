// Copies dist/index.html to dist/404.html for SPA fallback
// and creates a .nojekyll file to prevent Jekyll processing on GitHub Pages.
import { promises as fs } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const dist = join(__dirname, '..', 'dist')

async function run() {
  const indexPath = join(dist, 'index.html')
  const fallbackPath = join(dist, '404.html')
  const nojekyllPath = join(dist, '.nojekyll')

  try {
    await fs.copyFile(indexPath, fallbackPath)
    console.log('Created 404.html fallback')
  } catch (err) {
    console.error('Failed to create 404.html fallback:', err)
    process.exitCode = 1
  }

  try {
    await fs.writeFile(nojekyllPath, '')
    console.log('Created .nojekyll')
  } catch (err) {
    console.error('Failed to create .nojekyll file:', err)
    process.exitCode = 1
  }
}

run()
