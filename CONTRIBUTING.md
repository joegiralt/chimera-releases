# Contributing

This repository is the PreenFM3's user side of Chimera: the browser editor, the website, the manual and the downloads. The firmware code is in [joegiralt/chimera](https://github.com/joegiralt/chimera), which has [its own CONTRIBUTING.md](https://github.com/joegiralt/chimera/blob/main/CONTRIBUTING.md).

## Issues

Check [KNOWN-ISSUES.md](KNOWN-ISSUES.md), then [open an issue](../../issues/new/choose).

- **If you play Chimera, file here**, whatever it is about: you don't have to know which part is at fault. An issue that turns out to be in the firmware is transferred to [joegiralt/chimera](https://github.com/joegiralt/chimera/issues), and GitHub redirects its old link.
- **The editor, the site, the manual, the guides and the downloads** stay here.
- **Firmware work you have already traced to the code** can go straight to [joegiralt/chimera](https://github.com/joegiralt/chimera/issues).

Every issue carries one of `bug` (something is broken), `enhancement` (makes an existing feature better) or `feature` (something that doesn't exist yet). Epics, questions and owed hardware checks carry none.

Cite an issue as `chimera-releases#123`, `chimera#123` or by URL.

## Pull requests

Contributions to the editor and the site come under the GPL ([LICENSING.md](LICENSING.md), [ADR 0322](https://github.com/joegiralt/chimera/blob/main/docs/adr/0322-the-editor-and-site-are-gplv3-in-chimera-releases.md)). A contributor licence agreement is settled only in outline ([ADR 0271](https://github.com/joegiralt/chimera/blob/main/docs/adr/0271-open-everything-under-gplv3-at-1-0.md) § 4): it has not been chosen, so there is none to sign. The firmware takes no outside pull requests until it is in place.

You are free to fork all of it under the GPL.

A pull request's body closes each issue it resolves with `Closes #123` (for a firmware issue, `Closes joegiralt/chimera#123`), and says what changed and how it was checked. Commit messages are short and plain, with no `fix:`-style prefixes. `just check` passes first.

## Building and checking

You need [just](https://just.systems) and Node 22 with npm. Elm, its tests, its review and its formatter come from npm, pinned in `editor/package-lock.json` and `site/package-lock.json`.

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
| The manual is up to date and its links resolve | `just manual-check` |
| The editor in a browser against the firmware's simulator | `just e2e` (quick), `just e2e-full` |

`just e2e` builds the simulator from a chimera checkout: `CHIMERA_DIR`, else `./firmware`, else `../chimera`. It needs Chrome (`CHROME` is its path). Leave `UNIT` unset: with it, the tests run on a real unit.

`just site-publish` puts the site live on the `gh-pages` branch. Only the maintainer runs it; nothing else writes that branch.

## The editor and the site

Both are Elm 0.19.1, in `editor/` and `site/`, with small JavaScript files for what Elm can't reach (serial, USB, the WebAssembly modules).

- Make wrong states impossible in the types before checking for them at run time, and parse at the edge.
- Name things for what they hold: no single-letter names but `x` and `y` for screen coordinates. Older code still has some.
- Files aim under 1,000 lines and stay under 2,000. A split or a rename is agreed in an issue first, and its commit changes no behaviour.
- `elm-review` allows no `_` over a custom type, no unused code and no missing type annotation. The rules are in `editor/review/` and `site/review/`.
- Every Elm and JavaScript source file opens with its SPDX line.
- `editor/kit/<version>/` is the firmware's, never edited here. It is made by `just editor-kit <version>` in joegiralt/chimera, and its `KIT` file names the firmware commit. A change to the editor's protocol lands in both repositories: the firmware there, then a new kit here with the editor change that reads it ([ADR 0322](https://github.com/joegiralt/chimera/blob/main/docs/adr/0322-the-editor-and-site-are-gplv3-in-chimera-releases.md)).

## The manual and the guides

- The manual is `manual/preenfm3/0.4/`, one Markdown file a chapter, listed in order by its `README.md`. Edit the chapter, run `just manual`, and commit the chapter with `manual.md` and `llms.txt`. `manual.md` is never edited by hand.
- `just manual-check` fails if a page or cell of the kit's schemas is named nowhere, so a new cell needs its line in the manual.
- The guides are the Markdown files at the root, and the site renders them. A new one needs its place in `site/src/GuideId.elm`.
- Labels are written as the screen shows them, and the text describes the current release. What changed goes in the release notes.
- Pictures are in `manual/preenfm3/0.4/img/` and `docs/img/`.
