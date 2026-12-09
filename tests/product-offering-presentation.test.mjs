import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const pagePath = new URL('../src/pages/ProductOfferingPage.tsx', import.meta.url)
const pdfPath = new URL(
  '../public/wp-content/uploads/2026/12/Introduction-to-Solidarity-4-Dec-2026.pdf',
  import.meta.url,
)

test('Product Offering links accessibly to the approved December presentation', async () => {
  const [page, pdf] = await Promise.all([
    readFile(pagePath, 'utf8'),
    readFile(pdfPath),
  ])

  assert.match(
    page,
    /href="\/wp-content\/uploads\/2026\/12\/Introduction-to-Solidarity-4-Dec-2026\.pdf"/,
  )
  assert.match(page, /target="_blank"/)
  assert.match(page, /rel="noopener noreferrer"/)
  assert.equal(pdf.subarray(0, 8).toString('ascii'), '%PDF-1.7')
  assert.equal(
    createHash('sha256').update(pdf).digest('hex'),
    '8ca39c403dff2355cdbe568c8723ce8aed8da6b931440fef4859babb65c9f57c',
  )
})
