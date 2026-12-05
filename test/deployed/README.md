# test/deployed/

The docs mrepo where it runs: an install of the test's own, a package of the sources read there.

A work folder in the temporary folder; a fixture package,
`haiccing/test-documented`, in a second sources folder: its pages only,
deployed nowhere. The boot run from both sources; the docs mrepo
deployed as a child by a request (by a command, as the component's page
has it); its runtimes stopped and the folders removed after.

## What it checks

- **Deployed as a child**, by a request, its seven packages placed: the
  runtime package's ring and the component.
- **Its top read** (`info/get`).
- **The fixture read by its keyword** (`info/get
  haiccing/test-documented`): documented from the sources; nothing of
  it placed in the docs mrepo.
- **Its validation tests, run in it** (`validate-in-situ`, three
  units, `docs-in-situ` among them): passed.
- **Torn down**, nothing left running.

## Sources

`SOURCES`: the sources folder, with the boot component's bundle and the
packages' (after `tools/release.js`; the pre-release sets it). Skipped
without them.
