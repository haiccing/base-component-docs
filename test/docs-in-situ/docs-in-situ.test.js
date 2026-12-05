// The docs mrepo where it is deployed: what it documents, checked against
// the install's sources as its packages manifest records them (handed over
// in SITU, with its info as extracted). Run by runtime run
// (/packages/haiccing/base-component-docs/test/docs-in-situ), which names
// the mrepo (MREPO) and hands over its state (SITU); skipped without them.
// A validation test: it reads only.
import test from '../../modules/node_modules/brittle/index.js'
import { readFileSync } from '../../modules/node_modules/bare-fs/index.js'
import os from '../../modules/node_modules/bare-os/index.js'
import { sourcesOf, available } from '../../modules/pear-full-square/mrepo-base-request/index.js'

const env = n => (os.hasEnv(n) ? os.getEnv(n) : null)
const [MREPO, SITU] = ['MREPO', 'SITU'].map(env)

test('where it runs: every package the install\'s sources offer documented, the ones beyond its list marked so', { skip: !MREPO || !SITU }, (t) => {
  const { info, packages, sources = [] } = JSON.parse(readFileSync(SITU, 'utf8'))
  const offered = available(sourcesOf({ sources })).map(p => p.pkg)
  t.ok(offered.length > 0, `the sources its packages manifest records offer packages: ${offered.length}`)
  const beyond = offered.filter(p => !(p in packages))
  t.alike(offered.filter(p => !info.packages?.[p]), [], 'each documented here')
  t.alike(beyond.filter(p => info.packages[p].documented !== true), [], `those beyond its list marked documented (${beyond.length})`)
  t.ok(beyond.length > 0, 'some beyond its list: what it documents is what is there, not what it lists')
  t.alike(Object.keys(packages).filter(p => info.packages?.[p]?.documented), [], 'those of its list not marked documented: placed, run')
})
