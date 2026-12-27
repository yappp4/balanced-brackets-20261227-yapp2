# balanced-brackets-20261227-yapp2

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/yappp4/balanced-brackets-20261227-yapp2/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/yappp4/balanced-brackets-20261227-yapp2/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)

A balanced-brackets checker entered on make.fun: for each line of the
input file it writes `true` when every bracket opened on that line is
closed later on the same line in reverse order, and `false` otherwise.
Only `( ) [ ] { }` count; every other character is ignored, and an empty
line is balanced.

## How it works

The program scans the input as raw bytes. The six bracket characters and
the line feed are ASCII, and no byte of a multi-byte UTF-8 sequence can
equal an ASCII byte, so byte scanning is exact for text in any script,
including a byte-order mark and NUL characters. A stack holds the closer
expected for each bracket still open on the current line; a closer that
does not match the top of the stack, a closer with nothing open, or an
opener left open at the line feed makes the line `false`. Lines end only
at LF, so empty lines anywhere (including a last empty line) each get
their own verdict, and the single trailing LF adds none.

## Run it

```sh
MAKEFUN_INPUT_DIR=/input MAKEFUN_OUTPUT_DIR=/output node main.ts
```

It reads each `<id>.in` file in the input directory and writes the
matching `<id>.out` file, one lowercase `true` or `false` per line,
LF-terminated, in input order.
