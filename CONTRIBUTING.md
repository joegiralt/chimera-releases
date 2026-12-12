# Contributing

This repository is the PreenFM3's user side of Chimera: the browser editor, the website, the manual and the downloads. The firmware code is in [joegiralt/chimera](https://github.com/joegiralt/chimera), which has [its own CONTRIBUTING.md](https://github.com/joegiralt/chimera/blob/main/CONTRIBUTING.md).

## Issues

Check [KNOWN-ISSUES.md](KNOWN-ISSUES.md), then [open an issue](../../issues/new/choose).

- **If you play Chimera, file here**, whatever it is about: you don't have to know which part is at fault. An issue that turns out to be in the firmware is transferred to [joegiralt/chimera](https://github.com/joegiralt/chimera/issues), and GitHub redirects its old link.
- **The editor, the site, the manual, the guides and the downloads** stay here.
- **Firmware work you have already traced to the code** can go straight to [joegiralt/chimera](https://github.com/joegiralt/chimera/issues).

The forms set a label when you file (**Bug report** `bug`, **Feature idea** `enhancement`), and the maintainer corrects it from there. What the labels mean is in [chimera's CONTRIBUTING.md](https://github.com/joegiralt/chimera/blob/main/CONTRIBUTING.md#issues).

Cite an issue as `chimera-releases#123`, `chimera#123` or by URL.

## Licence

Contributions to the editor and the site come under the GPL, and the contributor agreement of [ADR 0271](https://github.com/joegiralt/chimera/blob/main/docs/adr/0271-open-everything-under-gplv3-at-1-0.md) applies to anything the owner may want to use in a closed product ([ADR 0322](https://github.com/joegiralt/chimera/blob/main/docs/adr/0322-the-editor-and-site-are-gplv3-in-chimera-releases.md), Consequences). That agreement has not been chosen, so there is none to sign. [LICENSING.md](LICENSING.md) has the licence.

## Commits and pull requests

A pull request's body closes each issue it resolves with `Closes #123` (for a firmware issue, `Closes joegiralt/chimera#123`), and says what changed and how it was checked. Commit messages are short and plain, with no `fix:`-style prefixes. `just check` passes first.

## Building and checking

You need [just](https://just.systems) and a current Node with npm. Elm, its tests, its review and its formatter come from npm, pinned in `editor/package-lock.json` and `site/package-lock.json`.

| Task | Command |
|---|---|
| Everything a change must pass | `just check` |
| The editor's tests, review, format and JavaScript checks | `just editor-test` |
| The editor, into `editor/dist/` | `just editor-build` |
| Every UI component in every state, into `editor/gallery/` | `just editor-gallery` |
| The site's tests and review | `just site-test` |
| The site, with the editor and the manual, into `site/dist/` | `just site-build` |
| `site/dist/` on `http://127.0.0.1:8000/` | `just site-serve` |
| The manual's `manual.md` and `llms.txt`, from its chapters | `just manual` |
| `NRPN.md`, from the firmware the kit is built from (`CHIMERA_DIR`) | `just nrpn` |
| The manual is up to date and its links resolve | `just manual-check` |
| The editor in a browser against the firmware's simulator | `just e2e` (quick), `just e2e-full` |

`just e2e` builds the simulator from a chimera checkout: `CHIMERA_DIR`, else `./firmware`, else `../chimera`. It needs Chrome (`CHROME` is its path). Leave `UNIT` unset: with it, the tests run on a real unit.

`just site-publish` puts the site live on the `gh-pages` branch. Only the maintainer runs it; nothing else writes that branch.

## The editor and the site

Both are Elm 0.19.1, in `editor/` and `site/`, with small JavaScript files for what Elm can't reach (serial, USB, the WebAssembly modules).

- Make wrong states impossible in the types before checking for them at run time, and parse at the edge.
- `elm-review` allows no `_` over a custom type, no unused code and no missing type annotation. The rules are in `editor/review/` and `site/review/`.
- New code names things in full: `node tools/short-names.js --diff origin/main <files>` flags single-letter names in the lines you changed (`x`, `y` and `_` pass). Older code has many; fix only what your change touches.
- Every Elm and JavaScript source file opens with its SPDX line.
- `editor/kit/<version>/` is the firmware's, never edited here. It is made by `just editor-kit <version>` in joegiralt/chimera, and its `KIT` file names the firmware commit. A change to the editor's protocol lands in both repositories: the firmware there, then a new kit here with the editor change that reads it ([ADR 0322](https://github.com/joegiralt/chimera/blob/main/docs/adr/0322-the-editor-and-site-are-gplv3-in-chimera-releases.md)).

## The manual and the guides

- The manual is `manual/preenfm3/0.4/`, one Markdown file a chapter, listed in order by its `README.md`. Edit the chapter, run `just manual`, and commit the chapter with `manual.md` and `llms.txt`. `manual.md` is never edited by hand.
- `just manual-check` fails if a page or cell of the kit's schemas is named nowhere, so a new cell needs its line in the manual.
- The guides are the root Markdown files that `site/src/GuideId.elm` lists, and the site renders them. A new one needs its place there.
- Labels are written as the screen shows them, and the text describes the current release. What changed goes in the release notes.
- Pictures are in `manual/preenfm3/0.4/img/` and `docs/img/`.
- At a release, add the outgoing version's manual to `site/src/PreviousManuals.elm`, one line, so a unit still on it can read its own.
