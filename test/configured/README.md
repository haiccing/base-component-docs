# test/configured/

The component's own test: what defines the docs mrepo, its list and its hooks, without an mrepo.

The component brings no code of its own: it is a list of packages and
the hooks that say what the mrepo offers. They are checked value by
value, then against the packages listed, read from the sources. What
the hooks do where they run is the `deployed` and in-situ tests'.

## What it checks

- **Its list**: the packages in deploy order, the runtime package's
  ring, the component last; what it documents, `sources`.
- **Its hooks, file by file**: each with its transition and its command
  (`boot`, the activations only; `commission`; `initialise`, its info
  built; `shutdown`, the build removed); its service state's first
  record, laid, `booted`. A hook file not named in the test fails it.
- **The packages it lists**: each has its bundle in the sources; the
  four protocols they provide, one a package.
- **Every hook names what exists**: a protocol and an action a listed
  package provides; the protocol it opens is provided too.
- **Nothing left closed by forgetting**: every protocol the listed
  packages provide is opened by a hook, except the protocol protocol, on
  purpose.

## Sources

`SOURCES`: the sources folder, with the listed packages' bundles. Without
it the test fails: it cannot say anything about the packages.

## Not here

The docs mrepo running, its pages read: the `deployed` test; what it
documents where it runs: `docs-in-situ`.
