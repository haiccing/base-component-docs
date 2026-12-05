# mrepo/

The component's part of the structure: the list of the packages the docs mrepo is made of, and its runtime config.

- **Its packages** (`packages/.layer.json`): the runtime package's ring
  (the runtime, the info protocol, the help protocol, the haici protocol, the protocol
  protocol, the service protocol), this component last; and `"documents": "sources"`: every
  package the install's sources offer documented, read where its
  source has it, nothing placed.
- **Its runtime config**: its service state, its registry link, its
  links' index, its hooks, below.
- **Nothing else**: no data. `main` stays empty.

## Runtime config

As the runtime package's, laid in from this component, the last of its
list (runtime config comes from the defining package only):

- **`runtime/service-state/first.json`**: the service state's first
  record, `booted`, laid (its offset given as it is laid): the docs
  mrepo is service managed, as every mrepo.
- **`avro/registry/link/first.json`** and **`links/first.json`**: the
  link to the schema registry (`{ "uri": "local/avro-registry" }`) and
  the links' index holding it, laid records.
- **At `boot`**: `info`, `runtime` and `service` activated: the
  activations only.
- **`commission`**, run by its runtime as it starts (again at a
  restart, idempotent), the deploy waiting for it: `service/initialise`,
  then `service/start`.
- **At `initialise`**: its info built (`info/extract`): every package's
  pages, those of its list and every one the sources offer, split on
  package. Its setup, in a visible state rather than at its runtime's
  start; again, what is new in the sources added.
- **At `shutdown`**: the build removed (`info/clear`); `initialise`
  builds it again.
- **No door**: nothing sits behind it; started, it answers `info/get`.
