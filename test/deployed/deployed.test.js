// The docs mrepo where it runs: an install of the test's own, floating,
// away from any platform there is. A work folder in the temporary folder; a
// fixture package (haiccing/test-documented) in a second sources folder,
// deployed nowhere; the boot run from both sources, the docs mrepo deployed
// as a child by a request (by a command, as the component's page has it),
// then read: its top, and the fixture by its keyword, documented from the
// sources; its validation tests run in it. Its runtimes stopped, the
// folders removed.
// Skipped without the sources.
import test from '../../modules/node_modules/brittle/index.js'
import process from '../../modules/node_modules/bare-process/index.js'
import { spawnSync } from '../../modules/node_modules/bare-subprocess/index.js'
import fs, { mkdtempSync, mkdirSync, writeFileSync, rmSync, existsSync } from '../../modules/node_modules/bare-fs/index.js'
import { join, dirname, resolve } from '../../modules/node_modules/bare-path/index.js'
import os, { tmpdir } from '../../modules/node_modules/bare-os/index.js'
import { fileURLToPath } from '../../modules/node_modules/bare-url/index.js'
import Bundle from '../../modules/node_modules/bare-bundle/index.js'
import { openRepo, p2pgitBackend } from '../../modules/pear-full-square/mycelium-git/index.js'
import { asked, drop, layer, OUTBOX_LAYER } from '../../modules/pear-full-square/mrepo-base-request/index.js'
import { nameOf } from '../../modules/pear-full-square/mycelium-topic-folder/index.js'
import { ask, viewOf } from '../../modules/pear-full-square/mrepo-base-runtime/index.js'

const pkg = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
const alive = pid => spawnSync('kill', ['-0', String(pid)], { stdio: 'ignore' }).status === 0
const SOURCES = resolve(process.env.SOURCES || join(pkg, '..', '..', 'sources'))
const BOOT = join(SOURCES, 'haiccing', 'base-component-boot.bundle')
const ME = 'haiccing/base-component-docs'
const FIXTURE = 'haiccing/test-documented'
const ONELINER = 'A fixture: documented from the sources, deployed nowhere.'
const have = existsSync(BOOT) && existsSync(join(SOURCES, `${ME}.bundle`))

test('the docs mrepo where it runs: deployed by a request on its seven packages; its top read; a package of the sources deployed nowhere documented, read by its keyword; its validation tests run in it', { timeout: 240000, skip: !have }, async (t) => {
  const work = mkdtempSync(join(tmpdir(), 'docs-deployed-'))
  const extra = mkdtempSync(join(tmpdir(), 'docs-fixture-'))
  const boot = viewOf(work, 'boot')
  const child = viewOf(work, 'local/docs')
  const registry = viewOf(work, 'local/avro-registry')
  try {
    // a fixture package in a second sources folder: its pages only, deployed nowhere
    const b = new Bundle()
    b.write('/README.md', Buffer.from(`# test-documented\n\n${ONELINER}\n`))
    b.write('/package.json', Buffer.from(JSON.stringify({ name: 'test-documented', description: ONELINER })))
    mkdirSync(join(extra, 'haiccing'), { recursive: true })
    writeFileSync(join(extra, 'haiccing', 'test-documented.bundle'), b.toBuffer())
    writeFileSync(join(extra, 'haiccing', 'manifest.json'), JSON.stringify({ packages: { [FIXTURE]: { file: 'haiccing/test-documented.bundle', addons: [] } } }))
    const r = spawnSync(os.execPath(), [BOOT, `--work=${work}`, `--sources=folder:${SOURCES}`, `--sources=folder:${extra}`], { stdio: ['ignore', 'pipe', 'pipe'] })
    t.is(r.status, 0, `the boot, from both sources folders: done ${r.stderr.toString()}`)
    const repoOf = dir => openRepo(p2pgitBackend(join(dir, '.git'), { fs }))
    // A request as the haicc command drops one, into an mrepo's inbox; its
    // answer read from that mrepo's outbox under its offset.
    const typed = async (dir, uri, line, tries = 1200) => {
      const offset = drop(dir, asked(line, { from: 'terminal', to: uri, reply: '/haicc/terminal' }))
      let v = null
      for (let i = 0; i < tries && !v; i++) { v = await layer({ repo: repoOf(dir) }, OUTBOX_LAYER).read(nameOf(offset)).then(x => x.value, () => null); if (!v) await wait(100) }
      return v?.returned ?? null
    }
    const deployed = await typed(boot, 'local/boot', `boot/deploy docs ${ME}`)
    t.alike([deployed?.status, deployed?.message.split('\n')[0]], ['done', `Deployed docs as local/docs, from ${ME}.`], `deployed as a child, by a request: ${deployed?.message}`)
    t.ok(/7 packages placed/.test(deployed?.message ?? ''), 'its seven packages placed: the runtime package\'s ring and the component')

    // read: its top, and the fixture by its keyword
    const top = await typed(child, 'local/docs', 'info/get')
    t.is(top?.status, 'done', `its top read: ${top?.message.split('\n')[0]}`)
    const read = await typed(child, 'local/docs', `info/get ${FIXTURE}`)
    t.alike([read?.status, read?.message.split('\n')[0]], ['done', `${FIXTURE}: ${ONELINER}`], 'the fixture, deployed nowhere, documented from the sources: read by its keyword')
    t.absent(existsSync(join(child, 'packages', 'haiccing', 'test-documented.bundle')), 'and not deployed: nothing of it placed in the docs mrepo')

    // its validation tests, where it is deployed
    const ran = await typed(boot, 'local/boot', `haicc docs runtime/run . packages/${ME}/test/validate-in-situ`)
    t.alike([ran?.status, ran?.message.split('\n')[0]], ['done', `Passed: /test/validate-in-situ of ${ME}, 3 units.`], `its validation tests, run in it: ${ran?.message.split('\n').slice(1, 4).join(' / ')}`)
    const down = await typed(boot, 'local/boot', 'boot/teardown docs')
    t.alike([down?.status, existsSync(child)], ['done', false], 'torn down: its folder gone')
  } finally {
    // whatever happened: its runtimes stopped, then its folders removed
    for (const d of [child, registry, boot]) {
      const s = await ask({ repo: d, op: 'status' }).catch(() => null)
      if (!s?.pid) continue
      await ask({ repo: d, op: 'stop' }).catch(() => null)
      for (let i = 0; i < 100 && alive(s.pid); i++) await wait(100)
      if (alive(s.pid)) { try { os.kill(s.pid, 'SIGTERM') } catch {} }
      t.absent(alive(s.pid), `nothing left running: ${d.slice(work.length + 1)}`)
    }
    for (const f of [work, extra]) rmSync(f, { recursive: true, force: true })
  }
})
