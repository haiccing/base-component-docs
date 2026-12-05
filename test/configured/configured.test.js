// The component as it is configured: what defines the docs mrepo. Its
// list of packages and its hooks, value by value; then against the
// packages it lists, their bundles read from the sources (SOURCES): every
// hook names a protocol and an action one of them provides, and every
// protocol they provide is opened. No mrepo is built: what the hooks do,
// where they run, is the deployed and in-situ tests'. Every hook file the
// component brings must be named here: the test fails when one was left
// out.
import test from '../../modules/node_modules/brittle/index.js'
import { readFileSync, readdirSync, existsSync } from '../../modules/node_modules/bare-fs/index.js'
import { join, dirname } from '../../modules/node_modules/bare-path/index.js'
import { fileURLToPath, pathToFileURL } from '../../modules/node_modules/bare-url/index.js'
import os from '../../modules/node_modules/bare-os/index.js'

const pkg = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const json = (...p) => JSON.parse(readFileSync(join(pkg, ...p), 'utf8'))

// The hooks the component brings, as they are in its structure: a file a
// transition, by <transition>/<line>, each line's words.
const hooksDir = join(pkg, 'mrepo', 'runtime', 'hooks')
const brought = {}
for (const f of existsSync(hooksDir) ? readdirSync(hooksDir).sort() : []) readFileSync(join(hooksDir, f), 'utf8').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#')).forEach((l, i) => { brought[`${f.replace(/\.haicc$/, '')}/${i + 1}`] = l.split(/\s+/) })

const LIST = [
  'haiccing/base-package-runtime',
  'haiccing/base-package-info',
  'haiccing/base-package-help',
  'haiccing/base-package-haici',
  'haiccing/base-package-protocol',
  'haiccing/base-package-service',
  'haiccing/base-component-docs'
]
// Each hook named here with its command: what the docs mrepo offers from
// its boot, its commission (its service initialised and started), what its
// initialise sets up (its info built), what its shutdown removes (the
// build). No door: nothing sits behind it.
const HOOKS = {
  'boot/1': ['protocol/activate', '.', 'haici'],
  'boot/2': ['protocol/activate', '.', 'help'],
  'boot/3': ['protocol/activate', '.', 'info'],
  'boot/4': ['protocol/activate', '.', 'runtime'],
  'boot/5': ['protocol/activate', '.', 'service'],
  'commission/1': ['service/initialise'],
  'commission/2': ['service/start'],
  'initialise/1': ['info/extract'],
  'shutdown/1': ['info/clear']
}

test('its list of packages, in deploy order, itself last; what it documents, the sources', (t) => {
  const list = json('mrepo', 'packages', '.layer.json')
  t.alike(list.packages, LIST, 'the runtime package\'s ring, the component')
  t.is(list.documents, 'sources', 'beyond its list, every package the install\'s sources offer')
})

test('its hooks, file by file, line by line, and the state it starts in', (t) => {
  t.alike(brought, HOOKS, 'each hook file, its transition, each line its command; none that is not named here')
  const first = json('mrepo', 'runtime', 'service-state', 'first.json')
  t.alike([first.topic, first.offset, first.headers.valueType, first.value], ['/runtime/service-state', null, 'haiccing/base-package-service/service-state', { state: 'booted' }], 'its service state\'s first record, laid: booted, a service like every mrepo')
})

// The packages it lists, from the sources: each one's protocols, their
// configs and their actions, as a runtime loads them from its bundle.
const sources = os.getEnv('SOURCES')
const provided = {}
const missing = []
if (sources) {
  for (const name of LIST) {
    const file = join(sources, `${name}.bundle`)
    if (!existsSync(file)) { missing.push(name); continue }
    let offered = null
    try { offered = await (await import(pathToFileURL(file).href)).run('/protocol') } catch { continue } // no protocol entry: it provides none
    for (const [p, cfg] of Object.entries(offered.protocols ?? {})) { provided[p] = { ...cfg, from: name } }
  }
}

test('the packages it lists: each in the sources, the protocols they provide', (t) => {
  t.ok(sources, 'SOURCES: the sources folder, the listed packages\' bundles in it')
  t.alike(missing, [], 'every package of the list has its bundle there')
  t.alike(Object.fromEntries(Object.entries(provided).map(([p, c]) => [p, c.from]).sort()), {
    haici: 'haiccing/base-package-haici',
    help: 'haiccing/base-package-help',
    info: 'haiccing/base-package-info',
    protocol: 'haiccing/base-package-protocol',
    runtime: 'haiccing/base-package-runtime',
    service: 'haiccing/base-package-service'
  }, 'six protocols, one a package; the component provides none')
})

test('every hook names a protocol and an action a listed package provides', (t) => {
  for (const [name, [first, , arg]] of Object.entries(brought)) {
    const [p, a] = first.split('/')
    t.ok(provided[p]?.actions?.[a], `${name}: ${first} is there (${provided[p]?.from})`)
    if (p === 'protocol') t.ok(provided[arg], `${name}: the protocol it opens or closes, ${arg}, is provided`)
  }
})

test('every protocol the listed packages provide is opened by a hook, or closed on purpose', (t) => {
  const opened = Object.values(brought).filter(c => c[0] === 'protocol/activate').map(c => c[2]).sort()
  t.alike(Object.keys(provided).filter(p => !opened.includes(p)).sort(), ['protocol'], 'only the protocol protocol is opened by no hook: the runtime opens it itself')
})
