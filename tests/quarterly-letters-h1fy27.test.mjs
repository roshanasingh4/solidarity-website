import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const dataPath = new URL('../src/data/quarterlyLetters.ts', import.meta.url)
const pdfPath = new URL(
  '../public/wp-content/uploads/2026/12/Solidarity-H1-FY27-Letter-to-Partners-7-Dec-2026.pdf',
  import.meta.url,
)

test('H1FY27 letter is the newest published partner letter', async () => {
  const [data, pdf] = await Promise.all([
    readFile(dataPath, 'utf8'),
    readFile(pdfPath),
  ])

  const newLetter = data.indexOf('title: "Letters to Partners- H1FY27"')
  const previousLetter = data.indexOf('title: "Letter to Partners- Q4FY26"')

  assert.notEqual(newLetter, -1)
  assert.ok(newLetter < previousLetter)
  assert.match(
    data,
    /url: "\/wp-content\/uploads\/2026\/12\/Solidarity-H1-FY27-Letter-to-Partners-7-Dec-2026\.pdf"/,
  )
  assert.equal(pdf.subarray(0, 8).toString('ascii'), '%PDF-1.7')
  assert.equal(
    createHash('sha256').update(pdf).digest('hex'),
    '18776c9370f69d712726ae3606a877ca49c0137e8567ca40d1b0a70625906d20',
  )
})
