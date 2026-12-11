import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import test from 'node:test'

const teamDataPath = new URL('../src/data/teamData.ts', import.meta.url)
const teamPagePath = new URL('../src/pages/TeamPage.tsx', import.meta.url)
const detailPagePath = new URL('../src/pages/TeamMemberDetailPage.tsx', import.meta.url)
const sanyamPhotoPath = new URL('../public/assets/team/Sanyam.jpg', import.meta.url)
const redirectsPath = new URL('../public/_redirects', import.meta.url)

test('Sanyam Shah is absent from the team listing and detail routes', async () => {
  const [teamData, teamPage, detailPage] = await Promise.all([
    readFile(teamDataPath, 'utf8'),
    readFile(teamPagePath, 'utf8'),
    readFile(detailPagePath, 'utf8'),
  ])

  assert.doesNotMatch(teamData, /sanyam-shah|Sanyam Shah|Sanyam\.jpg/)
  assert.match(teamPage, /teamMembers\.map/)
  assert.match(detailPage, /findIndex\(\(m\) => m\.slug === slug\)/)
  assert.match(detailPage, /<Navigate to="\/team" replace \/>/)
})

test('Sanyam Shah photo is no longer published', async () => {
  await assert.rejects(access(sanyamPhotoPath))

  const redirects = await readFile(redirectsPath, 'utf8')
  assert.match(redirects, /^\/assets\/team\/Sanyam\.jpg \/team 301$/m)
})
