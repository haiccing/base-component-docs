# test/

The docs component's tests: its own three, `configured`, `deployed`, `docs-in-situ`, and the generic ones.

The generic ones come with the template: `info`, `code`, `mrepo`,
`package`, `modules`, `info-in-situ`, `mrepo-in-situ`.

## Links

- [configured](configured/)
- [deployed](deployed/)
- [docs-in-situ](docs-in-situ/)
- [info](info/)
- [code](code/)
- [mrepo](mrepo/)
- [package](package/)
- [modules](modules/)
- [info-in-situ](info-in-situ/)
- [mrepo-in-situ](mrepo-in-situ/)

## Sets

| set | tests |
|---|---|
| `validate` | `configured`, `deployed`, `info`, `code`, `mrepo`, `package` |
| `validate-in-situ` | `docs-in-situ`, `info-in-situ`, `mrepo-in-situ`: run in a running mrepo with `runtime run` |
| `full` | `configured`, `deployed`, `info`, `code`, `mrepo`, `package`, `modules` |
