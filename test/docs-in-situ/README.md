# test/docs-in-situ/

The component's own test where it runs: what the docs mrepo documents, against the install's sources.

Run in a running docs mrepo with `runtime run`, which names the mrepo
(`MREPO`) and hands over its state (`SITU`: its info as extracted, its
packages, the sources its packages manifest records); skipped without
them. It reads only.

## What it checks

- **The sources** its packages manifest records offer packages
  (`mrepo-base-request`'s `sourcesOf`, `available`).
- **Each documented here**: in its info's packages.
- **Those beyond its list marked `documented`**, and some there: what
  it documents is what is there, not what it lists; those of its list
  not marked so.
