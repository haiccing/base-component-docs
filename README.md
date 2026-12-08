# base-component-docs

The docs component: the docs mrepo, the install's documentation, every package its sources offer, read with info.

The docs mrepo is the runtime package's ring and this component, and
documents every package the install's sources offer: the install's
manual, split on package. It is deployed in the boot mrepo, at `docs`,
by one command (below, "Deploying"): not with the boot; its commission
builds its pages. Every other mrepo answers about itself, what is
deployed in it; the whole platform is read here.

## Links

- [mrepo](mrepo/)
- [test](test/)
- [test-reports](test-reports/)
- [modules](modules/)

## Included packages

- [base-package-runtime](../base-package-runtime/)
- [base-package-info](../base-package-info/)
- [base-package-help](../base-package-help/)
- [base-package-haici](../base-package-haici/)
- [base-package-protocol](../base-package-protocol/)
- [base-package-service](../base-package-service/)

## Decided

Built with the docs mrepo brought over (2026-12-02):

- **The usual packages and its own** (the human, 2026-12-02: "How many
  packages do we need for the docs mrepo?"; "we don't need all docs
  packages yet, it reads from what is there"): its list the runtime
  package's ring (the runtime, `info`, help, haici, protocol, service) and this
  component last; crud out of it, the documentation packages too; haici
  in it since it is brought over (the human, 2026-12-03: "agreed, go
  ahead": the docs mrepo is where the manual is read, feedback on it
  the feedback haici is for); help in it, as in the runtime ring (where `info` is: the human,
  2026-12-02, "yes"); what it documents is what is there, not
  what it lists. As `base-docs-vision` has the fixtures ("Solutions":
  "each the usual packages and its own").
- **What is there: the install's sources** (the human, 2026-11-25:
  "Same applies to docs"; `base-docs-haicc`, "Terms", sources): every
  package the sources hold documented, as the schema registry holds
  every type they declare, not only what has been deployed into the
  store. The sources read by one helper, `mrepo-base-request`'s, which
  `info` uses (the human, 2026-12-02: "only info uses the new helper");
  the boot's and the registry's own readings of the sources stay as
  they are for now.
- **Deployed by a command, not yet by the boot** (the human,
  2026-12-02: "(b)"): `haicc . boot/deploy docs
  haiccing/base-component-docs`, the boot unchanged; the docs mrepo a
  fixture of the boot, as the registry is, a step of its own later
  (`base-docs-haicc`, `boot`, runtime steps 7 and 8).

## Documented

Beyond its list, `"documents": "sources"`: every package the install's
sources offer, the folders its packages manifest records
(`mrepo-base-request`'s `sourcesOf`, `available`), each read where its
source has it, read only: nothing of them placed in it, nothing run.
What the install can install is what is documented.

- **Built at `initialise`** (`info/extract`), split on package: each
  package's pages and keywords its own, below its organisation.
- **`initialise` again** adds what is new in the sources, changes
  nothing else.
- **`shutdown` removes the build** (`info/clear`); `initialise` builds
  it again, from scratch.
- **What is there, all of it**: every bundle the sources hold is read
  at `initialise`, a parked package's last release among them (here,
  about thirty bundles); the problems in their pages are its info's
  (`info/problems.json`, a warning), checked nowhere else: each active
  package checks its own READMEs (`/test/info`), the parked none.

Read in a package's context, its name in front, or by a short keyword,
a choice of the packages that have it:

```
haicc docs info/get haiccing
haicc docs info/get haiccing/base-package-boot/deploy
haicc docs info/get deploy
```

## Deploying

Its name is fixed in the base family: `docs`, its unique URI
`local/docs`, one an install; what reads it finds it by it wherever
it is deployed (`haicc . haicc/mrepos local/docs`; the help viewer,
parked). By the boot mrepo, with a command (the workbench, parked,
deploys it at `workbench/docs` by its commission):
it is not deployed with the boot, you deploy it (a fixture of the boot,
as the registry is, a step of its own later). A service like every
mrepo: its boot hook activates `info`, `runtime` and `service`;
its `commission`, run as its runtime starts, initialises it (its info
built, by its `initialise` hook) and starts it before the deploy
answers; its `shutdown` hook removes the build.

```
haicc . boot/deploy docs haiccing/base-component-docs
haicc docs info/get
haicc docs info/get haiccing
haicc docs info/get haiccing/base-docs-hdlc
```

## Its files

- No protocol and no code of its own: `main.js` is the dispatcher, the
  bundle's main, generated; it offers the tests.
