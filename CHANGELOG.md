## [29.10.4](https://github.com/dhis2/analytics/compare/v29.10.3...v29.10.4) (2026-12-16)


### Bug Fixes

* wrap pivot table column header labels instead of truncating them (DHIS2-21259) ([#1888](https://github.com/dhis2/analytics/issues/1888)) ([1776ebb](https://github.com/dhis2/analytics/commit/1776ebba36794d920f438b91990df934e3f4dc5f))

## [29.10.3](https://github.com/dhis2/analytics/compare/v29.10.2...v29.10.3) (2026-12-16)


### Bug Fixes

* reset the pivot table sort on update and count the filter row when clipping rows (DHIS2-22626, DHIS2-22527) ([#1887](https://github.com/dhis2/analytics/issues/1887)) ([2c87fc0](https://github.com/dhis2/analytics/commit/2c87fc01d847bc8a4bb0e276a72128908055da12))

## [29.10.2](https://github.com/dhis2/analytics/compare/v29.10.1...v29.10.2) (2026-12-07)


### Bug Fixes

* use the vis type for the file menu dialog labels of event visualizations (DHIS2-22681) ([#1883](https://github.com/dhis2/analytics/issues/1883)) ([6c821e4](https://github.com/dhis2/analytics/commit/6c821e430b693348657de1c49d58d9993722320f))

## [29.10.1](https://github.com/dhis2/analytics/compare/v29.10.0...v29.10.1) (2026-11-19)


### Bug Fixes

* keep the borders on fixed pivot table headers when scrolling (DHIS2-22539) ([#1881](https://github.com/dhis2/analytics/issues/1881)) ([cb5ee79](https://github.com/dhis2/analytics/commit/cb5ee79872963e671269bef02214297caca3f2fe))

# [29.10.0](https://github.com/dhis2/analytics/compare/v29.9.0...v29.10.0) (2026-11-18)


### Features

* support for v44 custom labels and translations (DHIS2-21717) ([#1874](https://github.com/dhis2/analytics/issues/1874)) ([952e4fe](https://github.com/dhis2/analytics/commit/952e4fe83bdd2207ec01c63570543a795261ac94))

# [29.9.0](https://github.com/dhis2/analytics/compare/v29.8.2...v29.9.0) (2026-11-09)


### Features

* **analytics-api:** accept an abort signal in analytics requests ([#1879](https://github.com/dhis2/analytics/issues/1879)) ([cbd9a66](https://github.com/dhis2/analytics/commit/cbd9a66129c313a316949b6758b32768a3cf8dc1))

## [29.8.2](https://github.com/dhis2/analytics/compare/v29.8.1...v29.8.2) (2026-11-04)


### Bug Fixes

* prevent apostrophes in org unit names from being HTML-escaped in display text ([#1878](https://github.com/dhis2/analytics/issues/1878)) ([a695c93](https://github.com/dhis2/analytics/commit/a695c937154d135bd199faf57c8a40f96268d283))

## [29.8.1](https://github.com/dhis2/analytics/compare/v29.8.0...v29.8.1) (2026-09-25)


### Bug Fixes

* event analytics response transformer support for novalue optionset option metadata (DHIS2-12978) ([#1845](https://github.com/dhis2/analytics/issues/1845)) ([768534a](https://github.com/dhis2/analytics/commit/768534a9e293f5d50f2697d2843eacac6bd42acd))

# [29.8.0](https://github.com/dhis2/analytics/compare/v29.7.1...v29.8.0) (2026-09-24)


### Features

* let the caller supply the pivot table filter line text ([#1861](https://github.com/dhis2/analytics/issues/1861)) ([877c8d5](https://github.com/dhis2/analytics/commit/877c8d5141bd590089fa2ce6e8e75952b339ef51))

## [29.7.1](https://github.com/dhis2/analytics/compare/v29.7.0...v29.7.1) (2026-09-24)


### Bug Fixes

* include source and doc files in package ([#1857](https://github.com/dhis2/analytics/issues/1857)) ([77ca197](https://github.com/dhis2/analytics/commit/77ca197d06c2f15d23964c615e33e06d2644605d))

# [29.7.0](https://github.com/dhis2/analytics/compare/v29.6.2...v29.7.0) (2026-09-23)


### Features

* wire display prop to organisation unit tree (DHIS2-21562) ([#1834](https://github.com/dhis2/analytics/issues/1834)) ([0d93e67](https://github.com/dhis2/analytics/commit/0d93e678de78be85e898176a045dc9b7a6185ce5))

## [29.6.2](https://github.com/dhis2/analytics/compare/v29.6.1...v29.6.2) (2026-09-21)


### Bug Fixes

* apply org unit hierarchy in event and enrollment pivot tables ([#1846](https://github.com/dhis2/analytics/issues/1846)) ([31b5967](https://github.com/dhis2/analytics/commit/31b59679042b3fa7056d7d59ad7ff0a472f251b7))

## [29.6.1](https://github.com/dhis2/analytics/compare/v29.6.0...v29.6.1) (2026-09-17)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([#1842](https://github.com/dhis2/analytics/issues/1842)) ([3c4b277](https://github.com/dhis2/analytics/commit/3c4b277949dbec595d8e788098f145a600c66566))

# [29.6.0](https://github.com/dhis2/analytics/compare/v29.5.5...v29.6.0) (2026-08-27)


### Features

* allow the app to override metaData.items names in the event response transformer ([#1843](https://github.com/dhis2/analytics/issues/1843)) ([3a6b1e5](https://github.com/dhis2/analytics/commit/3a6b1e584ce563e30a559366424ded7f3666f527))

## [29.5.5](https://github.com/dhis2/analytics/compare/v29.5.4...v29.5.5) (2026-06-30)


### Bug Fixes

* omit optionSetId from dataItems query on DHIS2 < v42 ([#1839](https://github.com/dhis2/analytics/issues/1839)) ([df530e2](https://github.com/dhis2/analytics/commit/df530e248bd82d986c32485702bf2a8ccf70855d))

## [29.5.4](https://github.com/dhis2/analytics/compare/v29.5.3...v29.5.4) (2026-06-25)


### Bug Fixes

* preserve period ids for program-level time dimensions in event PTs ([#1838](https://github.com/dhis2/analytics/issues/1838)) ([9ee7eb3](https://github.com/dhis2/analytics/commit/9ee7eb33bc483879098538ffd10d95297f9b3656))

## [29.5.3](https://github.com/dhis2/analytics/compare/v29.5.2...v29.5.3) (2026-06-11)


### Bug Fixes

* **OpenFileDialog:** use the same generic texts for both DV and EVER/LL ([#1837](https://github.com/dhis2/analytics/issues/1837)) ([b387e8f](https://github.com/dhis2/analytics/commit/b387e8fc96b05f4c72b25b23169889294f67a78e))

## [29.5.2](https://github.com/dhis2/analytics/compare/v29.5.1...v29.5.2) (2026-05-28)


### Bug Fixes

* lookup ID values in metadata items ([#1835](https://github.com/dhis2/analytics/issues/1835)) ([060b2e2](https://github.com/dhis2/analytics/commit/060b2e271ad464a146023f6644a554becd35be85))

## [29.5.1](https://github.com/dhis2/analytics/compare/v29.5.0...v29.5.1) (2026-05-13)


### Bug Fixes

* add support for enrollments/aggregate endpoint ([#1833](https://github.com/dhis2/analytics/issues/1833)) ([5ea2ecd](https://github.com/dhis2/analytics/commit/5ea2ecd8a5a80a09f4a9862d958dbb8d75de851f))

# [29.5.0](https://github.com/dhis2/analytics/compare/v29.4.3...v29.5.0) (2026-05-04)


### Features

* event analytics response and visualization transformations ([#1815](https://github.com/dhis2/analytics/issues/1815)) ([15a5007](https://github.com/dhis2/analytics/commit/15a5007d0f285fe30b9a15489bf1ae7bcba527d8))

## [29.4.3](https://github.com/dhis2/analytics/compare/v29.4.2...v29.4.3) (2026-04-16)


### Bug Fixes

* **about-ao:** spacing, padding, visual design adjustments ([c96611f](https://github.com/dhis2/analytics/commit/c96611f277adff53ea2017f690af55c3e5d66bda))

## [29.4.2](https://github.com/dhis2/analytics/compare/v29.4.1...v29.4.2) (2026-03-25)


### Bug Fixes

* config to satisfy node 24 + yarn upgrades ([#1826](https://github.com/dhis2/analytics/issues/1826)) ([76f86d7](https://github.com/dhis2/analytics/commit/76f86d715aa15046333095e12b9feb52b1d93adc))

## [29.4.1](https://github.com/dhis2/analytics/compare/v29.4.0...v29.4.1) (2026-03-17)


### Bug Fixes

* upgrade deps to support custom translations ([#1825](https://github.com/dhis2/analytics/issues/1825)) ([ed6023f](https://github.com/dhis2/analytics/commit/ed6023fa6a1c74b1625abbcd346965f593a95d8b))

# [29.4.0](https://github.com/dhis2/analytics/compare/v29.3.3...v29.4.0) (2026-03-16)


### Features

* add flexibility to DataDimension ([#1819](https://github.com/dhis2/analytics/issues/1819)) ([328bc5d](https://github.com/dhis2/analytics/commit/328bc5db79c4b653f8fe73b38df57c33610fe61a))

## [29.3.3](https://github.com/dhis2/analytics/compare/v29.3.2...v29.3.3) (2026-03-14)


### Bug Fixes

* check against invalid year in fixed periods ([#1821](https://github.com/dhis2/analytics/issues/1821)) ([cb1ee75](https://github.com/dhis2/analytics/commit/cb1ee75801f9d4157e8117b60f4e6174ca71096d))

## [29.3.2](https://github.com/dhis2/analytics/compare/v29.3.1...v29.3.2) (2026-03-11)


### Bug Fixes

* version specific period types ([#1820](https://github.com/dhis2/analytics/issues/1820)) ([2c78208](https://github.com/dhis2/analytics/commit/2c78208dfecae4617cb5ae78cad99ee8501b696b))

## [29.3.1](https://github.com/dhis2/analytics/compare/v29.3.0...v29.3.1) (2026-03-06)


### Bug Fixes

* yearly and fy period type mapping (DHIS2-21028) ([#1817](https://github.com/dhis2/analytics/issues/1817)) ([51b7042](https://github.com/dhis2/analytics/commit/51b70427cc5bb50939a2110bce6b3b705a880b9e))

# [29.3.0](https://github.com/dhis2/analytics/compare/v29.2.1...v29.3.0) (2026-03-03)


### Features

* use enabled period types (DHIS2-21001) ([#1801](https://github.com/dhis2/analytics/issues/1801)) ([1550e4c](https://github.com/dhis2/analytics/commit/1550e4c757234886303cdc98122501a54407e9f5))

## [29.2.1](https://github.com/dhis2/analytics/compare/v29.2.0...v29.2.1) (2026-03-01)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([927f4a0](https://github.com/dhis2/analytics/commit/927f4a0f2afdb4400c757368ed6f914bb939343a))

# [29.2.0](https://github.com/dhis2/analytics/compare/v29.1.1...v29.2.0) (2026-02-18)


### Features

* export FileMenu dialogs ([#1811](https://github.com/dhis2/analytics/issues/1811)) ([95bb0d9](https://github.com/dhis2/analytics/commit/95bb0d9611a836e712f0f752a9c0d58625c40cfd))

## [29.1.1](https://github.com/dhis2/analytics/compare/v29.1.0...v29.1.1) (2026-02-15)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([bae19bc](https://github.com/dhis2/analytics/commit/bae19bca5fb62a6b14f69f7ba7f4344ce9a144d3))

# [29.1.0](https://github.com/dhis2/analytics/compare/v29.0.5...v29.1.0) (2026-02-10)


### Features

* use identifiable token + ui upgrade ([#1807](https://github.com/dhis2/analytics/issues/1807)) ([578a573](https://github.com/dhis2/analytics/commit/578a573ff6295c731b7c7d0fcae72539382d0340))

## [29.0.5](https://github.com/dhis2/analytics/compare/v29.0.4...v29.0.5) (2026-02-01)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([a3ecc33](https://github.com/dhis2/analytics/commit/a3ecc33c0bd73968e96809152358fb5a45b3da28))

## [29.0.4](https://github.com/dhis2/analytics/compare/v29.0.3...v29.0.4) (2025-12-16)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([48e3520](https://github.com/dhis2/analytics/commit/48e35207fbf3cd05c575331657562911e864f704))

## [29.0.3](https://github.com/dhis2/analytics/compare/v29.0.2...v29.0.3) (2025-11-04)


### Bug Fixes

* trigger publish ([#1798](https://github.com/dhis2/analytics/issues/1798)) ([d5a2c1c](https://github.com/dhis2/analytics/commit/d5a2c1c5d95b48d2d277d97b28080b8766d20feb))
* **translations:** sync translations from transifex (master) ([#1786](https://github.com/dhis2/analytics/issues/1786)) ([eb61d5b](https://github.com/dhis2/analytics/commit/eb61d5b8e91f80f7f5c90fe911856c2d36a6d247))
* interpretations panel not showing for pivot tables ([#1796](https://github.com/dhis2/analytics/issues/1796)) ([2b0bf0c](https://github.com/dhis2/analytics/commit/2b0bf0c8ef64288b2a6537c0bfcb6ff5c41cbbd2))

## [29.0.2](https://github.com/dhis2/analytics/compare/v29.0.1...v29.0.2) (2025-10-30)


### Bug Fixes

* address 2 comment edit issues and a display-property issue ([#1797](https://github.com/dhis2/analytics/issues/1797)) ([613f8b2](https://github.com/dhis2/analytics/commit/613f8b21e5187dcb252acad09459342e85bc10c1))

## [29.0.1](https://github.com/dhis2/analytics/compare/v29.0.0...v29.0.1) (2025-10-28)


### Bug Fixes

* pass a valid function to the cancel button onClick ([#1795](https://github.com/dhis2/analytics/issues/1795)) ([128728b](https://github.com/dhis2/analytics/commit/128728b396067d8b289d06a9a9fee57df8911455))

# [29.0.0](https://github.com/dhis2/analytics/compare/v28.1.3...v29.0.0) (2025-10-28)


### Features

* add InterpretationsProvider and refactor components to use it ([#1791](https://github.com/dhis2/analytics/issues/1791)) ([f62f4b8](https://github.com/dhis2/analytics/commit/f62f4b82fc57e0e1b68b80ace67c1bcd2e3ed055))


### BREAKING CHANGES

* apps can no longer import InterpretationThread

* fix: remove overflow-y which breaks the EVER plugin content

This CSS rule was initially added for fixing DHIS2-15558 and it seems to
only affect the LL plugin where a vertical scrollbar appears in the
Modal.
Although the LL app is going to be replaced by the EVER app,
there might be a better fix for this which works in both apps.

* Revert "fix: remove overflow-y which breaks the EVER plugin content"

We should fix the issue in the EVER LineList components instead.
The change also causes an extra vertical scrollbar when there is a lot
of content in the interpretations thread.

* chore: address PR comments

* chore: remove redundant prop from interpretations unit in demo story

* fix: memoize the InterpretationThread to fix initial focus issues

* Revert "fix: memoize the InterpretationThread to fix initial focus issues"

This reverts commit b96a3e2faf27bdc4d14c33879f397d59cc38527f.

* fix: focus the rich-text-editor after a timeout

## [28.1.3](https://github.com/dhis2/analytics/compare/v28.1.2...v28.1.3) (2025-10-16)


### Bug Fixes

* total cell crash due to empty currentHeader ([#1794](https://github.com/dhis2/analytics/issues/1794)) ([5739fe1](https://github.com/dhis2/analytics/commit/5739fe1a42213bc48421fd43abf2a1c8216f7525))

## [28.1.2](https://github.com/dhis2/analytics/compare/v28.1.1...v28.1.2) (2025-10-10)


### Bug Fixes

* hide indicator type factor when factor is 1 ([#1792](https://github.com/dhis2/analytics/issues/1792)) ([79ea2a3](https://github.com/dhis2/analytics/commit/79ea2a3b745146a33eec3e404af3ab08966b5ca5))

## [28.1.1](https://github.com/dhis2/analytics/compare/v28.1.0...v28.1.1) (2025-10-10)


### Bug Fixes

* turn off series animation for dashboard ([#1793](https://github.com/dhis2/analytics/issues/1793)) ([50f84f8](https://github.com/dhis2/analytics/commit/50f84f86dc8c674fb1364f0d9d7658dd81981609))

# [28.1.0](https://github.com/dhis2/analytics/compare/v28.0.5...v28.1.0) (2025-09-05)


### Features

* event analytics response transformers (DHIS2-19818) ([#1788](https://github.com/dhis2/analytics/issues/1788)) ([257adff](https://github.com/dhis2/analytics/commit/257adffabde0844660460b871d9e19ae29a50692)), closes [#1790](https://github.com/dhis2/analytics/issues/1790)

## [28.0.5](https://github.com/dhis2/analytics/compare/v28.0.4...v28.0.5) (2025-09-02)


### Bug Fixes

* **OpenFileDialog:** respect filterVisTypes prop when All types is selected ([#1789](https://github.com/dhis2/analytics/issues/1789)) ([4a71211](https://github.com/dhis2/analytics/commit/4a712118287b786c226010b27ad0705de31405c2))

## [28.0.4](https://github.com/dhis2/analytics/compare/v28.0.3...v28.0.4) (2025-07-03)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([#1783](https://github.com/dhis2/analytics/issues/1783)) ([0442030](https://github.com/dhis2/analytics/commit/04420305f109b8ee5c79e36bb4c681a9c13aa403))

## [28.0.3](https://github.com/dhis2/analytics/compare/v28.0.2...v28.0.3) (2025-06-06)


### Bug Fixes

* avoid crash in TranslationDialog component (DHIS2-19539) ([#1779](https://github.com/dhis2/analytics/issues/1779)) ([dd6ad13](https://github.com/dhis2/analytics/commit/dd6ad137aef47141373fd10cd39d6eefc71b6f11))

## [28.0.2](https://github.com/dhis2/analytics/compare/v28.0.1...v28.0.2) (2025-06-04)


### Bug Fixes

* do not call getTrimmedConfig if hideEmptyRowItems is not available (DHIS2-19611) ([#1780](https://github.com/dhis2/analytics/issues/1780)) ([41e5bb4](https://github.com/dhis2/analytics/commit/41e5bb423edda39b81a7158958a7c058dfdf60fb))

## [28.0.1](https://github.com/dhis2/analytics/compare/v28.0.0...v28.0.1) (2025-05-20)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([#1778](https://github.com/dhis2/analytics/issues/1778)) ([7485bfc](https://github.com/dhis2/analytics/commit/7485bfcb35dd98976210a654fb05ab1fc1c4ea24))
* upgrade Highcharts from v10 to v12 ([#1728](https://github.com/dhis2/analytics/issues/1728)) ([6598cad](https://github.com/dhis2/analytics/commit/6598cadb9738e334463b852a7b71b4dfe6e0760a)), closes [#1731](https://github.com/dhis2/analytics/issues/1731)

# [28.0.0](https://github.com/dhis2/analytics/compare/v27.0.1...v28.0.0) (2025-05-14)


### Bug Fixes

* do not fetch subscribers as that should be fetched already ([#1777](https://github.com/dhis2/analytics/issues/1777)) ([af5868c](https://github.com/dhis2/analytics/commit/af5868ce2b6a28aad43e0c642b654c1a094b91b1))


### BREAKING CHANGES

* As a quick workaround for renaming bugs, a solution was implemented where
the preparePayloadForSave function would fetch the subscribers property
so that it would not be overwritten during a rename. However, it is still possible 
to overwrite other newer changes by a different user. The best solution to deal
with the lack of a PATCH is that each app fetches the entire visualization
object prior to rename. Thus, the only job for the preparePayloadForSave
function is to handle name and description changes.

## [27.0.1](https://github.com/dhis2/analytics/compare/v27.0.0...v27.0.1) (2025-04-23)


### Bug Fixes

* fix sorting in PT when percentage of rows is used (DHIS2-5455) ([#1774](https://github.com/dhis2/analytics/issues/1774)) ([aaf1106](https://github.com/dhis2/analytics/commit/aaf1106ab66ed33ad17a6e3e6d4baf4bc84b20aa))

# [27.0.0](https://github.com/dhis2/analytics/compare/v26.13.4...v27.0.0) (2025-04-17)


### Bug Fixes

* return new name and desc from file menu rename instead of PATCH request [DHIS2-19433] ([#1771](https://github.com/dhis2/analytics/issues/1771)) ([6fa6487](https://github.com/dhis2/analytics/commit/6fa64871799be4ea0701b5ce7c0517b27d453df4))


### BREAKING CHANGES

* Instead of using patch, which causes several backend errors, the rename dialog
now just returns the user's changes to name and description, and leaves it
to the app to save the changes.

To support save centrally for analytics apps, preparePayloadForSave was added

This is a workaround until problems with patch are fixed.

## [26.13.4](https://github.com/dhis2/analytics/compare/v26.13.3...v26.13.4) (2025-04-10)


### Bug Fixes

* print the name of relative periods instead of actual periods (DHIS2-19454) ([#1772](https://github.com/dhis2/analytics/issues/1772)) ([b383ae7](https://github.com/dhis2/analytics/commit/b383ae7ca70e6285448d7ad746ea889451c65082))

## [26.13.3](https://github.com/dhis2/analytics/compare/v26.13.2...v26.13.3) (2025-04-01)


### Bug Fixes

* fix hyperlinks to work in global shell (DHIS2-19274) ([#1770](https://github.com/dhis2/analytics/issues/1770)) ([5be010c](https://github.com/dhis2/analytics/commit/5be010c2c4339a451432251187c8a0e38ac6ccdd))

## [26.13.2](https://github.com/dhis2/analytics/compare/v26.13.1...v26.13.2) (2025-03-30)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([0c239d5](https://github.com/dhis2/analytics/commit/0c239d54397b7a2043136e1f15df5f321bec6d60))

## [26.13.1](https://github.com/dhis2/analytics/compare/v26.13.0...v26.13.1) (2025-03-23)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([cd642c8](https://github.com/dhis2/analytics/commit/cd642c816c062ee21dbfcd29657560364ade0853))

# [26.13.0](https://github.com/dhis2/analytics/compare/v26.12.3...v26.13.0) (2025-03-18)


### Features

* implement option set selector in Data dimension modal (DHIS2-17872) ([#1746](https://github.com/dhis2/analytics/issues/1746)) ([9bd5af0](https://github.com/dhis2/analytics/commit/9bd5af02ff4188d9b9f6562015fb04553e481149))

## [26.12.3](https://github.com/dhis2/analytics/compare/v26.12.2...v26.12.3) (2025-03-04)


### Bug Fixes

* **dimensions-panel:** prevent movement of content in dimension item on hover [DHIS2-19046] ([#1762](https://github.com/dhis2/analytics/issues/1762)) ([e47b168](https://github.com/dhis2/analytics/commit/e47b168a7d1b33c8b1ac2e826ffe857dd1d11eb0))

## [26.12.2](https://github.com/dhis2/analytics/compare/v26.12.1...v26.12.2) (2025-02-25)


### Bug Fixes

* allow blank cumulative values (DHIS2-18976) ([#1760](https://github.com/dhis2/analytics/issues/1760)) ([1fec4a3](https://github.com/dhis2/analytics/commit/1fec4a37397a92354cbdf540ea0bfc699f2c1a2b))

## [26.12.1](https://github.com/dhis2/analytics/compare/v26.12.0...v26.12.1) (2025-02-23)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([c3f8731](https://github.com/dhis2/analytics/commit/c3f873109fa63e36e469f55f15cb1a9640a2ab43))

# [26.12.0](https://github.com/dhis2/analytics/compare/v26.11.1...v26.12.0) (2025-02-13)


### Features

* implement dashboard plugin wrapper ([#1748](https://github.com/dhis2/analytics/issues/1748)) ([7487182](https://github.com/dhis2/analytics/commit/7487182fc606f52a9daca8ad15d09545e80eb12b))

## [26.11.1](https://github.com/dhis2/analytics/compare/v26.11.0...v26.11.1) (2025-02-09)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([f9e3843](https://github.com/dhis2/analytics/commit/f9e384370dad6d968156489f01de6dc468d764ac))

# [26.11.0](https://github.com/dhis2/analytics/compare/v26.10.2...v26.11.0) (2025-02-06)


### Features

* add flexibility to PeriodDimension and periods utils ([#1735](https://github.com/dhis2/analytics/issues/1735)) ([8ce7458](https://github.com/dhis2/analytics/commit/8ce7458c485c3fedb520fc7cde752ea65d157149))

## [26.10.2](https://github.com/dhis2/analytics/compare/v26.10.1...v26.10.2) (2025-02-04)


### Bug Fixes

* pivot table crashes when setting hide empty columns ([#1747](https://github.com/dhis2/analytics/issues/1747)) ([f8c01cb](https://github.com/dhis2/analytics/commit/f8c01cb7d4077a5d15fa022e012c37d1a70eaa32))

## [26.10.1](https://github.com/dhis2/analytics/compare/v26.10.0...v26.10.1) (2025-02-04)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([2dceb0e](https://github.com/dhis2/analytics/commit/2dceb0e56457258bde554dc420b9a40fb09cb725))

# [26.10.0](https://github.com/dhis2/analytics/compare/v26.9.6...v26.10.0) (2025-01-09)


### Features

* display type and definitions in data item selector (DHIS2-14774) ([#1713](https://github.com/dhis2/analytics/issues/1713)) ([27f4b65](https://github.com/dhis2/analytics/commit/27f4b6533688586313fd7a8918c532205acc2c48))

## [26.9.6](https://github.com/dhis2/analytics/compare/v26.9.5...v26.9.6) (2024-12-22)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([d6618f2](https://github.com/dhis2/analytics/commit/d6618f285a6682d8f1efa43e571ad6401a597fb7))

## [26.9.5](https://github.com/dhis2/analytics/compare/v26.9.4...v26.9.5) (2024-12-15)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([e15b034](https://github.com/dhis2/analytics/commit/e15b034bbfbf538858d461b46581caf7963ac8bb))

## [26.9.4](https://github.com/dhis2/analytics/compare/v26.9.3...v26.9.4) (2024-12-08)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([84877fd](https://github.com/dhis2/analytics/commit/84877fd0555146fa0289f3d12bdeb5d1216ec494))

## [26.9.3](https://github.com/dhis2/analytics/compare/v26.9.2...v26.9.3) (2024-11-22)


### Bug Fixes

* enable ou tree and levels/groups with user orgunits (DHIS2-18066) ([#1702](https://github.com/dhis2/analytics/issues/1702)) ([f58c708](https://github.com/dhis2/analytics/commit/f58c708af214f13147e5c95ede8545fc5c03bc57))

## [26.9.2](https://github.com/dhis2/analytics/compare/v26.9.1...v26.9.2) (2024-11-03)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([ce24864](https://github.com/dhis2/analytics/commit/ce248640f88ea49ebe5004d93b7fa2beac8254dc))

## [26.9.1](https://github.com/dhis2/analytics/compare/v26.9.0...v26.9.1) (2024-10-27)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([9a507a2](https://github.com/dhis2/analytics/commit/9a507a2236567597f0cda20e4a0fff9fc1d082f3))

# [26.9.0](https://github.com/dhis2/analytics/compare/v26.8.8...v26.9.0) (2024-10-22)


### Features

* implement Single Value as a Highcharts.Chart instance and add offline exporting module ([#1698](https://github.com/dhis2/analytics/issues/1698)) ([40fdfba](https://github.com/dhis2/analytics/commit/40fdfba1c3041cb7cf57845aa101c8a64f0cd919))

## [26.8.8](https://github.com/dhis2/analytics/compare/v26.8.7...v26.8.8) (2024-10-20)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([f187092](https://github.com/dhis2/analytics/commit/f1870928b37733395d7f911f48ea7268fed97be1))

## [26.8.7](https://github.com/dhis2/analytics/compare/v26.8.6...v26.8.7) (2024-10-18)


### Bug Fixes

* compute totals and cumulative values for numeric/boolean types respecting totalAggregationType (DHIS2-9155) ([#1700](https://github.com/dhis2/analytics/issues/1700)) ([a2bfd20](https://github.com/dhis2/analytics/commit/a2bfd203cb53f174106d8b570cea52cbfc6136f7))

## [26.8.6](https://github.com/dhis2/analytics/compare/v26.8.5...v26.8.6) (2024-10-06)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([60f505e](https://github.com/dhis2/analytics/commit/60f505e792cceafba9ba8275031fad82641d9411))

## [26.8.5](https://github.com/dhis2/analytics/compare/v26.8.4...v26.8.5) (2024-09-22)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([6285f9a](https://github.com/dhis2/analytics/commit/6285f9a43d7adf2b61bbe8bfbaae865380fb8b8a))

## [26.8.4](https://github.com/dhis2/analytics/compare/v26.8.3...v26.8.4) (2024-09-12)


### Bug Fixes

* add translucent prop to CachedDataQueryProvider (DHIS2-18029) ([#1699](https://github.com/dhis2/analytics/issues/1699)) ([ae4dbe6](https://github.com/dhis2/analytics/commit/ae4dbe63add659b4a2d0c8aab543721b0a85ab60))

## [26.8.3](https://github.com/dhis2/analytics/compare/v26.8.2...v26.8.3) (2024-08-27)


### Bug Fixes

* compute subtotals/totals for boolean types (DHIS2-9155) ([#1696](https://github.com/dhis2/analytics/issues/1696)) ([3392d78](https://github.com/dhis2/analytics/commit/3392d783b51dd8715beb09b673e567580005a0a2))

## [26.8.2](https://github.com/dhis2/analytics/compare/v26.8.1...v26.8.2) (2024-08-27)


### Bug Fixes

* add AO TYPE for event chart and event report ([#1697](https://github.com/dhis2/analytics/issues/1697)) ([efff1c8](https://github.com/dhis2/analytics/commit/efff1c81845a974fe8c60b593e6bbe42c19682d7))

## [26.8.1](https://github.com/dhis2/analytics/compare/v26.8.0...v26.8.1) (2024-08-08)


### Bug Fixes

* sort analytics request params and items for cache hit optimization (DHIS2-17861) ([#1695](https://github.com/dhis2/analytics/issues/1695)) ([80c9306](https://github.com/dhis2/analytics/commit/80c93068991aee21556f12960567cca7b594a324))

# [26.8.0](https://github.com/dhis2/analytics/compare/v26.7.9...v26.8.0) (2024-08-01)


### Features

* pivot table as default vis type in DV ([#1694](https://github.com/dhis2/analytics/issues/1694)) ([ef6f6ab](https://github.com/dhis2/analytics/commit/ef6f6ab9a94b427af71c36af9f004c95660d8221))

## [26.7.9](https://github.com/dhis2/analytics/compare/v26.7.8...v26.7.9) (2024-07-24)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([9bc81ab](https://github.com/dhis2/analytics/commit/9bc81ab1bec16886ad48540f3a3828a97f841ce3))

## [26.7.8](https://github.com/dhis2/analytics/compare/v26.7.7...v26.7.8) (2024-07-12)


### Bug Fixes

* do not call period generator with non-4-digit year (DHIS2-17707) ([#1690](https://github.com/dhis2/analytics/issues/1690)) ([f2f516d](https://github.com/dhis2/analytics/commit/f2f516de181f6413061a1bfce5606d7575e5e1f5))

## [26.7.7](https://github.com/dhis2/analytics/compare/v26.7.6...v26.7.7) (2024-07-08)


### Bug Fixes

* remove duplicate @dhis2/multi-calendar-dates dependency ([#1689](https://github.com/dhis2/analytics/issues/1689)) ([3e5ece9](https://github.com/dhis2/analytics/commit/3e5ece9b59f45c5902a882dedc40fd1c28322e8a))

## [26.7.6](https://github.com/dhis2/analytics/compare/v26.7.5...v26.7.6) (2024-06-26)


### Bug Fixes

* apply legend to all numeric and boolean types (DHIS2-17611) ([#1683](https://github.com/dhis2/analytics/issues/1683)) ([e93b106](https://github.com/dhis2/analytics/commit/e93b106f7e0b3ab9ebae8a21a07d5cebee3d48d3))

## [26.7.5](https://github.com/dhis2/analytics/compare/v26.7.4...v26.7.5) (2024-06-25)


### Bug Fixes

* update multicalendar dep for translations (DHIS2-16904) ([#1685](https://github.com/dhis2/analytics/issues/1685)) ([b3a48ba](https://github.com/dhis2/analytics/commit/b3a48ba8cff9956468a2670c0dda16549247bd18))

## [26.7.4](https://github.com/dhis2/analytics/compare/v26.7.3...v26.7.4) (2024-06-20)


### Bug Fixes

* **pivot-table:** use a scoped base selector and global sub selectors ([#1681](https://github.com/dhis2/analytics/issues/1681)) ([44b753a](https://github.com/dhis2/analytics/commit/44b753a5dc618d20e92a056691819ea5cee351b3))

## [26.7.3](https://github.com/dhis2/analytics/compare/v26.7.2...v26.7.3) (2024-06-16)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([4160138](https://github.com/dhis2/analytics/commit/41601383b5b918914757841791cd62c1a87ec135))

## [26.7.2](https://github.com/dhis2/analytics/compare/v26.7.1...v26.7.2) (2024-06-12)


### Bug Fixes

* separator for hundreds, thousands and millions is missing in the Pie charts (DHIS2-16172) ([#1677](https://github.com/dhis2/analytics/issues/1677)) ([ad8c799](https://github.com/dhis2/analytics/commit/ad8c799187a8f143eb16a3f554e5e02afa4a4256))

## [26.7.1](https://github.com/dhis2/analytics/compare/v26.7.0...v26.7.1) (2024-06-09)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([5afb945](https://github.com/dhis2/analytics/commit/5afb945ce6a9efa4e748475ef51710272cd0f417))

# [26.7.0](https://github.com/dhis2/analytics/compare/v26.6.14...v26.7.0) (2024-06-06)


### Features

* rich text and user mention components (DHIS2-15522) ([#1525](https://github.com/dhis2/analytics/issues/1525)) ([5681126](https://github.com/dhis2/analytics/commit/5681126100d7a8ad06a81cf3c0cd2db4841a1ae4))

## [26.6.14](https://github.com/dhis2/analytics/compare/v26.6.13...v26.6.14) (2024-06-03)


### Bug Fixes

* numbers are misaligned in pivot table (DHIS2-16900) ([#1668](https://github.com/dhis2/analytics/issues/1668)) ([454f9a1](https://github.com/dhis2/analytics/commit/454f9a13cbd2ccabce70ffa2dd5fef2a4d8ea686))

## [26.6.13](https://github.com/dhis2/analytics/compare/v26.6.12...v26.6.13) (2024-05-31)


### Bug Fixes

* generate correct link for line listing app in FileMenu (DHIS2-16018) ([#1669](https://github.com/dhis2/analytics/issues/1669)) ([c5c9135](https://github.com/dhis2/analytics/commit/c5c9135857343ddecf3c741904bdb2b86e6b000b))

## [26.6.12](https://github.com/dhis2/analytics/compare/v26.6.11...v26.6.12) (2024-05-26)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([2e7d587](https://github.com/dhis2/analytics/commit/2e7d5878f21c637ce8f277a01f122147d3163337))

## [26.6.11](https://github.com/dhis2/analytics/compare/v26.6.10...v26.6.11) (2024-05-19)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([cb31357](https://github.com/dhis2/analytics/commit/cb313574c4ece7a38823910bfc2d5653c7375ae7))

## [26.6.10](https://github.com/dhis2/analytics/compare/v26.6.9...v26.6.10) (2024-05-14)


### Bug Fixes

* dimension list design (DHIS2-16270) ([#1530](https://github.com/dhis2/analytics/issues/1530)) ([e3931e6](https://github.com/dhis2/analytics/commit/e3931e68a1694b81640d0584a585746132ee74de))

## [26.6.9](https://github.com/dhis2/analytics/compare/v26.6.8...v26.6.9) (2024-05-08)


### Bug Fixes

* system / user setting for display name not respected in Org Unit tree (DHIS2-15000) ([#1664](https://github.com/dhis2/analytics/issues/1664)) ([899358d](https://github.com/dhis2/analytics/commit/899358d5ea5a486f299ab54ded7b3184608e4bf7))

## [26.6.8](https://github.com/dhis2/analytics/compare/v26.6.7...v26.6.8) (2024-05-06)


### Bug Fixes

* fix a crash when row totals is enabled (DHIS2-17297) ([#1660](https://github.com/dhis2/analytics/issues/1660)) ([be6ea56](https://github.com/dhis2/analytics/commit/be6ea56d1c733aba497d669184668f96e8ae344b))

## [26.6.7](https://github.com/dhis2/analytics/compare/v26.6.6...v26.6.7) (2024-05-05)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([cfc3e55](https://github.com/dhis2/analytics/commit/cfc3e55231fd84d0bd5b4eff8c8b9e5bc3e05480))

## [26.6.6](https://github.com/dhis2/analytics/compare/v26.6.5...v26.6.6) (2024-04-28)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([746dbb9](https://github.com/dhis2/analytics/commit/746dbb97a1bd58b7a921d3a470b113d20b19d2ac))

## [26.6.5](https://github.com/dhis2/analytics/compare/v26.6.4...v26.6.5) (2024-04-22)


### Bug Fixes

* **interpretations:** plugin flashes when interacting with Interpretations modal ([#1608](https://github.com/dhis2/analytics/issues/1608)) ([e65e917](https://github.com/dhis2/analytics/commit/e65e917e32fcb28759a913ddc55d98478f6c4d27))

## [26.6.4](https://github.com/dhis2/analytics/compare/v26.6.3...v26.6.4) (2024-04-21)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([4b35e69](https://github.com/dhis2/analytics/commit/4b35e6910db17ddbd96b4030ee528b82f045b7e4))

## [26.6.3](https://github.com/dhis2/analytics/compare/v26.6.2...v26.6.3) (2024-04-19)


### Bug Fixes

* **aboutAOUnit:** newlines missing in AO description  ([#1655](https://github.com/dhis2/analytics/issues/1655)) ([98580ae](https://github.com/dhis2/analytics/commit/98580ae8c9a7b0cb723a4712bf2da953b2e6b613))

## [26.6.2](https://github.com/dhis2/analytics/compare/v26.6.1...v26.6.2) (2024-04-14)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([e1eae74](https://github.com/dhis2/analytics/commit/e1eae74a18eabd228c58a91fa19413d4e338c4cc))

## [26.6.1](https://github.com/dhis2/analytics/compare/v26.6.0...v26.6.1) (2024-03-24)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([6362f7e](https://github.com/dhis2/analytics/commit/6362f7ec35219997971531345fdde81021493129))

# [26.6.0](https://github.com/dhis2/analytics/compare/v26.5.0...v26.6.0) (2024-03-13)


### Features

* add support for trackedEntities analytics requests (DHIS2-16023) ([#1594](https://github.com/dhis2/analytics/issues/1594)) ([885af10](https://github.com/dhis2/analytics/commit/885af10022a022b1204fa9be0efa868c70b210a7))

# [26.5.0](https://github.com/dhis2/analytics/compare/v26.4.1...v26.5.0) (2024-03-13)


### Features

* add support for Outliers table vis type in DV (DHIS2-13858) ([#1598](https://github.com/dhis2/analytics/issues/1598)) ([d9b1ccd](https://github.com/dhis2/analytics/commit/d9b1ccd7529adccb8dd1579e881721d685e7cb1d))

## [26.4.1](https://github.com/dhis2/analytics/compare/v26.4.0...v26.4.1) (2024-03-05)


### Bug Fixes

* interpretations panel renders with flashing when liking or unliking an interpretation ([#1600](https://github.com/dhis2/analytics/issues/1600)) ([bb32565](https://github.com/dhis2/analytics/commit/bb32565960a5f813aaac594b61edc2f9e53d6a4d))
* use translated title and subtitle when available (DHIS2-16216) ([#1597](https://github.com/dhis2/analytics/issues/1597)) ([5a91391](https://github.com/dhis2/analytics/commit/5a91391272022aab14081ba65e0b103693e01daa))

# [26.4.0](https://github.com/dhis2/analytics/compare/v26.3.1...v26.4.0) (2024-03-04)


### Features

* update interpretations component so it can be used in dashboard items ([#1510](https://github.com/dhis2/analytics/issues/1510)) ([163abf6](https://github.com/dhis2/analytics/commit/163abf60326a97248daa019c65b4658c78701780))

## [26.3.1](https://github.com/dhis2/analytics/compare/v26.3.0...v26.3.1) (2024-02-28)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([1f30bb2](https://github.com/dhis2/analytics/commit/1f30bb2db5d16c1cff95437006db64e6060ae3d2))

# [26.3.0](https://github.com/dhis2/analytics/compare/v26.2.4...v26.3.0) (2024-01-25)


### Features

* add classname prop to hover-menu-dropdown ([57eb703](https://github.com/dhis2/analytics/commit/57eb703a4227e6496d021fdb17d6d4fd0e935eb9))

## [26.2.4](https://github.com/dhis2/analytics/compare/v26.2.3...v26.2.4) (2024-01-21)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([41aa57f](https://github.com/dhis2/analytics/commit/41aa57ff24e790b8db2e21d916b22fb03d6878b2))

## [26.2.3](https://github.com/dhis2/analytics/compare/v26.2.2...v26.2.3) (2024-01-19)


### Bug Fixes

* adjust width of interpretation reply input when in focus [DHIS2-16429] ([#1607](https://github.com/dhis2/analytics/issues/1607)) ([14fbfb5](https://github.com/dhis2/analytics/commit/14fbfb5bbfbbaa430631d39b8ca77c68817f10a4))

## [26.2.2](https://github.com/dhis2/analytics/compare/v26.2.1...v26.2.2) (2024-01-02)


### Bug Fixes

* add white-space css to preserve paragraphs in interpretations ([#1599](https://github.com/dhis2/analytics/issues/1599)) ([52ae98d](https://github.com/dhis2/analytics/commit/52ae98d3cadd975c2079055b00adba58f0982ef4))

## [26.2.1](https://github.com/dhis2/analytics/compare/v26.2.0...v26.2.1) (2023-12-24)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([bac4cc9](https://github.com/dhis2/analytics/commit/bac4cc94572b2e8367fb3d1f061eb7ed122f372f))

# [26.2.0](https://github.com/dhis2/analytics/compare/v26.1.8...v26.2.0) (2023-12-14)


### Features

* implement cumulative values in PT engine (DHIS2-5497) ([#1567](https://github.com/dhis2/analytics/issues/1567)) ([2b404b4](https://github.com/dhis2/analytics/commit/2b404b423cfb49347bdf57125870bb7b55338322))

## [26.1.8](https://github.com/dhis2/analytics/compare/v26.1.7...v26.1.8) (2023-11-26)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([43a607b](https://github.com/dhis2/analytics/commit/43a607ba0310b19edd07d866f15337e736567b2f))

## [26.1.7](https://github.com/dhis2/analytics/compare/v26.1.6...v26.1.7) (2023-11-19)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([cb4a052](https://github.com/dhis2/analytics/commit/cb4a052a19ebdced3ea7b6ffb7d1c40064abac38))

## [26.1.6](https://github.com/dhis2/analytics/compare/v26.1.5...v26.1.6) (2023-11-07)


### Bug Fixes

* use json+patch for PATCH requests ([#1593](https://github.com/dhis2/analytics/issues/1593)) ([bdb0b9c](https://github.com/dhis2/analytics/commit/bdb0b9ceaa5ef102ef9768038c763b70a3d5e7d1))

## [26.1.5](https://github.com/dhis2/analytics/compare/v26.1.4...v26.1.5) (2023-11-03)


### Bug Fixes

* use correct colors in "basic" color set ([#1592](https://github.com/dhis2/analytics/issues/1592)) ([6356250](https://github.com/dhis2/analytics/commit/63562501bd8b020742bb7ee8b17621975790c3c6))

## [26.1.4](https://github.com/dhis2/analytics/compare/v26.1.3...v26.1.4) (2023-10-29)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([435e077](https://github.com/dhis2/analytics/commit/435e07717c586365dfa67ad9ffb8acd5167e9ea2))

## [26.1.3](https://github.com/dhis2/analytics/compare/v26.1.2...v26.1.3) (2023-10-22)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([0a250af](https://github.com/dhis2/analytics/commit/0a250af64b9df6bfd7334f6cf2ecc5d150003e2d))

## [26.1.2](https://github.com/dhis2/analytics/compare/v26.1.1...v26.1.2) (2023-10-18)


### Bug Fixes

* handle both Set and array for currentUser.authorities when checking interpretations access (DHIS2-15964) ([d3d45ab](https://github.com/dhis2/analytics/commit/d3d45abd352a6b9609d732c24a718fef83b076c7))
* interpretation panel display date and timestamps according to client time zone (DHIS2-15825) ([8e60f26](https://github.com/dhis2/analytics/commit/8e60f266bd55f8dee9745ad1930f6525e3ca96f3))
* interpretations modal height (DHIS2-15558) ([014d43e](https://github.com/dhis2/analytics/commit/014d43e241d59e841f72d203f8b8f657516aa147))
* show warning text below RichTextEditor when unable to show snapshot (DHIS2-15781) ([f27bc38](https://github.com/dhis2/analytics/commit/f27bc38e5cf47840971eb685f0ee705f174eadc0))

## [26.1.1](https://github.com/dhis2/analytics/compare/v26.1.0...v26.1.1) (2023-10-05)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([dd9c23f](https://github.com/dhis2/analytics/commit/dd9c23f34a0489cae89f5f5c10ab1dc17e2c13ef))

# [26.1.0](https://github.com/dhis2/analytics/compare/v26.0.21...v26.1.0) (2023-10-03)


### Features

* **pivot-table:** truncate title and show full in tooltip ([#1579](https://github.com/dhis2/analytics/issues/1579)) ([c37ba2d](https://github.com/dhis2/analytics/commit/c37ba2d1a187963b3b5aeee5b951bcf9c129dcd2))

## [26.0.21](https://github.com/dhis2/analytics/compare/v26.0.20...v26.0.21) (2023-09-28)


### Bug Fixes

* avoid crash in DV with some chart types DHIS2-15882 ([#1582](https://github.com/dhis2/analytics/issues/1582)) ([f6c89e1](https://github.com/dhis2/analytics/commit/f6c89e1481dbbc2ea2cfe80a3c9ed7f81a63c83c))

## [26.0.20](https://github.com/dhis2/analytics/compare/v26.0.19...v26.0.20) (2023-09-25)


### Bug Fixes

* export function for preparing payload for copy DHIS2-15722 ([#1573](https://github.com/dhis2/analytics/issues/1573)) ([a1f8d69](https://github.com/dhis2/analytics/commit/a1f8d694121d62d001f7b4567d84d49ecec377fd))

## [26.0.19](https://github.com/dhis2/analytics/compare/v26.0.18...v26.0.19) (2023-09-15)


### Bug Fixes

* use translated dimension labels in PT DHIS2-15750 ([#1572](https://github.com/dhis2/analytics/issues/1572)) ([492975e](https://github.com/dhis2/analytics/commit/492975e46d1570e7856ef217a9a28c3ede5c7fa5))

## [26.0.18](https://github.com/dhis2/analytics/compare/v26.0.17...v26.0.18) (2023-09-13)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([e4f95e9](https://github.com/dhis2/analytics/commit/e4f95e9147a337f9a675ffebff641ea5bd9a0430))

## [26.0.17](https://github.com/dhis2/analytics/compare/v26.0.16...v26.0.17) (2023-08-28)


### Bug Fixes

* use correct aggregation type if numberType undefined DHIS2-15698 ([#1564](https://github.com/dhis2/analytics/issues/1564)) ([c740e32](https://github.com/dhis2/analytics/commit/c740e320be568cce4430afaab688dd52ced83fa3))

## [26.0.16](https://github.com/dhis2/analytics/compare/v26.0.15...v26.0.16) (2023-08-18)


### Bug Fixes

* avoid undefined in totals DHIS2-14511 ([#1552](https://github.com/dhis2/analytics/issues/1552)) ([d93bc3e](https://github.com/dhis2/analytics/commit/d93bc3e35c560aac7e64b3db8196032201686d3a))

## [26.0.15](https://github.com/dhis2/analytics/compare/v26.0.14...v26.0.15) (2023-07-27)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([1ab2bca](https://github.com/dhis2/analytics/commit/1ab2bcad7a0bf77f92d7ca838e759921b63dd3cc))

## [26.0.14](https://github.com/dhis2/analytics/compare/v26.0.13...v26.0.14) (2023-07-13)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([46de5ca](https://github.com/dhis2/analytics/commit/46de5ca48bafe36c858fbd1eda6032c8dfb2a5bd))

## [26.0.13](https://github.com/dhis2/analytics/compare/v26.0.12...v26.0.13) (2023-07-08)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([8e50465](https://github.com/dhis2/analytics/commit/8e5046501726bd6077f6b1c509471c9f99396bb1))

## [26.0.12](https://github.com/dhis2/analytics/compare/v26.0.11...v26.0.12) (2023-07-07)


### Bug Fixes

* use correct access checks for showing interpretation reply, edit and delete buttons ([#1531](https://github.com/dhis2/analytics/issues/1531)) ([bf70361](https://github.com/dhis2/analytics/commit/bf703619cb773354e5665543fda36513f7edc6ce))

## [26.0.11](https://github.com/dhis2/analytics/compare/v26.0.10...v26.0.11) (2023-07-06)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([7a15f93](https://github.com/dhis2/analytics/commit/7a15f939180edd69b849bd0ab661024d924bc038))

## [26.0.10](https://github.com/dhis2/analytics/compare/v26.0.9...v26.0.10) (2023-07-04)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([96947a6](https://github.com/dhis2/analytics/commit/96947a62ed74433111d2eb4ddf2f3eafa734be6a))

## [26.0.9](https://github.com/dhis2/analytics/compare/v26.0.8...v26.0.9) (2023-07-03)


### Bug Fixes

* use visual feedback on action buttons ([#1532](https://github.com/dhis2/analytics/issues/1532)) ([d6287c8](https://github.com/dhis2/analytics/commit/d6287c8cdb1162336f52259dab727724e8baed4b))
* **translations:** sync translations from transifex (master) ([5dd498c](https://github.com/dhis2/analytics/commit/5dd498c846d6d4bedc0cf81b43cc3949339103bd))

## [26.0.8](https://github.com/dhis2/analytics/compare/v26.0.7...v26.0.8) (2023-06-29)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([f3b1c8f](https://github.com/dhis2/analytics/commit/f3b1c8f6d293e104ec9848ac5128857af4dccc70))

## [26.0.7](https://github.com/dhis2/analytics/compare/v26.0.6...v26.0.7) (2023-06-28)


### Bug Fixes

* decrease padding left/right to 12px for dense hover menu list item ([#1523](https://github.com/dhis2/analytics/issues/1523)) ([c9b7beb](https://github.com/dhis2/analytics/commit/c9b7bebb4e380ae974c2c35c6736290b5ff7ae44))

## [26.0.6](https://github.com/dhis2/analytics/compare/v26.0.5...v26.0.6) (2023-06-27)


### Bug Fixes

* various issues related to the new toolbar ([#1522](https://github.com/dhis2/analytics/issues/1522)) ([d4a96e9](https://github.com/dhis2/analytics/commit/d4a96e943e688718f391e2bae9c6240bbe198eaf))

## [26.0.5](https://github.com/dhis2/analytics/compare/v26.0.4...v26.0.5) (2023-06-27)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([17853e0](https://github.com/dhis2/analytics/commit/17853e02b6357e4d409ce2c124bc9640fa9bcf7b))

## [26.0.4](https://github.com/dhis2/analytics/compare/v26.0.3...v26.0.4) (2023-06-24)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([7d12e06](https://github.com/dhis2/analytics/commit/7d12e06767ba234bb3a6203ca08e2ef4cef6ebff))

## [26.0.3](https://github.com/dhis2/analytics/compare/v26.0.2...v26.0.3) (2023-06-23)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([d8f3864](https://github.com/dhis2/analytics/commit/d8f3864261cadef8f0a9609257eece49a8e9874b))

## [26.0.2](https://github.com/dhis2/analytics/compare/v26.0.1...v26.0.2) (2023-06-22)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([28f2996](https://github.com/dhis2/analytics/commit/28f299634a93fb422329720d6caf78e3a52955da))

## [26.0.1](https://github.com/dhis2/analytics/compare/v26.0.0...v26.0.1) (2023-06-21)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([3bc8f34](https://github.com/dhis2/analytics/commit/3bc8f34af26684653efc90dd2349a5c2358776a6))

# [26.0.0](https://github.com/dhis2/analytics/compare/v25.2.3...v26.0.0) (2023-06-20)


### Features

* toolbar UI update with hoverable menu ([#1478](https://github.com/dhis2/analytics/issues/1478)) ([#1509](https://github.com/dhis2/analytics/issues/1509)) ([0a51153](https://github.com/dhis2/analytics/commit/0a5115327c0c0dbe9da22a092f2fc6002f798290))


### BREAKING CHANGES

* The `FileMenu` is now using the new `HoverMenuBar` components which makes this version of the `FileMenu` incompatible with the previous version. Apps will be need to update their toolbar and file menu before using this version of analytics.

## [25.2.3](https://github.com/dhis2/analytics/compare/v25.2.2...v25.2.3) (2023-06-20)


### Bug Fixes

* avoid DV plugin crash if no ou levels are returned ([#1442](https://github.com/dhis2/analytics/issues/1442)) ([5296bd7](https://github.com/dhis2/analytics/commit/5296bd79104dbd914daa8242deda69ce150b355e))

## [25.2.2](https://github.com/dhis2/analytics/compare/v25.2.1...v25.2.2) (2023-06-20)


### Reverts

* Revert "feat: toolbar UI update with hoverable menu (#1478)" ([c55346c](https://github.com/dhis2/analytics/commit/c55346c3e91dee98337d129056545afc1e4e712f)), closes [#1478](https://github.com/dhis2/analytics/issues/1478)

## [25.2.1](https://github.com/dhis2/analytics/compare/v25.2.0...v25.2.1) (2023-06-20)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([dca78c0](https://github.com/dhis2/analytics/commit/dca78c07410845f13b7b8a51d7d0dacbc462d428))

# [25.2.0](https://github.com/dhis2/analytics/compare/v25.1.22...v25.2.0) (2023-06-19)


### Features

* toolbar UI update with hoverable menu ([#1478](https://github.com/dhis2/analytics/issues/1478)) ([5526163](https://github.com/dhis2/analytics/commit/552616368677aed228ef3f53eef30d02ec183d72))

## [25.1.22](https://github.com/dhis2/analytics/compare/v25.1.21...v25.1.22) (2023-06-19)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([df3fa78](https://github.com/dhis2/analytics/commit/df3fa786b9ac60ba58a018f9c33baa689761a1f7))

## [25.1.21](https://github.com/dhis2/analytics/compare/v25.1.20...v25.1.21) (2023-06-18)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([90ed63c](https://github.com/dhis2/analytics/commit/90ed63cb551e4b6f7d5ff8f46e62e2117458f70f))

## [25.1.20](https://github.com/dhis2/analytics/compare/v25.1.19...v25.1.20) (2023-06-17)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([7b62a96](https://github.com/dhis2/analytics/commit/7b62a962501d791be3bc2c4d9a71d35f43ab8eb5))

## [25.1.19](https://github.com/dhis2/analytics/compare/v25.1.18...v25.1.19) (2023-06-16)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([a0626ac](https://github.com/dhis2/analytics/commit/a0626acbe00ad9e9ed551cd31209267a6814dcce))

## [25.1.18](https://github.com/dhis2/analytics/compare/v25.1.17...v25.1.18) (2023-06-15)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([8e15164](https://github.com/dhis2/analytics/commit/8e1516498f76e95b3c10a4c79df979361fb4e7d1))

## [25.1.17](https://github.com/dhis2/analytics/compare/v25.1.16...v25.1.17) (2023-06-14)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([1b667dc](https://github.com/dhis2/analytics/commit/1b667dc344457c100da0dec17c0f064fc8d242c9))

## [25.1.16](https://github.com/dhis2/analytics/compare/v25.1.15...v25.1.16) (2023-06-13)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([f0d63a7](https://github.com/dhis2/analytics/commit/f0d63a7e8fc086d23f5c8775a9ffefacb2240657))

## [25.1.15](https://github.com/dhis2/analytics/compare/v25.1.14...v25.1.15) (2023-06-12)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([f98c7fc](https://github.com/dhis2/analytics/commit/f98c7fc8ce624f1ee6d1f32b93f7327b4f8358aa))

## [25.1.14](https://github.com/dhis2/analytics/compare/v25.1.13...v25.1.14) (2023-06-11)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([6706b1e](https://github.com/dhis2/analytics/commit/6706b1e27f243db13e05168ec467828f8f238784))

## [25.1.13](https://github.com/dhis2/analytics/compare/v25.1.12...v25.1.13) (2023-06-10)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([b8de3e3](https://github.com/dhis2/analytics/commit/b8de3e3e90d53214a7ffd662255918bb7e5efc4e))

## [25.1.12](https://github.com/dhis2/analytics/compare/v25.1.11...v25.1.12) (2023-06-09)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([53fd300](https://github.com/dhis2/analytics/commit/53fd3007f71cae4bd8dc99d84af44d5c954ebc99))

## [25.1.11](https://github.com/dhis2/analytics/compare/v25.1.10...v25.1.11) (2023-06-05)


### Bug Fixes

* add data-test to SV icon ([#1479](https://github.com/dhis2/analytics/issues/1479)) ([df1c7ef](https://github.com/dhis2/analytics/commit/df1c7efb3136be99b5026b252a499ba0bb57ecd9))

## [25.1.10](https://github.com/dhis2/analytics/compare/v25.1.9...v25.1.10) (2023-05-30)


### Bug Fixes

* single value size and position issues (DHIS2-15344) ([#1470](https://github.com/dhis2/analytics/issues/1470)) ([d94fe02](https://github.com/dhis2/analytics/commit/d94fe02c7cc85a6b4aca41c85ba60ed37871b645))

## [25.1.9](https://github.com/dhis2/analytics/compare/v25.1.8...v25.1.9) (2023-05-30)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([9466322](https://github.com/dhis2/analytics/commit/9466322c7cac471ee1d5bd1e451f911968e30a3d))

## [25.1.8](https://github.com/dhis2/analytics/compare/v25.1.7...v25.1.8) (2023-05-28)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([184740d](https://github.com/dhis2/analytics/commit/184740d3bdc019e8ab9eb8b05f4f473fcf960889))

## [25.1.7](https://github.com/dhis2/analytics/compare/v25.1.6...v25.1.7) (2023-05-27)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([83d2c2b](https://github.com/dhis2/analytics/commit/83d2c2bda1160b7c474d9d29596cfccdbeb72c81))

## [25.1.6](https://github.com/dhis2/analytics/compare/v25.1.5...v25.1.6) (2023-05-26)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([c901006](https://github.com/dhis2/analytics/commit/c9010067004c5c3061cfa76806ffd991394bda98))

## [25.1.5](https://github.com/dhis2/analytics/compare/v25.1.4...v25.1.5) (2023-05-25)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([9c3165e](https://github.com/dhis2/analytics/commit/9c3165ee58559c6c3601b0e12ee7d4796fa9b12f))

## [25.1.4](https://github.com/dhis2/analytics/compare/v25.1.3...v25.1.4) (2023-05-24)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([0faecef](https://github.com/dhis2/analytics/commit/0faecefb62fc285110d76bf60a9382af156b1c85))

## [25.1.3](https://github.com/dhis2/analytics/compare/v25.1.2...v25.1.3) (2023-05-23)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([869543f](https://github.com/dhis2/analytics/commit/869543f14a03d6bcfad8e009ab9ac4bc87d16de1))

## [25.1.2](https://github.com/dhis2/analytics/compare/v25.1.1...v25.1.2) (2023-05-03)


### Bug Fixes

* small cosmetic fixes to SV SVG ([#1457](https://github.com/dhis2/analytics/issues/1457)) ([2785a9e](https://github.com/dhis2/analytics/commit/2785a9e3e7c656d830df78c84c4ef29de74b0614))

## [25.1.1](https://github.com/dhis2/analytics/compare/v25.1.0...v25.1.1) (2023-05-02)


### Bug Fixes

* address various SV SVG issues after KFMT ([#1456](https://github.com/dhis2/analytics/issues/1456)) ([f0ee1f1](https://github.com/dhis2/analytics/commit/f0ee1f16450e1b6de7c879c8ecdeec7c1d7c89fb))

# [25.1.0](https://github.com/dhis2/analytics/compare/v25.0.0...v25.1.0) (2023-04-27)


### Features

* icon in SV visualization DHIS2-10496 ([#1440](https://github.com/dhis2/analytics/issues/1440)) ([e6563ca](https://github.com/dhis2/analytics/commit/e6563cacc5e901a04d5432330b09b685936ddd70))

# [25.0.0](https://github.com/dhis2/analytics/compare/v24.10.1...v25.0.0) (2023-04-24)


### Features

* custom calculations (DHIS2-13871) ([#1370](https://github.com/dhis2/analytics/issues/1370)) ([d174e3e](https://github.com/dhis2/analytics/commit/d174e3e8a1dd1ea756cf42eaf7748b2135151e57))


### BREAKING CHANGES

* requires metadata to be provided for the new EDI dimension type

## [24.10.1](https://github.com/dhis2/analytics/compare/v24.10.0...v24.10.1) (2023-04-24)


### Bug Fixes

* sv size when downloading is a small square (DHIS2-15178) ([245d799](https://github.com/dhis2/analytics/commit/245d799d9513e0407e4a6b6ba24c3da15754618d))

# [24.10.0](https://github.com/dhis2/analytics/compare/v24.9.3...v24.10.0) (2023-04-19)


### Features

* single value background color change based upon legend (DHIS2-13702) part 2 ([#1453](https://github.com/dhis2/analytics/issues/1453)) ([d32c7b8](https://github.com/dhis2/analytics/commit/d32c7b8b8cce03e634caeb036e3412b8b7bcbf19))

## [24.9.3](https://github.com/dhis2/analytics/compare/v24.9.2...v24.9.3) (2023-03-15)


### Bug Fixes

* ensure the base passed to URL is absolute ([#1452](https://github.com/dhis2/analytics/issues/1452)) ([4d45abb](https://github.com/dhis2/analytics/commit/4d45abb72b9b6c3e2d82e54a3a05abe0fd8b87b7))

## [24.9.2](https://github.com/dhis2/analytics/compare/v24.9.1...v24.9.2) (2023-03-14)


### Bug Fixes

* deduplicate yarn.lock ([#1450](https://github.com/dhis2/analytics/issues/1450)) ([85781ef](https://github.com/dhis2/analytics/commit/85781efeb3f347eabb70ff0db327f888dfcb3da3))
* prevent wrong URL with duplicated path parts DHIS2-14789 ([#1449](https://github.com/dhis2/analytics/issues/1449)) ([7c5c2a6](https://github.com/dhis2/analytics/commit/7c5c2a6870f14f9a18c155ee7f7817a3055b6205))
* use connection status to handle local offline conditions ([#1443](https://github.com/dhis2/analytics/issues/1443)) ([df4bb97](https://github.com/dhis2/analytics/commit/df4bb97f52d9bc03555621beadfe929721500e31))

## [24.9.1](https://github.com/dhis2/analytics/compare/v24.9.0...v24.9.1) (2023-03-10)


### Bug Fixes

* spacing in Rename and SaveAs dialogs ([#1447](https://github.com/dhis2/analytics/issues/1447)) ([35e1872](https://github.com/dhis2/analytics/commit/35e18724ff88a09d13deedb54e897ad2506c4f08))

# [24.9.0](https://github.com/dhis2/analytics/compare/v24.8.0...v24.9.0) (2023-02-24)


### Features

* merge multi-calendar support from alpha to master ([#1434](https://github.com/dhis2/analytics/issues/1434)) ([3cdac8f](https://github.com/dhis2/analytics/commit/3cdac8fdefc7a15a3fef0940183ca92f03b0f57c))

# [24.9.0-alpha.1](https://github.com/dhis2/analytics/compare/v24.8.0...v24.9.0-alpha.1) (2023-02-23)


### Bug Fixes

* bump multi-calendar-dates to avoid jest config change ([3e5892a](https://github.com/dhis2/analytics/commit/3e5892aa88a087dde3405a518625f4c6e637d17e))
* ensure date falls back to year if no eraYear present ([2a197d5](https://github.com/dhis2/analytics/commit/2a197d57be8ac2af6dbe331dd8f11ab9069afa5d))


### Features

* localise fixed periods according to user settings ([c640c90](https://github.com/dhis2/analytics/commit/c640c90ce2d1944a14706507284af43c7480fa2a))
* use multi-calendar-dates library to generate fixed periods ([acc3801](https://github.com/dhis2/analytics/commit/acc380156092f888cfa55f70b4bade1c6516d034))

# [24.5.0-alpha.3](https://github.com/dhis2/analytics/compare/v24.5.0-alpha.2...v24.5.0-alpha.3) (2023-02-23)


### Features

* localise fixed periods according to user settings ([c640c90](https://github.com/dhis2/analytics/commit/c640c90ce2d1944a14706507284af43c7480fa2a))

# [24.5.0-alpha.2](https://github.com/dhis2/analytics/compare/v24.5.0-alpha.1...v24.5.0-alpha.2) (2023-02-14)


### Bug Fixes

* bump multi-calendar-dates to avoid jest config change ([3e5892a](https://github.com/dhis2/analytics/commit/3e5892aa88a087dde3405a518625f4c6e637d17e))

# [24.5.0-alpha.1](https://github.com/dhis2/analytics/compare/v24.4.2...v24.5.0-alpha.1) (2023-02-07)


### Bug Fixes

* ensure date falls back to year if no eraYear present ([2a197d5](https://github.com/dhis2/analytics/commit/2a197d57be8ac2af6dbe331dd8f11ab9069afa5d))

# [24.8.0](https://github.com/dhis2/analytics/compare/v24.7.0...v24.8.0) (2023-02-16)


* add prop for controlling user org unit selector DHIS2-14744 ([#1430](https://github.com/dhis2/analytics/issues/1430)) ([02d3057](https://github.com/dhis2/analytics/commit/02d3057c7c090e293ba7c3057720f491e71457ec))

# [24.7.0](https://github.com/dhis2/analytics/compare/v24.6.0...v24.7.0) (2023-02-15)


### Features

* new props for customising OrgUnitDimension DHIS2-14744 ([#1427](https://github.com/dhis2/analytics/issues/1427)) ([ae2f886](https://github.com/dhis2/analytics/commit/ae2f886167a487271bf42c2f4c694e45ea4b25b3))

# [24.6.0](https://github.com/dhis2/analytics/compare/v24.5.0...v24.6.0) (2023-02-13)


### Features

* single value background color change based upon legend (DHIS2-13702) ([#1402](https://github.com/dhis2/analytics/issues/1402)) ([ad437c6](https://github.com/dhis2/analytics/commit/ad437c6a1fcbcb71cee7b6945c6bc83ed2bc3bb3))

# [24.5.0](https://github.com/dhis2/analytics/compare/v24.4.2...v24.5.0) (2023-02-06)


### Features

* [reverted] use multi-calendar-dates library to generate fixed periods ([acc3801](https://github.com/dhis2/analytics/commit/acc380156092f888cfa55f70b4bade1c6516d034)). This work was added to "next" release channel, but was reverted afterwards because of the restrictions "next" channel puts on what can be released from master afterwards. It will be added to "alpha" channel instead until it's ready for the main channel.

## [24.4.2](https://github.com/dhis2/analytics/compare/v24.4.1...v24.4.2) (2023-01-25)


### Bug Fixes

* use page number from response ([#1413](https://github.com/dhis2/analytics/issues/1413)) ([b5523bf](https://github.com/dhis2/analytics/commit/b5523bf9701198645a7029ea48e568ab7d4859c5))

## [24.4.1](https://github.com/dhis2/analytics/compare/v24.4.0...v24.4.1) (2023-01-13)


### Bug Fixes

* make icon prop not required ([#1410](https://github.com/dhis2/analytics/issues/1410)) ([169976c](https://github.com/dhis2/analytics/commit/169976cdde28880785ff836f2e0acba263e7bb53))

# [24.4.0](https://github.com/dhis2/analytics/compare/v24.3.14...v24.4.0) (2023-01-03)


### Features

* enable legends for stacked column/bar ([#1388](https://github.com/dhis2/analytics/issues/1388)) ([667db6a](https://github.com/dhis2/analytics/commit/667db6a04072911f8c3923dbfc33b7baecb955e2))

## [24.3.14](https://github.com/dhis2/analytics/compare/v24.3.13...v24.3.14) (2023-01-02)


### Bug Fixes

* remove required prop from save as dialog ([#1406](https://github.com/dhis2/analytics/issues/1406)) ([f7972b5](https://github.com/dhis2/analytics/commit/f7972b5b3f56fd02a5baa3f32070b4938b81d0cc))

## [24.3.13](https://github.com/dhis2/analytics/compare/v24.3.12...v24.3.13) (2022-12-29)


### Bug Fixes

* prevent escaping old name on save as ([#1405](https://github.com/dhis2/analytics/issues/1405)) ([639dc45](https://github.com/dhis2/analytics/commit/639dc45001d0d8b9a0784ffefc96bdbc45271ae3))

## [24.3.12](https://github.com/dhis2/analytics/compare/v24.3.11...v24.3.12) (2022-12-22)


### Bug Fixes

* typo in dataTest ([#1404](https://github.com/dhis2/analytics/issues/1404)) ([55a94ca](https://github.com/dhis2/analytics/commit/55a94cabbb11e5ed91f59c55ebee3053f83e7fa7))

## [24.3.11](https://github.com/dhis2/analytics/compare/v24.3.10...v24.3.11) (2022-12-21)


### Bug Fixes

* do not pass translation object when value is empty ([#1401](https://github.com/dhis2/analytics/issues/1401)) ([03c6a2e](https://github.com/dhis2/analytics/commit/03c6a2ee98b437fed2a44233e4a750d17bd3c5af))

## [24.3.10](https://github.com/dhis2/analytics/compare/v24.3.9...v24.3.10) (2022-12-02)


### Bug Fixes

* items in sidebar not clickable full width (DHIS2-6626) ([#1390](https://github.com/dhis2/analytics/issues/1390)) ([4b7cff4](https://github.com/dhis2/analytics/commit/4b7cff4a182ae3f44fada600337ba477a2656ed5))

## [24.3.9](https://github.com/dhis2/analytics/compare/v24.3.8...v24.3.9) (2022-12-01)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([a6d4648](https://github.com/dhis2/analytics/commit/a6d4648267a7ca69a7b4702c0fa07cf9f7ff8c2a))

## [24.3.8](https://github.com/dhis2/analytics/compare/v24.3.7...v24.3.8) (2022-11-29)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([ade41a1](https://github.com/dhis2/analytics/commit/ade41a150e728f9ac80b74d90123a5dfed29b088))

## [24.3.7](https://github.com/dhis2/analytics/compare/v24.3.6...v24.3.7) (2022-11-24)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([4838a17](https://github.com/dhis2/analytics/commit/4838a1714a33a7fd06d12681b578701d6a735fd3))

## [24.3.6](https://github.com/dhis2/analytics/compare/v24.3.5...v24.3.6) (2022-11-22)


### Bug Fixes

* **OpenFileDialog:** use case insensitive sorting on displayName (DHIS2-13554) ([#1384](https://github.com/dhis2/analytics/issues/1384)) ([e8348f7](https://github.com/dhis2/analytics/commit/e8348f7fe4b9a9d6349eddf9c86b11b5939564a2))

## [24.3.5](https://github.com/dhis2/analytics/compare/v24.3.4...v24.3.5) (2022-11-17)


### Bug Fixes

* avoid canceled request error ([#1379](https://github.com/dhis2/analytics/issues/1379)) ([6cbe4f4](https://github.com/dhis2/analytics/commit/6cbe4f4a1bae190a18c27a16d00b0a7e84ab95e9))

## [24.3.4](https://github.com/dhis2/analytics/compare/v24.3.3...v24.3.4) (2022-11-16)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([f09cc94](https://github.com/dhis2/analytics/commit/f09cc94f6e04ce04ac0192de402da42960c13af5))

## [24.3.3](https://github.com/dhis2/analytics/compare/v24.3.2...v24.3.3) (2022-11-11)


### Bug Fixes

* require onSaveAs function to enable save as in file menu (DHIS2-14087) ([#1372](https://github.com/dhis2/analytics/issues/1372)) ([11c9dca](https://github.com/dhis2/analytics/commit/11c9dca19d8e605cec7f9fa40268e2d324506a93))

## [24.3.2](https://github.com/dhis2/analytics/compare/v24.3.1...v24.3.2) (2022-11-01)


### Bug Fixes

* pass required prop to plugin used in interpretation modal ([#1361](https://github.com/dhis2/analytics/issues/1361)) ([82d6c38](https://github.com/dhis2/analytics/commit/82d6c3877bbb3497ea22e3b01d2f1ac37ed67742))

## [24.3.1](https://github.com/dhis2/analytics/compare/v24.3.0...v24.3.1) (2022-10-28)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([d2ac67c](https://github.com/dhis2/analytics/commit/d2ac67c332fcd21e66425a77ae8bd7bd859f2f1a))

# [24.3.0](https://github.com/dhis2/analytics/compare/v24.2.7...v24.3.0) (2022-10-17)


### Features

* export VALUE_TYPE_AGE ([#1360](https://github.com/dhis2/analytics/issues/1360)) ([200cc0b](https://github.com/dhis2/analytics/commit/200cc0b9736cdebfec95e1701fd5f23d7fe312a6))

## [24.2.7](https://github.com/dhis2/analytics/compare/v24.2.6...v24.2.7) (2022-10-14)


### Bug Fixes

* parse markdown in description DHIS2-13911 ([#1358](https://github.com/dhis2/analytics/issues/1358)) ([1606319](https://github.com/dhis2/analytics/commit/16063192c747fbf67e6b5f9fadcd3b1d19f00ef0))

## [24.2.6](https://github.com/dhis2/analytics/compare/v24.2.5...v24.2.6) (2022-10-11)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([244b7c0](https://github.com/dhis2/analytics/commit/244b7c0ff907f58f8145f5d9c24297d59d334841))

## [24.2.5](https://github.com/dhis2/analytics/compare/v24.2.4...v24.2.5) (2022-10-10)


### Bug Fixes

* use styled-jsx instead of css module ([#1352](https://github.com/dhis2/analytics/issues/1352)) ([df8ad6c](https://github.com/dhis2/analytics/commit/df8ad6c78129f9dc4249472912cf5a235c26346c))

## [24.2.4](https://github.com/dhis2/analytics/compare/v24.2.3...v24.2.4) (2022-10-07)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([f01855f](https://github.com/dhis2/analytics/commit/f01855fec8d91bbb59af90bbd0ac49b604e2d449))

## [24.2.3](https://github.com/dhis2/analytics/compare/v24.2.2...v24.2.3) (2022-10-02)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([d25d409](https://github.com/dhis2/analytics/commit/d25d4095023aa142f0099a02e0aeb09f8abb1c6c))

## [24.2.2](https://github.com/dhis2/analytics/compare/v24.2.1...v24.2.2) (2022-10-01)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([c120dab](https://github.com/dhis2/analytics/commit/c120dabc143605be09f8225b9a43708b670c3bd6))

## [24.2.1](https://github.com/dhis2/analytics/compare/v24.2.0...v24.2.1) (2022-09-30)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([aa49d9f](https://github.com/dhis2/analytics/commit/aa49d9fff115b2676f09cc61396a12d5265952a0))

# [24.2.0](https://github.com/dhis2/analytics/compare/v24.1.1...v24.2.0) (2022-09-29)


### Features

* export TranslationDialog component ([#1342](https://github.com/dhis2/analytics/issues/1342)) ([4cf833f](https://github.com/dhis2/analytics/commit/4cf833f49284ad9ddfcd966ee79760aacb5a3d3e))

## [24.1.1](https://github.com/dhis2/analytics/compare/v24.1.0...v24.1.1) (2022-09-15)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([0425bed](https://github.com/dhis2/analytics/commit/0425bedd5bc9022341eb36e5fd347f10c7f5fe7f))

# [24.1.0](https://github.com/dhis2/analytics/compare/v24.0.9...v24.1.0) (2022-09-12)


### Features

* add renderId prop in AboutAO and Interpretation units ([#1337](https://github.com/dhis2/analytics/issues/1337)) ([91618c3](https://github.com/dhis2/analytics/commit/91618c35d56d33a080aea44169e48d71176ee739))

## [24.0.9](https://github.com/dhis2/analytics/compare/v24.0.8...v24.0.9) (2022-09-08)


### Bug Fixes

* enable onShare callback and allow refresh AboutAOUnit (DHIS2-13667) ([#1332](https://github.com/dhis2/analytics/issues/1332)) ([80c2819](https://github.com/dhis2/analytics/commit/80c2819c62773947d7a3a2c3daa643f563e75880))

## [24.0.8](https://github.com/dhis2/analytics/compare/v24.0.7...v24.0.8) (2022-09-06)


### Bug Fixes

* prevent empty values from displaying a legend color ([#1335](https://github.com/dhis2/analytics/issues/1335)) ([5b6567e](https://github.com/dhis2/analytics/commit/5b6567e75ea1d5252f314108998ff24f181f182b))

## [24.0.7](https://github.com/dhis2/analytics/compare/v24.0.6...v24.0.7) (2022-08-27)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([3246bf2](https://github.com/dhis2/analytics/commit/3246bf2b5eba3ea94b43fcd0dc6d6de4e7b60e46))

## [24.0.6](https://github.com/dhis2/analytics/compare/v24.0.5...v24.0.6) (2022-08-26)


### Bug Fixes

* change default value for Save as (DHIS2-13328) ([#1325](https://github.com/dhis2/analytics/issues/1325)) ([1957c51](https://github.com/dhis2/analytics/commit/1957c519a47998f3ae637836861a88dac0ec5110))

## [24.0.5](https://github.com/dhis2/analytics/compare/v24.0.4...v24.0.5) (2022-08-26)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([fd8b5e3](https://github.com/dhis2/analytics/commit/fd8b5e3fd9f055abca80d4ccd92993ef87294d8b))

## [24.0.4](https://github.com/dhis2/analytics/compare/v24.0.3...v24.0.4) (2022-08-25)


### Bug Fixes

* bump ui to latest ([#1327](https://github.com/dhis2/analytics/issues/1327)) ([ae41b8e](https://github.com/dhis2/analytics/commit/ae41b8e38426e5cd6399bb2c2eab72cfd22dbab5))

## [24.0.3](https://github.com/dhis2/analytics/compare/v24.0.2...v24.0.3) (2022-08-24)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([ed55dcc](https://github.com/dhis2/analytics/commit/ed55dccf8332d3e9400b766719233a8345a19548))

## [24.0.2](https://github.com/dhis2/analytics/compare/v24.0.1...v24.0.2) (2022-08-23)


### Bug Fixes

* various fixes in InterpretationModal for maps LIBS-341 ([#1324](https://github.com/dhis2/analytics/issues/1324)) ([be1f462](https://github.com/dhis2/analytics/commit/be1f46297f055978de6cf3d7acae21c8f1fe1491))

## [24.0.1](https://github.com/dhis2/analytics/compare/v24.0.0...v24.0.1) (2022-08-23)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([f7ec5e7](https://github.com/dhis2/analytics/commit/f7ec5e76f6448fdb241afbd876e8b6369c2bdf8f))

# [24.0.0](https://github.com/dhis2/analytics/compare/v23.13.13...v24.0.0) (2022-08-22)


### Bug Fixes

* add support for Maps app (LIBS-339) ([#1322](https://github.com/dhis2/analytics/issues/1322)) ([b92717d](https://github.com/dhis2/analytics/commit/b92717d941d7bdb15394cecd663fa7fa9b1a57f2))


### BREAKING CHANGES

* the type prop changed from the plural version to the singular, this requires updating the apps that use the AboutAOUnit component.

## [23.13.13](https://github.com/dhis2/analytics/compare/v23.13.12...v23.13.13) (2022-08-22)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([ec34ef7](https://github.com/dhis2/analytics/commit/ec34ef755b02dead5661fa1997db4271812c8134))

## [23.13.12](https://github.com/dhis2/analytics/compare/v23.13.11...v23.13.12) (2022-08-20)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([2e23732](https://github.com/dhis2/analytics/commit/2e237327df8ab7d3aa2b1414329260fb55e07500))

## [23.13.11](https://github.com/dhis2/analytics/compare/v23.13.10...v23.13.11) (2022-08-19)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([fc4707b](https://github.com/dhis2/analytics/commit/fc4707b044dd9e8402a868e8b41cffe0c5a0c408))

## [23.13.10](https://github.com/dhis2/analytics/compare/v23.13.9...v23.13.10) (2022-08-18)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([6edaef1](https://github.com/dhis2/analytics/commit/6edaef1f71f851e09c4f143e4fef3c7ca0a03b91))

## [23.13.9](https://github.com/dhis2/analytics/compare/v23.13.8...v23.13.9) (2022-08-17)


### Bug Fixes

* prepare interpretation components for Cypress testing ([#1305](https://github.com/dhis2/analytics/issues/1305)) ([538c7bc](https://github.com/dhis2/analytics/commit/538c7bc686725122634f1b5152661d43cd54cf3b))

## [23.13.8](https://github.com/dhis2/analytics/compare/v23.13.7...v23.13.8) (2022-08-17)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([aef4238](https://github.com/dhis2/analytics/commit/aef4238813779447374e67354d716b51fb01102b))

## [23.13.7](https://github.com/dhis2/analytics/compare/v23.13.6...v23.13.7) (2022-08-12)


### Bug Fixes

* always display legend set name in legend key (DHIS2-75) ([#1306](https://github.com/dhis2/analytics/issues/1306)) ([57502ee](https://github.com/dhis2/analytics/commit/57502eebce5ccb52aca62c080708587c008da822))

## [23.13.6](https://github.com/dhis2/analytics/compare/v23.13.5...v23.13.6) (2022-08-12)


### Bug Fixes

* **AboutUnit:** read sharing info from sharing object in AO ([#1299](https://github.com/dhis2/analytics/issues/1299)) ([d73a34f](https://github.com/dhis2/analytics/commit/d73a34f8f4b5498c9106cab7fb6f2a373be073b6))

## [23.13.5](https://github.com/dhis2/analytics/compare/v23.13.4...v23.13.5) (2022-08-08)


### Bug Fixes

* avoid encoding when interpolating certain variables in i18n.t ([#1304](https://github.com/dhis2/analytics/issues/1304)) ([db83318](https://github.com/dhis2/analytics/commit/db8331800a5132dfe266b2f9a42c5c68bb7e9b6e))

## [23.13.4](https://github.com/dhis2/analytics/compare/v23.13.3...v23.13.4) (2022-08-05)


### Bug Fixes

* request first page when sorting/filtering ([#1301](https://github.com/dhis2/analytics/issues/1301)) ([125e2af](https://github.com/dhis2/analytics/commit/125e2af84c19c81a9f8665d3e0cf2a88aaffdbda))

## [23.13.3](https://github.com/dhis2/analytics/compare/v23.13.2...v23.13.3) (2022-08-02)


### Bug Fixes

* avoid ES2022 functions ([#1300](https://github.com/dhis2/analytics/issues/1300)) ([93ab848](https://github.com/dhis2/analytics/commit/93ab848e89e4c22a2d9ca20625287af892ef8d89))

## [23.13.2](https://github.com/dhis2/analytics/compare/v23.13.1...v23.13.2) (2022-08-01)


### Bug Fixes

* highcharts legend when exporting (DHIS2-12719) ([#1279](https://github.com/dhis2/analytics/issues/1279)) ([5f62e20](https://github.com/dhis2/analytics/commit/5f62e2050a1ff7411308a32f87f3e427cdbb4bb4))

## [23.13.1](https://github.com/dhis2/analytics/compare/v23.13.0...v23.13.1) (2022-07-28)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([d3a1f4e](https://github.com/dhis2/analytics/commit/d3a1f4e861cf29e95f9615f3585e814d52aa837f))

# [23.13.0](https://github.com/dhis2/analytics/compare/v23.12.5...v23.13.0) (2022-07-25)


### Features

* search by tokens across identifiable properties (DHIS2-13475) ([c94c427](https://github.com/dhis2/analytics/commit/c94c4271492d390cd76cfb8c8d8104cbfab83e1d))
* search by tokens across identifiable properties [DHIS2-13475] ([87db2f9](https://github.com/dhis2/analytics/commit/87db2f91f7aa5b2665038324d5b779e2f8267812))

## [23.12.5](https://github.com/dhis2/analytics/compare/v23.12.4...v23.12.5) (2022-06-24)


### Bug Fixes

* force the modal content flex item to shrink past its content's width ([#1282](https://github.com/dhis2/analytics/issues/1282)) ([88d6934](https://github.com/dhis2/analytics/commit/88d69342677732206fdc17684ba3f5bd119d85dd))

## [23.12.4](https://github.com/dhis2/analytics/compare/v23.12.3...v23.12.4) (2022-06-20)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([80b79f5](https://github.com/dhis2/analytics/commit/80b79f5737cfffb61d5c9a4758d8aaa3ab2f93e1))

## [23.12.3](https://github.com/dhis2/analytics/compare/v23.12.2...v23.12.3) (2022-06-19)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([6b6092b](https://github.com/dhis2/analytics/commit/6b6092ba16357a64d3fb33471a650525b9c06d08))

## [23.12.2](https://github.com/dhis2/analytics/compare/v23.12.1...v23.12.2) (2022-06-17)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([5ff4451](https://github.com/dhis2/analytics/commit/5ff44512a873a342dad6cea3418c4f2758cbc3d8))

## [23.12.1](https://github.com/dhis2/analytics/compare/v23.12.0...v23.12.1) (2022-06-16)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([919196f](https://github.com/dhis2/analytics/commit/919196f882e6b178c1eb654280a721992f822b19))

# [23.12.0](https://github.com/dhis2/analytics/compare/v23.11.1...v23.12.0) (2022-06-15)


### Features

* implement new interpretations components ([#1250](https://github.com/dhis2/analytics/issues/1250)) ([76b223b](https://github.com/dhis2/analytics/commit/76b223b9a3514e0e110cd090bc3ede42056634e8))

## [23.11.1](https://github.com/dhis2/analytics/compare/v23.11.0...v23.11.1) (2022-06-09)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([f5e770a](https://github.com/dhis2/analytics/commit/f5e770a9757d775c886d9d8a8ab51ebc7c206e7d))

# [23.11.0](https://github.com/dhis2/analytics/compare/v23.10.4...v23.11.0) (2022-06-03)


### Features

* export getColorByValueFromLegendSet ([#1249](https://github.com/dhis2/analytics/issues/1249)) ([6ce534d](https://github.com/dhis2/analytics/commit/6ce534d1d63d8aeac6ea44e7742681c10f57d709))

## [23.10.4](https://github.com/dhis2/analytics/compare/v23.10.3...v23.10.4) (2022-05-31)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([d09d69d](https://github.com/dhis2/analytics/commit/d09d69dd22984f3bbb4a2de4390eb61e4f867f35))

## [23.10.3](https://github.com/dhis2/analytics/compare/v23.10.2...v23.10.3) (2022-05-27)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([21c1d9f](https://github.com/dhis2/analytics/commit/21c1d9f788e2110a228ac04dbe755519c6f10fb1))

## [23.10.2](https://github.com/dhis2/analytics/compare/v23.10.1...v23.10.2) (2022-05-26)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([b052fd0](https://github.com/dhis2/analytics/commit/b052fd09baa5ee71fa250a8044999bcb565c2730))

## [23.10.1](https://github.com/dhis2/analytics/compare/v23.10.0...v23.10.1) (2022-05-24)


### Bug Fixes

* export color set consts ([#1248](https://github.com/dhis2/analytics/issues/1248)) ([2f9b920](https://github.com/dhis2/analytics/commit/2f9b9205dcc8e36788fcf22e7356b5d1eb360f06))

# [23.10.0](https://github.com/dhis2/analytics/compare/v23.9.1...v23.10.0) (2022-05-24)


### Features

* add basic and extended color sets ([#1242](https://github.com/dhis2/analytics/issues/1242)) ([a856a11](https://github.com/dhis2/analytics/commit/a856a115aeaedc8da0a0fc137ca11e4b7cd8af4a))

## [23.9.1](https://github.com/dhis2/analytics/compare/v23.9.0...v23.9.1) (2022-05-24)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([5c25b7d](https://github.com/dhis2/analytics/commit/5c25b7d6f9431bdf578cb896864183a722ca17df))

# [23.9.0](https://github.com/dhis2/analytics/compare/v23.8.8...v23.9.0) (2022-05-20)


### Features

* export WEEKS_THIS_YEAR constant DHIS2-12580 ([#1238](https://github.com/dhis2/analytics/issues/1238)) ([2896cdb](https://github.com/dhis2/analytics/commit/2896cdb908252f3276dfa893e71c20fac1ad1ae4))

## [23.8.8](https://github.com/dhis2/analytics/compare/v23.8.7...v23.8.8) (2022-05-19)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([7aab336](https://github.com/dhis2/analytics/commit/7aab3369a4518f211fb140b4d32f1b5d422536dc))

## [23.8.7](https://github.com/dhis2/analytics/compare/v23.8.6...v23.8.7) (2022-05-17)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([cfd547f](https://github.com/dhis2/analytics/commit/cfd547f1f08683a88b189c2f894f359d7df4c4a3))

## [23.8.6](https://github.com/dhis2/analytics/compare/v23.8.5...v23.8.6) (2022-05-16)


### Bug Fixes

* bump ui and styled-jsx ([#1231](https://github.com/dhis2/analytics/issues/1231)) ([71095af](https://github.com/dhis2/analytics/commit/71095af53cc0d297489c66d365bee5fb7e00d6f8))
* org unit name with lower case u ([#1230](https://github.com/dhis2/analytics/issues/1230)) (TECH-1182) ([8d76db4](https://github.com/dhis2/analytics/commit/8d76db46756cf1e9223d3dcd2901a19fe9ffb50d))
* **translations:** sync translations from transifex (master) ([37eb848](https://github.com/dhis2/analytics/commit/37eb84883add04ae98381f98582410de4cd83816))

## [23.8.5](https://github.com/dhis2/analytics/compare/v23.8.4...v23.8.5) (2022-05-09)


### Bug Fixes

* fix cursor in AboutUnit component's header TECH-1172 ([#1218](https://github.com/dhis2/analytics/issues/1218)) ([e8bd409](https://github.com/dhis2/analytics/commit/e8bd40970b3ae64a9518ab6f6b6d6e932f02eb24))

## [23.8.4](https://github.com/dhis2/analytics/compare/v23.8.3...v23.8.4) (2022-05-09)


### Bug Fixes

* **FileMenu:** use larger lateral padding for File button TECH-1145 ([#1220](https://github.com/dhis2/analytics/issues/1220)) ([e853d62](https://github.com/dhis2/analytics/commit/e853d627244766153d8955a1e9711379afde6015))

## [23.8.3](https://github.com/dhis2/analytics/compare/v23.8.2...v23.8.3) (2022-05-09)


### Bug Fixes

* add digit group separator to all numeric types in table cells ([#1219](https://github.com/dhis2/analytics/issues/1219)) ([6b8ec2a](https://github.com/dhis2/analytics/commit/6b8ec2a1ae72fdca18c7df5615e206de1fdf9666))

## [23.8.2](https://github.com/dhis2/analytics/compare/v23.8.1...v23.8.2) (2022-05-05)


### Bug Fixes

* remove min-width on File button TECH-1145 ([#1215](https://github.com/dhis2/analytics/issues/1215)) ([3a8f427](https://github.com/dhis2/analytics/commit/3a8f42777cdad2f6ec3c7c48a3b9290989869467))

## [23.8.1](https://github.com/dhis2/analytics/compare/v23.8.0...v23.8.1) (2022-05-05)


### Bug Fixes

* dimension types ([#1217](https://github.com/dhis2/analytics/issues/1217)) ([96231fc](https://github.com/dhis2/analytics/commit/96231fcfe348117b39d2f084c35731b05038da98))

# [23.8.0](https://github.com/dhis2/analytics/compare/v23.7.10...v23.8.0) (2022-05-04)


### Features

* export constants for all value types ([#1216](https://github.com/dhis2/analytics/issues/1216)) ([d637002](https://github.com/dhis2/analytics/commit/d6370026ba653096f0781478c255b931925823c8))

## [23.7.10](https://github.com/dhis2/analytics/compare/v23.7.9...v23.7.10) (2022-04-28)


### Bug Fixes

* set repetition in filter ([#1212](https://github.com/dhis2/analytics/issues/1212)) ([8510cba](https://github.com/dhis2/analytics/commit/8510cbaa68eac3902215d6db8508478b046d59b2))

## [23.7.9](https://github.com/dhis2/analytics/compare/v23.7.8...v23.7.9) (2022-04-26)


### Bug Fixes

* simplify code and fix double path issue DHIS2-12940 ([#1206](https://github.com/dhis2/analytics/issues/1206)) ([2097119](https://github.com/dhis2/analytics/commit/2097119c858790cb6f40e43abaeab1c2867ad578))

## [23.7.8](https://github.com/dhis2/analytics/compare/v23.7.7...v23.7.8) (2022-04-22)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([f399dd7](https://github.com/dhis2/analytics/commit/f399dd7e484acf18f83317770a9dce2ca88046e3))

## [23.7.7](https://github.com/dhis2/analytics/compare/v23.7.6...v23.7.7) (2022-04-19)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([6ac9b11](https://github.com/dhis2/analytics/commit/6ac9b11e14bd8c2c597412e9d40f59ab053111cd))

## [23.7.6](https://github.com/dhis2/analytics/compare/v23.7.5...v23.7.6) (2022-04-12)


### Bug Fixes

* **FileMenu:** max size on name field TECH-1079 ([#1202](https://github.com/dhis2/analytics/issues/1202)) ([0fb535f](https://github.com/dhis2/analytics/commit/0fb535f5da3bc5d63394d5c877dcda6117b20284))

## [23.7.5](https://github.com/dhis2/analytics/compare/v23.7.4...v23.7.5) (2022-04-06)


### Bug Fixes

* filter on displayName to get objects in current language DHIS2-13015 ([#1199](https://github.com/dhis2/analytics/issues/1199)) ([00c9d77](https://github.com/dhis2/analytics/commit/00c9d77793e6c92b84c0859873b599153b2a17cc))

## [23.7.4](https://github.com/dhis2/analytics/compare/v23.7.3...v23.7.4) (2022-04-06)


### Bug Fixes

* avoid dialog jumping when searching/paging TECH-1064 ([#1193](https://github.com/dhis2/analytics/issues/1193)) ([f06faa0](https://github.com/dhis2/analytics/commit/f06faa0d1fd8a7284d2a70cc6e17801ca303f300))

## [23.7.3](https://github.com/dhis2/analytics/compare/v23.7.2...v23.7.3) (2022-03-31)


### Bug Fixes

* get stage id and filter string for filters just like for columns and rows([#1191](https://github.com/dhis2/analytics/issues/1191)) ([4550517](https://github.com/dhis2/analytics/commit/45505179f9c1bf359d900d05d22f267c356d72cf))

## [23.7.2](https://github.com/dhis2/analytics/compare/v23.7.1...v23.7.2) (2022-03-26)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([8b90433](https://github.com/dhis2/analytics/commit/8b90433d65124a1e79396bc15e399648e1a6edf9))

## [23.7.1](https://github.com/dhis2/analytics/compare/v23.7.0...v23.7.1) (2022-03-25)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([0e19350](https://github.com/dhis2/analytics/commit/0e19350932d76ae76e2c1c7d06931786ae8d6bbe))

# [23.7.0](https://github.com/dhis2/analytics/compare/v23.6.7...v23.7.0) (2022-03-24)


### Features

* **FileMenu:** use custom labels in dialog titles TECH-1035 ([#1173](https://github.com/dhis2/analytics/issues/1173)) ([4f02fdf](https://github.com/dhis2/analytics/commit/4f02fdf9d314f0705416442d39f50324d10552e4))

## [23.6.7](https://github.com/dhis2/analytics/compare/v23.6.6...v23.6.7) (2022-03-24)


### Bug Fixes

* return the URL portion after origin as default TECH-1036 ([#1175](https://github.com/dhis2/analytics/issues/1175)) ([38607d9](https://github.com/dhis2/analytics/commit/38607d9716f45a8f47ae6003a2e9f90dd4d170a2))

## [23.6.6](https://github.com/dhis2/analytics/compare/v23.6.5...v23.6.6) (2022-03-19)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([5568e55](https://github.com/dhis2/analytics/commit/5568e55b1f8d6e2bd0ff0e1b748bbd3ef84d8b71))

## [23.6.5](https://github.com/dhis2/analytics/compare/v23.6.4...v23.6.5) (2022-03-18)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([5ece76b](https://github.com/dhis2/analytics/commit/5ece76b4394c69f7a3e5108cfbf93b9521c43a93))

## [23.6.4](https://github.com/dhis2/analytics/compare/v23.6.3...v23.6.4) (2022-03-17)


### Bug Fixes

* **TranslationDialog:** remove warnings ([#1174](https://github.com/dhis2/analytics/issues/1174)) ([c7e778d](https://github.com/dhis2/analytics/commit/c7e778da4b9aa6f950b874bd6f61a4018a5c8f3f))

## [23.6.3](https://github.com/dhis2/analytics/compare/v23.6.2...v23.6.3) (2022-03-16)


### Bug Fixes

* rename event visualization to line list ([#1176](https://github.com/dhis2/analytics/issues/1176)) ([057bdd0](https://github.com/dhis2/analytics/commit/057bdd0a27923de54e2a7294bef60f3613cdef50))

## [23.6.2](https://github.com/dhis2/analytics/compare/v23.6.1...v23.6.2) (2022-03-06)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([2bb2866](https://github.com/dhis2/analytics/commit/2bb2866b1c1a9a59a415f083319e35cbcc1b29ac))

## [23.6.1](https://github.com/dhis2/analytics/compare/v23.6.0...v23.6.1) (2022-03-05)


### Bug Fixes

* add to layout button for line list (TECH-1021) ([#1168](https://github.com/dhis2/analytics/issues/1168)) ([036072c](https://github.com/dhis2/analytics/commit/036072c90933683b4eaef9ce2e358a5e0b284a1e))

# [23.6.0](https://github.com/dhis2/analytics/compare/v23.5.2...v23.6.0) (2022-03-02)


### Features

* disable Save button when onSave not passed (TECH-1013) ([#1167](https://github.com/dhis2/analytics/issues/1167)) ([fa87c8b](https://github.com/dhis2/analytics/commit/fa87c8b9ef3fe8e237e7d21423c81daf0ff6c817))

## [23.5.2](https://github.com/dhis2/analytics/compare/v23.5.1...v23.5.2) (2022-02-28)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([a4a1ecc](https://github.com/dhis2/analytics/commit/a4a1eccd9eb8a5ad317790d4899f6c769789fed5))

## [23.5.1](https://github.com/dhis2/analytics/compare/v23.5.0...v23.5.1) (2022-02-22)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([478c083](https://github.com/dhis2/analytics/commit/478c0839702cb144d2dc8c9e5f08499235aa87c4))

# [23.5.0](https://github.com/dhis2/analytics/compare/v23.4.1...v23.5.0) (2022-02-21)


### Features

* repeatable events (TECH-894) ([#1152](https://github.com/dhis2/analytics/issues/1152)) ([4c35dbb](https://github.com/dhis2/analytics/commit/4c35dbb16d426afaf70913d41f7640376a4ecbc9))

## [23.4.1](https://github.com/dhis2/analytics/compare/v23.4.0...v23.4.1) (2022-02-18)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([a7050f0](https://github.com/dhis2/analytics/commit/a7050f0fbbe71a7a292cd20ad8c8f185038bb214))

# [23.4.0](https://github.com/dhis2/analytics/compare/v23.3.0...v23.4.0) (2022-02-17)


### Features

* program stage prefix in layout ([#1159](https://github.com/dhis2/analytics/issues/1159)) ([665b251](https://github.com/dhis2/analytics/commit/665b25180a3d718f03fa1bbca9f429bdfa3f728d))

# [23.3.0](https://github.com/dhis2/analytics/compare/v23.2.3...v23.3.0) (2022-02-16)


### Features

* support programStage in dimension create ([#1158](https://github.com/dhis2/analytics/issues/1158)) ([304b822](https://github.com/dhis2/analytics/commit/304b8222ff0ec6ef55305348317b265cbc543449))

## [23.2.3](https://github.com/dhis2/analytics/compare/v23.2.2...v23.2.3) (2022-02-15)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([d6ec5a8](https://github.com/dhis2/analytics/commit/d6ec5a8ee359fd3c21c887ca3ca175e509280a01))

## [23.2.2](https://github.com/dhis2/analytics/compare/v23.2.1...v23.2.2) (2022-02-11)


### Bug Fixes

* use stage id as prefix for dimensions in analytics request ([#1150](https://github.com/dhis2/analytics/issues/1150)) ([0a9253e](https://github.com/dhis2/analytics/commit/0a9253e0200a6bc93aa8499ad2c70e20dc09203d))

## [23.2.1](https://github.com/dhis2/analytics/compare/v23.2.0...v23.2.1) (2022-02-09)


### Bug Fixes

* export line list icon ([#1149](https://github.com/dhis2/analytics/issues/1149)) ([d65517a](https://github.com/dhis2/analytics/commit/d65517a8665efa389dc46da01abb086a0fb6a62a))

# [23.2.0](https://github.com/dhis2/analytics/compare/v23.1.1...v23.2.0) (2022-02-08)


### Features

* add line list icon (TECH-970) ([#1147](https://github.com/dhis2/analytics/issues/1147)) ([7f730f4](https://github.com/dhis2/analytics/commit/7f730f4753d454bbee5c20d8e610cfb7c577a17a))

## [23.1.1](https://github.com/dhis2/analytics/compare/v23.1.0...v23.1.1) (2022-02-06)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([92f1a2d](https://github.com/dhis2/analytics/commit/92f1a2d91f5552d3c9ffb9b3ee627cda5fc56570))

# [23.1.0](https://github.com/dhis2/analytics/compare/v23.0.0...v23.1.0) (2022-02-03)


### Features

* export apiFetchItemsByDimension ([#1145](https://github.com/dhis2/analytics/issues/1145)) ([3e5957d](https://github.com/dhis2/analytics/commit/3e5957d20ceb5f997fcda8fca1663a6723fcfe0c))

# [23.0.0](https://github.com/dhis2/analytics/compare/v22.0.1...v23.0.0) (2022-02-03)


### Features

* reworked the vis type filter in OpenFileDialog ([#1126](https://github.com/dhis2/analytics/issues/1126)) ([f63aed3](https://github.com/dhis2/analytics/commit/f63aed35bca69b94c8c73356e140a88f34a947e7))


### BREAKING CHANGES

* Apps that want the vis type filter enabled in the OpenFileDialog need to pass new props: filterVisTypes and defaultFilterVisType.

## [22.0.1](https://github.com/dhis2/analytics/compare/v22.0.0...v22.0.1) (2022-02-02)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([7dae0e7](https://github.com/dhis2/analytics/commit/7dae0e75a5e0156f6a4fa58b99a7e134283a5816))

# [22.0.0](https://github.com/dhis2/analytics/compare/v21.5.1...v22.0.0) (2022-02-01)


### Features

* remove d2 and implement a generic provider component and hook ([#1114](https://github.com/dhis2/analytics/issues/1114)) ([f76233b](https://github.com/dhis2/analytics/commit/f76233bf961d1bea5586e2cffeba8e4c5a8ee254))


### BREAKING CHANGES

* currentUser is a new prop required in FileMenu in place of d2.

## [21.5.1](https://github.com/dhis2/analytics/compare/v21.5.0...v21.5.1) (2022-01-27)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([bf92db5](https://github.com/dhis2/analytics/commit/bf92db54fd0e36e93f11e5249be61531fdbb8eef))

# [21.5.0](https://github.com/dhis2/analytics/compare/v21.4.2...v21.5.0) (2022-01-25)


### Features

* add line list rules ([f0b13c0](https://github.com/dhis2/analytics/commit/f0b13c034d2fa4dca63aeeeb6bf067642a5848b3))

## [21.4.2](https://github.com/dhis2/analytics/compare/v21.4.1...v21.4.2) (2022-01-22)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([c977170](https://github.com/dhis2/analytics/commit/c9771709c49e7ff6d239ca9e133c10f8dc3bc06c))

## [21.4.1](https://github.com/dhis2/analytics/compare/v21.4.0...v21.4.1) (2022-01-21)


### Bug Fixes

* enable enrollments endpoint ([#1134](https://github.com/dhis2/analytics/issues/1134)) ([e4d5d7f](https://github.com/dhis2/analytics/commit/e4d5d7f453064215d013930dea61da7c95941946))

# [21.4.0](https://github.com/dhis2/analytics/compare/v21.3.2...v21.4.0) (2022-01-20)


### Features

* add support for enrollments/query API request (TECH-697) ([#1074](https://github.com/dhis2/analytics/issues/1074)) ([0e48d42](https://github.com/dhis2/analytics/commit/0e48d42763b0c773d3f0093e778627e1afc7aeb6))

## [21.3.2](https://github.com/dhis2/analytics/compare/v21.3.1...v21.3.2) (2022-01-20)


### Bug Fixes

* event visualization endpoint ([#1133](https://github.com/dhis2/analytics/issues/1133)) ([cefd746](https://github.com/dhis2/analytics/commit/cefd746989f37d1ec8686731c7a7300c5f10624a))

## [21.3.1](https://github.com/dhis2/analytics/compare/v21.3.0...v21.3.1) (2022-01-20)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([0fd64dc](https://github.com/dhis2/analytics/commit/0fd64dcec04bb484291c1ba33cb90604970d360c))

# [21.3.0](https://github.com/dhis2/analytics/compare/v21.2.5...v21.3.0) (2022-01-17)


### Features

* add event visualization ao type ([#1130](https://github.com/dhis2/analytics/issues/1130)) ([61ea5b2](https://github.com/dhis2/analytics/commit/61ea5b275dba604a8479b8c9ca1cc71677aa13aa))

## [21.2.5](https://github.com/dhis2/analytics/compare/v21.2.4...v21.2.5) (2022-01-07)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([43ad8ce](https://github.com/dhis2/analytics/commit/43ad8cee13542f0fe634ebaca4c614b232069d6e))

## [21.2.4](https://github.com/dhis2/analytics/compare/v21.2.3...v21.2.4) (2022-01-06)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([271c764](https://github.com/dhis2/analytics/commit/271c76485718b71bd3d046be2cd8baa130dac01f))

## [21.2.3](https://github.com/dhis2/analytics/compare/v21.2.2...v21.2.3) (2022-01-05)


### Bug Fixes

* fetch translations for field labels from api ([#1119](https://github.com/dhis2/analytics/issues/1119)) ([e2fcacc](https://github.com/dhis2/analytics/commit/e2fcaccbd058a8e85a99e032f6341e7f15a83b94))

## [21.2.2](https://github.com/dhis2/analytics/compare/v21.2.1...v21.2.2) (2021-12-28)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([2657706](https://github.com/dhis2/analytics/commit/2657706a6033413cc0d405933b6d6ed180bd509c))

## [21.2.1](https://github.com/dhis2/analytics/compare/v21.2.0...v21.2.1) (2021-12-24)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([83f9fe4](https://github.com/dhis2/analytics/commit/83f9fe42eb3e5efa115298a7561f5ddc5a627cc5))

# [21.2.0](https://github.com/dhis2/analytics/compare/v21.1.1...v21.2.0) (2021-12-23)


### Features

* use new translations dialog (TECH-873) ([#1105](https://github.com/dhis2/analytics/issues/1105)) ([1e1a984](https://github.com/dhis2/analytics/commit/1e1a98429663241487ad66c56d3aab3914b8cbc6))

## [21.1.1](https://github.com/dhis2/analytics/compare/v21.1.0...v21.1.1) (2021-12-22)


### Bug Fixes

* do not fix headers if no dimension items are selected ([#1057](https://github.com/dhis2/analytics/issues/1057)) ([ae51967](https://github.com/dhis2/analytics/commit/ae51967ff35a17b8589f4959015b06c4913b7dae))

# [21.1.0](https://github.com/dhis2/analytics/compare/v21.0.12...v21.1.0) (2021-12-20)


### Features

* export formatValue function ([#1080](https://github.com/dhis2/analytics/issues/1080)) ([20d0f5a](https://github.com/dhis2/analytics/commit/20d0f5a1b2eda14879f03a4c6d37337c80bb15ff))

## [21.0.12](https://github.com/dhis2/analytics/compare/v21.0.11...v21.0.12) (2021-12-11)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([ac9ad8c](https://github.com/dhis2/analytics/commit/ac9ad8ca44fa56d976e11c554a894b6aafebb58c))

## [21.0.11](https://github.com/dhis2/analytics/compare/v21.0.10...v21.0.11) (2021-12-10)


### Bug Fixes

* support legendset in dimension create ([#1107](https://github.com/dhis2/analytics/issues/1107)) ([4b4dbe7](https://github.com/dhis2/analytics/commit/4b4dbe74c0012419f12c6b2f9c297e1a3e256c05))

## [21.0.10](https://github.com/dhis2/analytics/compare/v21.0.9...v21.0.10) (2021-12-09)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([19b3fc5](https://github.com/dhis2/analytics/commit/19b3fc50cb8ade5907d01348224c9108d50931a5))

## [21.0.10](https://github.com/dhis2/analytics/compare/v21.0.9...v21.0.10) (2021-12-09)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([19b3fc5](https://github.com/dhis2/analytics/commit/19b3fc50cb8ade5907d01348224c9108d50931a5))

## [21.0.9](https://github.com/dhis2/analytics/compare/v21.0.8...v21.0.9) (2021-12-03)


### Bug Fixes

* include legendset in the analytics request ([#1102](https://github.com/dhis2/analytics/issues/1102)) ([14d5261](https://github.com/dhis2/analytics/commit/14d52618c714cca1a2d7b3441a7aba5ea209efc2))

## [21.0.8](https://github.com/dhis2/analytics/compare/v21.0.7...v21.0.8) (2021-12-02)


### Bug Fixes

* disable org unit filters and groups when user org units are used ([#1100](https://github.com/dhis2/analytics/issues/1100)) ([ce63e14](https://github.com/dhis2/analytics/commit/ce63e14517abfe5f7edc6f42b46c6e1dc07a3555))

## [21.0.7](https://github.com/dhis2/analytics/compare/v21.0.6...v21.0.7) (2021-12-01)


### Bug Fixes

* dimension without items + filter (TECH-788) ([#1097](https://github.com/dhis2/analytics/issues/1097)) ([37369ce](https://github.com/dhis2/analytics/commit/37369ce74eb189724d0943d35492d377f0ff44f8))

## [21.0.6](https://github.com/dhis2/analytics/compare/v21.0.5...v21.0.6) (2021-11-28)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([8c10c19](https://github.com/dhis2/analytics/commit/8c10c1909a77e4ae9c729e99bc41bc84b9a51860))

## [21.0.5](https://github.com/dhis2/analytics/compare/v21.0.4...v21.0.5) (2021-11-26)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([1ce7694](https://github.com/dhis2/analytics/commit/1ce76945a25320a774c08fbc8d8a90b086c5ba1a))

## [21.0.4](https://github.com/dhis2/analytics/compare/v21.0.3...v21.0.4) (2021-11-25)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([7e9b666](https://github.com/dhis2/analytics/commit/7e9b666f9a6dc3b93c5ef7cebb6699307bb032b6))

## [21.0.3](https://github.com/dhis2/analytics/compare/v21.0.2...v21.0.3) (2021-11-22)


### Bug Fixes

* use loading state instead of disabling subscribe button ([#1088](https://github.com/dhis2/analytics/issues/1088)) ([10f407b](https://github.com/dhis2/analytics/commit/10f407bfaf4aa016668b5591e663ccabfbf9f9f1))

## [21.0.2](https://github.com/dhis2/analytics/compare/v21.0.1...v21.0.2) (2021-11-18)


### Bug Fixes

* file button styles ([67213b1](https://github.com/dhis2/analytics/commit/67213b1d0897bb245d012410d9085a726d59f8f8))

## [21.0.1](https://github.com/dhis2/analytics/compare/v21.0.0...v21.0.1) (2021-11-16)


### Bug Fixes

* use Intl.ListFormat for formatting the sharing list ([#1086](https://github.com/dhis2/analytics/issues/1086)) ([68e2889](https://github.com/dhis2/analytics/commit/68e288955185be0429206af88ca50bf70873ac81))

# [21.0.0](https://github.com/dhis2/analytics/compare/v20.7.0...v21.0.0) (2021-11-16)


### Features

* new org unit dimension (TECH-707) ([#1081](https://github.com/dhis2/analytics/issues/1081)) ([14f72a7](https://github.com/dhis2/analytics/commit/14f72a78bc900af809a34a41055f27d98054ee2b))


### BREAKING CHANGES

* changed props for org the unit dimension. removed current, d2, displayNameProperty, ouItems, onDeselect. replaced by root, selected

# [20.7.0](https://github.com/dhis2/analytics/compare/v20.6.5...v20.7.0) (2021-11-11)


### Features

* implement AboutAOUnit component ([#1082](https://github.com/dhis2/analytics/issues/1082)) ([8ab8e27](https://github.com/dhis2/analytics/commit/8ab8e271077ce24b9f032303dad8999ce65b47d3))

## [20.6.5](https://github.com/dhis2/analytics/compare/v20.6.4...v20.6.5) (2021-10-27)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([b47803b](https://github.com/dhis2/analytics/commit/b47803b5dbca43fa8d72c2d4b3e984a2e3ddbd98))

## [20.6.4](https://github.com/dhis2/analytics/compare/v20.6.3...v20.6.4) (2021-10-08)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([29a79e8](https://github.com/dhis2/analytics/commit/29a79e84b933ba5090556b3ac0d0f1c920fd6850))

## [20.6.3](https://github.com/dhis2/analytics/compare/v20.6.2...v20.6.3) (2021-10-07)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([2dd7dde](https://github.com/dhis2/analytics/commit/2dd7dde2d6116e6746e0834128ce2f0594a4b398))

## [20.6.2](https://github.com/dhis2/analytics/compare/v20.6.1...v20.6.2) (2021-10-06)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([122b1ce](https://github.com/dhis2/analytics/commit/122b1ce7a2e566393c95576924f993e78b43714f))

## [20.6.1](https://github.com/dhis2/analytics/compare/v20.6.0...v20.6.1) (2021-10-05)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([602dbd5](https://github.com/dhis2/analytics/commit/602dbd50a51c1ad177fb195a6bc7e2a053190ebe))

# [20.6.0](https://github.com/dhis2/analytics/compare/v20.5.2...v20.6.0) (2021-10-04)


### Features

* add support for ER (TECH-704) ([#1062](https://github.com/dhis2/analytics/issues/1062)) ([97300ce](https://github.com/dhis2/analytics/commit/97300ce62c2707961f00802fee0346228c3a11bd))

## [20.5.2](https://github.com/dhis2/analytics/compare/v20.5.1...v20.5.2) (2021-10-03)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([e4c54c1](https://github.com/dhis2/analytics/commit/e4c54c1443ec96977becd0cc9286d7318fd296af))

## [20.5.1](https://github.com/dhis2/analytics/compare/v20.5.0...v20.5.1) (2021-10-02)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([299aa45](https://github.com/dhis2/analytics/commit/299aa45e651076358e785066ede6d0a85045a16d))

# [20.5.0](https://github.com/dhis2/analytics/compare/v20.4.10...v20.5.0) (2021-10-01)


### Features

* visualization options in Analytics ([#1055](https://github.com/dhis2/analytics/issues/1055)) ([e993cc5](https://github.com/dhis2/analytics/commit/e993cc5540fcc297e241ddc92ff4863852d8b465))

## [20.4.10](https://github.com/dhis2/analytics/compare/v20.4.9...v20.4.10) (2021-09-22)


### Bug Fixes

* fix fixed row header with more than 2 cells DHIS2-11835 ([#1053](https://github.com/dhis2/analytics/issues/1053)) ([d0771d9](https://github.com/dhis2/analytics/commit/d0771d9187ea2e1c14ac6e2d2b083eb737e77f52))

## [20.4.9](https://github.com/dhis2/analytics/compare/v20.4.8...v20.4.9) (2021-09-21)


### Bug Fixes

* use lighter grey for No data text in SV ([#1050](https://github.com/dhis2/analytics/issues/1050)) ([ff16657](https://github.com/dhis2/analytics/commit/ff1665778131fad0eefcbc2ac609ee83fc097f6d))

## [20.4.8](https://github.com/dhis2/analytics/compare/v20.4.7...v20.4.8) (2021-09-20)


### Bug Fixes

* show no data text instead of undefined ([#1048](https://github.com/dhis2/analytics/issues/1048)) ([a4f577d](https://github.com/dhis2/analytics/commit/a4f577d6a8fec3183a5430d241a1f752d6e0f217))

## [20.4.7](https://github.com/dhis2/analytics/compare/v20.4.6...v20.4.7) (2021-09-15)


### Bug Fixes

* adjust row clipping partitions after sorting [DHIS2-11724] ([#1036](https://github.com/dhis2/analytics/issues/1036)) ([c455140](https://github.com/dhis2/analytics/commit/c4551407032389b721394e1aa16f57637f987012))

## [20.4.6](https://github.com/dhis2/analytics/compare/v20.4.5...v20.4.6) (2021-09-14)


### Bug Fixes

* avoid double thickness border ([#1040](https://github.com/dhis2/analytics/issues/1040)) ([20c2906](https://github.com/dhis2/analytics/commit/20c2906d0780459c0665c72e2e222e8f0a3c070b))

## [20.4.5](https://github.com/dhis2/analytics/compare/v20.4.4...v20.4.5) (2021-09-09)


### Bug Fixes

* SV indicator type increase font size and spacing DHIS2-7420 ([#1038](https://github.com/dhis2/analytics/issues/1038)) ([f8b6680](https://github.com/dhis2/analytics/commit/f8b6680dd484aacfc14ecb7aaa65b9dcc7fa486a))

## [20.4.4](https://github.com/dhis2/analytics/compare/v20.4.3...v20.4.4) (2021-09-08)


### Bug Fixes

* bump @dhis2/ui to latest ([#1037](https://github.com/dhis2/analytics/issues/1037)) ([b9148cc](https://github.com/dhis2/analytics/commit/b9148ccafbacbab4af37db1ed28100ecf921ffac))

## [20.4.3](https://github.com/dhis2/analytics/compare/v20.4.2...v20.4.3) (2021-09-06)


### Bug Fixes

* legend key bullet as svg ([#1035](https://github.com/dhis2/analytics/issues/1035)) ([0b57e93](https://github.com/dhis2/analytics/commit/0b57e9333c4cd532008832cb17707e1c8c2ca5f7))

## [20.4.2](https://github.com/dhis2/analytics/compare/v20.4.1...v20.4.2) (2021-09-01)


### Bug Fixes

* use the new SharingDialog and remove old deps ([#1027](https://github.com/dhis2/analytics/issues/1027)) ([9ba1527](https://github.com/dhis2/analytics/commit/9ba15272fca7a187d404044e0c2296c587c395c1))

## [20.4.1](https://github.com/dhis2/analytics/compare/v20.4.0...v20.4.1) (2021-09-01)


### Bug Fixes

* bump app-runtime and ui ([#1026](https://github.com/dhis2/analytics/issues/1026)) ([be3c34c](https://github.com/dhis2/analytics/commit/be3c34cf3135f25d419f867ab2462951c9160c39))

# [20.4.0](https://github.com/dhis2/analytics/compare/v20.3.1...v20.4.0) (2021-08-31)


### Features

* support vertical axis clipping and text wrapping in cells [DHIS2-11556] ([#1023](https://github.com/dhis2/analytics/issues/1023)) ([2f25f65](https://github.com/dhis2/analytics/commit/2f25f653ffea14e984fe30752e94d05e0092a89e))

## [20.3.1](https://github.com/dhis2/analytics/compare/v20.3.0...v20.3.1) (2021-08-31)


### Bug Fixes

* OpenFileDialog fixes ([#967](https://github.com/dhis2/analytics/issues/967)) ([91cb9ae](https://github.com/dhis2/analytics/commit/91cb9ae2a4375b0eeb753b3f8e957d3728eac1dc))

# [20.3.0](https://github.com/dhis2/analytics/compare/v20.2.2...v20.3.0) (2021-08-31)


### Features

* fixed headers in PT (DHIS2-11057) ([#984](https://github.com/dhis2/analytics/issues/984)) ([04b389c](https://github.com/dhis2/analytics/commit/04b389c2f728b358da364c4e7793991712111fc6))

## [20.2.2](https://github.com/dhis2/analytics/compare/v20.2.1...v20.2.2) (2021-08-31)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([04ee3fe](https://github.com/dhis2/analytics/commit/04ee3fe877101220174882f4c3af677e8067f14b))

## [20.2.1](https://github.com/dhis2/analytics/compare/v20.2.0...v20.2.1) (2021-08-24)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([b4a95b7](https://github.com/dhis2/analytics/commit/b4a95b7d49d1c5b227d87ae176f3542fe4418380))

# [20.2.0](https://github.com/dhis2/analytics/compare/v20.1.5...v20.2.0) (2021-08-23)


### Features

* show indicator type in SV visualization (DHIS2-7420) ([#952](https://github.com/dhis2/analytics/issues/952)) ([9f44f2e](https://github.com/dhis2/analytics/commit/9f44f2e0174bca3166f4274b219bbe1816be7225))

## [20.1.5](https://github.com/dhis2/analytics/compare/v20.1.4...v20.1.5) (2021-08-23)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([09ca2ac](https://github.com/dhis2/analytics/commit/09ca2ac8f49593c8ce43fc2f70e9697e00ce30a6))

## [20.1.4](https://github.com/dhis2/analytics/compare/v20.1.3...v20.1.4) (2021-08-21)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([51ae06c](https://github.com/dhis2/analytics/commit/51ae06ce7707015296b0c1edbd2e0c0c6f424672))

## [20.1.3](https://github.com/dhis2/analytics/compare/v20.1.2...v20.1.3) (2021-08-20)


### Bug Fixes

* dynamic dimension minor bugs ([#1012](https://github.com/dhis2/analytics/issues/1012)) ([cebcb81](https://github.com/dhis2/analytics/commit/cebcb812d65540a78299efecd374f3b813b2dd7d))

## [20.1.2](https://github.com/dhis2/analytics/compare/v20.1.1...v20.1.2) (2021-08-19)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([794696b](https://github.com/dhis2/analytics/commit/794696b0b7cbb7c295c5db493ccb1fbaee632e12))

## [20.1.1](https://github.com/dhis2/analytics/compare/v20.1.0...v20.1.1) (2021-08-17)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([42ea3e3](https://github.com/dhis2/analytics/commit/42ea3e3339e4ba04dfd379bc74a4412ea5808f40))

# [20.1.0](https://github.com/dhis2/analytics/compare/v20.0.6...v20.1.0) (2021-08-16)


### Features

* all items option for dynamic dimension (DHIS2-9734)  ([#1008](https://github.com/dhis2/analytics/issues/1008)) ([89526af](https://github.com/dhis2/analytics/commit/89526afdfcbc66497b3d91c38026cc12ea5ff8c8))

## [20.0.6](https://github.com/dhis2/analytics/compare/v20.0.5...v20.0.6) (2021-08-12)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([409c78e](https://github.com/dhis2/analytics/commit/409c78e637dc70e9938407688688c3a503df131e))

## [20.0.5](https://github.com/dhis2/analytics/compare/v20.0.4...v20.0.5) (2021-08-10)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([1bd3739](https://github.com/dhis2/analytics/commit/1bd37391b4f9778b7f03f0bf75e2a66284bb330e))

## [20.0.4](https://github.com/dhis2/analytics/compare/v20.0.3...v20.0.4) (2021-07-13)


### Bug Fixes

* yoy x axis title and labels (DHIS2-11411) ([#989](https://github.com/dhis2/analytics/issues/989)) ([5d69c70](https://github.com/dhis2/analytics/commit/5d69c7012ebbcd1b035ab8553be37cd55230bb09))

## [20.0.3](https://github.com/dhis2/analytics/compare/v20.0.2...v20.0.3) (2021-07-13)


### Bug Fixes

* legend key bugs (DHIS2-11239) ([#983](https://github.com/dhis2/analytics/issues/983)) ([019da8f](https://github.com/dhis2/analytics/commit/019da8f55f62b30f7e8dd254b94c2be065888ada))

## [20.0.2](https://github.com/dhis2/analytics/compare/v20.0.1...v20.0.2) (2021-07-06)


### Bug Fixes

* legend options bleed (DHIS2-11239) ([#982](https://github.com/dhis2/analytics/issues/982)) ([64768c6](https://github.com/dhis2/analytics/commit/64768c636259f67249148b04f5520bd7d7157176))

## [20.0.1](https://github.com/dhis2/analytics/compare/v20.0.0...v20.0.1) (2021-07-02)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([27da37a](https://github.com/dhis2/analytics/commit/27da37ab7f95fc0c7ea5d1ad111cddb43e66520c))

# [20.0.0](https://github.com/dhis2/analytics/compare/v19.1.1...v20.0.0) (2021-07-02)


### Features

* legend key (DHIS2-11239) ([#951](https://github.com/dhis2/analytics/issues/951)) ([#975](https://github.com/dhis2/analytics/issues/975)) ([c4403c6](https://github.com/dhis2/analytics/commit/c4403c69b3427cb5f0085c10d0540b4b4bab4c81))


### BREAKING CHANGES

* layout.legend replaced by layout.seriesKey. legendSet, legendDisplayStyle, legendDisplayStrategy replaced by the consolidated legend prop

## [19.1.1](https://github.com/dhis2/analytics/compare/v19.1.0...v19.1.1) (2021-07-02)


### Reverts

* Revert "feat: legend key (DHIS2-11239) (#951)" (#973) ([96c4446](https://github.com/dhis2/analytics/commit/96c4446fdb475b819d1a3d158aea110343fe47c4)), closes [#951](https://github.com/dhis2/analytics/issues/951) [#973](https://github.com/dhis2/analytics/issues/973)

# [19.1.0](https://github.com/dhis2/analytics/compare/v19.0.3...v19.1.0) (2021-07-02)


### Features

* legend key (DHIS2-11239) ([#951](https://github.com/dhis2/analytics/issues/951)) ([f6d4178](https://github.com/dhis2/analytics/commit/f6d41788bef19d7ce174e6f45b30007a278a2d72))

## [19.0.3](https://github.com/dhis2/analytics/compare/v19.0.2...v19.0.3) (2021-06-30)


### Bug Fixes

* bump highcharts from 9.1.1 to 9.1.2 ([#956](https://github.com/dhis2/analytics/issues/956)) ([7f31602](https://github.com/dhis2/analytics/commit/7f3160245abee0c5558220d4b3852d2736517373))

## [19.0.2](https://github.com/dhis2/analytics/compare/v19.0.1...v19.0.2) (2021-06-22)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([e8c743d](https://github.com/dhis2/analytics/commit/e8c743d84719c8d6ed22c80f93775e180b53cf84))

## [19.0.1](https://github.com/dhis2/analytics/compare/v19.0.0...v19.0.1) (2021-06-16)


### Bug Fixes

* provide default values for visualizations ([#947](https://github.com/dhis2/analytics/issues/947)) ([dfecac9](https://github.com/dhis2/analytics/commit/dfecac9cf4eb556990a5f2c1cc8652e6f81fb335))

# [19.0.0](https://github.com/dhis2/analytics/compare/v18.3.1...v19.0.0) (2021-06-16)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([b246cca](https://github.com/dhis2/analytics/commit/b246cca6f517bfa6bfdf950c4780577f5d2d02ef))


### Features

* remove ItemSelector component ([#949](https://github.com/dhis2/analytics/issues/949)) ([5856049](https://github.com/dhis2/analytics/commit/5856049fdf148e4e74a515b872742bad0c559869)), closes [dhis2/d2-ui#681](https://github.com/dhis2/d2-ui/issues/681)


### BREAKING CHANGES

* ItemSelector has been removed.

## [18.3.1](https://github.com/dhis2/analytics/compare/v18.3.0...v18.3.1) (2021-06-14)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([6c925ca](https://github.com/dhis2/analytics/commit/6c925ca6f03905e96b6fd5fe949d7e1dffde05b4))

# [18.3.0](https://github.com/dhis2/analytics/compare/v18.2.4...v18.3.0) (2021-06-14)


### Features

* OpenFileDialog component ([#919](https://github.com/dhis2/analytics/issues/919)) ([6c8d39a](https://github.com/dhis2/analytics/commit/6c8d39a4e22e6cdacfbf73da642d53ff6f21ad39))

## [18.2.4](https://github.com/dhis2/analytics/compare/v18.2.3...v18.2.4) (2021-06-08)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([63e45b2](https://github.com/dhis2/analytics/commit/63e45b2a077dc8fa00bb6e81049b0f4581a01553))

## [18.2.3](https://github.com/dhis2/analytics/compare/v18.2.2...v18.2.3) (2021-06-08)


### Bug Fixes

* hide empty sections in the DimensionsPanel ([#872](https://github.com/dhis2/analytics/issues/872)) ([30176b2](https://github.com/dhis2/analytics/commit/30176b2260b017d626c3e65ef9f1a95aca30804c))

## [18.2.2](https://github.com/dhis2/analytics/compare/v18.2.1...v18.2.2) (2021-06-03)


### Bug Fixes

* bind popup to highcharts graphic instead of data label (DHIS2-11061) ([#931](https://github.com/dhis2/analytics/issues/931)) ([6bcc12b](https://github.com/dhis2/analytics/commit/6bcc12b928f5a0431ab3ab074730d2ad9ffc8e59))

## [18.2.1](https://github.com/dhis2/analytics/compare/v18.2.0...v18.2.1) (2021-06-03)


### Bug Fixes

* export fixed periods generator ([#930](https://github.com/dhis2/analytics/issues/930)) ([7de0afe](https://github.com/dhis2/analytics/commit/7de0afe0b16f719cd0949d2f84487de18f4c4871))

# [18.2.0](https://github.com/dhis2/analytics/compare/v18.1.4...v18.2.0) (2021-06-01)


### Features

* support options for multi axes (DHIS2-6672) ([#890](https://github.com/dhis2/analytics/issues/890)) ([a3ad56e](https://github.com/dhis2/analytics/commit/a3ad56e9314a48fd9676e48a501b6c12bc4b2edd))

## [18.1.4](https://github.com/dhis2/analytics/compare/v18.1.3...v18.1.4) (2021-05-31)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([f24ea6d](https://github.com/dhis2/analytics/commit/f24ea6debf4f7d47595ee972473fb238993e82ff))

## [18.1.3](https://github.com/dhis2/analytics/compare/v18.1.2...v18.1.3) (2021-05-29)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([0a6dd05](https://github.com/dhis2/analytics/commit/0a6dd05a2bace0059152892cb592125d8d542eda))

## [18.1.2](https://github.com/dhis2/analytics/compare/v18.1.1...v18.1.2) (2021-05-28)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([f574cf5](https://github.com/dhis2/analytics/commit/f574cf5f21e351950436e8e0303a9b5243cc05c0))

## [18.1.1](https://github.com/dhis2/analytics/compare/v18.1.0...v18.1.1) (2021-05-28)


### Bug Fixes

* update message in delete confirm dialog ([#925](https://github.com/dhis2/analytics/issues/925)) ([e875bb9](https://github.com/dhis2/analytics/commit/e875bb913439610b5f1113a2a4e6c34c238ef7e6))

# [18.1.0](https://github.com/dhis2/analytics/compare/v18.0.0...v18.1.0) (2021-05-28)


### Features

* add last 10 years relative period ([#924](https://github.com/dhis2/analytics/issues/924)) ([085bb32](https://github.com/dhis2/analytics/commit/085bb32768888fce40cf5608a5204fb2dcbffdfe))

# [18.0.0](https://github.com/dhis2/analytics/compare/v17.2.1...v18.0.0) (2021-05-28)


### Features

* hide periods based on excludedPeriodTypes (DHIS2-11161) ([#920](https://github.com/dhis2/analytics/issues/920)) mk2 ([#923](https://github.com/dhis2/analytics/issues/923)) ([4ecf4d6](https://github.com/dhis2/analytics/commit/4ecf4d69a3e0afb3b386cd427d0fce952ae466df))


### BREAKING CHANGES

* DAYS and WEEKS is not exported anymore (use DAILY and WEEKLY instead)

## [17.2.1](https://github.com/dhis2/analytics/compare/v17.2.0...v17.2.1) (2021-05-28)


### Bug Fixes

* revert "feat: hide periods based on excludedPeriodTypes (DHIS2-11161) ([#920](https://github.com/dhis2/analytics/issues/920))" ([#922](https://github.com/dhis2/analytics/issues/922)) ([477248d](https://github.com/dhis2/analytics/commit/477248d7e8149cfb2bf47ed462f6f3b9a9062ca6))

# [17.2.0](https://github.com/dhis2/analytics/compare/v17.1.0...v17.2.0) (2021-05-27)


### Features

* hide periods based on excludedPeriodTypes (DHIS2-11161) ([#920](https://github.com/dhis2/analytics/issues/920)) ([3b0237e](https://github.com/dhis2/analytics/commit/3b0237e28940f69c8967d22b0c5524be0f71a64e))

# [17.1.0](https://github.com/dhis2/analytics/compare/v17.0.5...v17.1.0) (2021-05-25)


### Features

* add onclick handler to supported vis types ([#918](https://github.com/dhis2/analytics/issues/918)) ([f6e0f95](https://github.com/dhis2/analytics/commit/f6e0f95149f926829c3d98112ad1f77216407684))

## [17.0.5](https://github.com/dhis2/analytics/compare/v17.0.4...v17.0.5) (2021-05-03)


### Bug Fixes

* add margin below dimension panel search field (DHIS2-11017) ([#909](https://github.com/dhis2/analytics/issues/909)) ([88a15c2](https://github.com/dhis2/analytics/commit/88a15c25a0e1a7d3efa43ddda4b76b999a6e223d))

## [17.0.4](https://github.com/dhis2/analytics/compare/v17.0.3...v17.0.4) (2021-04-29)


### Bug Fixes

* add convertOuLevelsToUids (DHIS2-11016) ([#908](https://github.com/dhis2/analytics/issues/908)) ([20a2bbe](https://github.com/dhis2/analytics/commit/20a2bbe12da36525ff3917d8c0911331c4251c4e))

## [17.0.3](https://github.com/dhis2/analytics/compare/v17.0.2...v17.0.3) (2021-04-26)


### Bug Fixes

* pass insertTheme to d2-ui components to fix narrow dialogs ([#898](https://github.com/dhis2/analytics/issues/898)) ([948f7d5](https://github.com/dhis2/analytics/commit/948f7d553440580cb076349a07e5cf2eec730f7b))

## [17.0.2](https://github.com/dhis2/analytics/compare/v17.0.1...v17.0.2) (2021-04-20)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([0834d24](https://github.com/dhis2/analytics/commit/0834d2475025d85177b855febf810cf050879fbd))

## [17.0.1](https://github.com/dhis2/analytics/compare/v17.0.0...v17.0.1) (2021-04-19)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([c4f6c98](https://github.com/dhis2/analytics/commit/c4f6c9884422ca74066e8152f7cb6b248eb83a76))

# [17.0.0](https://github.com/dhis2/analytics/compare/v16.0.19...v17.0.0) (2021-04-19)


### Code Refactoring

* remove MUI ([#894](https://github.com/dhis2/analytics/issues/894)) ([469ff6c](https://github.com/dhis2/analytics/commit/469ff6c37f46f6fde672d910fc53d03e910ea1ff))


### BREAKING CHANGES

* The icons for visualization types are now imported from ui-icons and are functional components instead of plain svg tags.
This might break parts of the apps where visTypeIcons is used.

## [16.0.19](https://github.com/dhis2/analytics/compare/v16.0.18...v16.0.19) (2021-04-12)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([9812d2e](https://github.com/dhis2/analytics/commit/9812d2e624e20a77ee92af6a070295456c529311))

## [16.0.18](https://github.com/dhis2/analytics/compare/v16.0.17...v16.0.18) (2021-03-29)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([3eb3442](https://github.com/dhis2/analytics/commit/3eb344276c4b711476377b32e861cb9a2a0679ca))

## [16.0.17](https://github.com/dhis2/analytics/compare/v16.0.16...v16.0.17) (2021-03-27)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([2ce55b7](https://github.com/dhis2/analytics/commit/2ce55b747996e6d2370e88b793fb4745f2ab1498))

## [16.0.16](https://github.com/dhis2/analytics/compare/v16.0.15...v16.0.16) (2021-03-25)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([1acf5c6](https://github.com/dhis2/analytics/commit/1acf5c6ec5c5e5fd31aa90eeac4c7fa638c12396))

## [16.0.15](https://github.com/dhis2/analytics/compare/v16.0.14...v16.0.15) (2021-03-11)


### Bug Fixes

* missed one locale import ([#871](https://github.com/dhis2/analytics/issues/871)) ([31774ea](https://github.com/dhis2/analytics/commit/31774ea4d27d91e4fb007fab0eb4985069899972))

## [16.0.14](https://github.com/dhis2/analytics/compare/v16.0.13...v16.0.14) (2021-03-11)


### Bug Fixes

* always load locale-aware i18n ([#870](https://github.com/dhis2/analytics/issues/870)) ([ecbcfaa](https://github.com/dhis2/analytics/commit/ecbcfaab9ff7da7ecce7dab068d07f8667e092d8))

## [16.0.13](https://github.com/dhis2/analytics/compare/v16.0.12...v16.0.13) (2021-03-11)


### Bug Fixes

* use latest d2-app-scripts to build tree-shakable library ([#840](https://github.com/dhis2/analytics/issues/840)) ([6720546](https://github.com/dhis2/analytics/commit/6720546c92ab1a2180371cc3946a993a53fa28a9))

## [16.0.12](https://github.com/dhis2/analytics/compare/v16.0.11...v16.0.12) (2021-03-11)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([e92e23b](https://github.com/dhis2/analytics/commit/e92e23b091b11e5088803f291468018214408be8))

## [16.0.11](https://github.com/dhis2/analytics/compare/v16.0.10...v16.0.11) (2021-03-09)


### Bug Fixes

* xmax and ymax ([#864](https://github.com/dhis2/analytics/issues/864)) ([bf54a20](https://github.com/dhis2/analytics/commit/bf54a2004416db08a8bbe8a9f321d2b4aefb86dd))

## [16.0.10](https://github.com/dhis2/analytics/compare/v16.0.9...v16.0.10) (2021-03-09)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([9a87fa0](https://github.com/dhis2/analytics/commit/9a87fa04d1468b4fbf2c10f5e1a3a9af048b48db))

## [16.0.9](https://github.com/dhis2/analytics/compare/v16.0.8...v16.0.9) (2021-03-09)


### Bug Fixes

* min/max axis config issue ([#862](https://github.com/dhis2/analytics/issues/862)) ([10b467f](https://github.com/dhis2/analytics/commit/10b467fc27783949b5847d6ba6a0f398af85b928))

## [16.0.8](https://github.com/dhis2/analytics/compare/v16.0.7...v16.0.8) (2021-03-08)


### Bug Fixes

* handle threshold factor 0 ([#860](https://github.com/dhis2/analytics/issues/860)) ([3f2612d](https://github.com/dhis2/analytics/commit/3f2612db3a140f4762ad1e898f327569f7d9f4e6))

## [16.0.7](https://github.com/dhis2/analytics/compare/v16.0.6...v16.0.7) (2021-03-08)


### Bug Fixes

* axis min/max values ([#859](https://github.com/dhis2/analytics/issues/859)) ([28c6f5c](https://github.com/dhis2/analytics/commit/28c6f5cdc179272a0220f6623152118e329e4f2f))

## [16.0.6](https://github.com/dhis2/analytics/compare/v16.0.5...v16.0.6) (2021-03-05)


### Bug Fixes

* bump @dhis2/ui from 6.5.0 to 6.5.1 ([#854](https://github.com/dhis2/analytics/issues/854)) ([f5b85ce](https://github.com/dhis2/analytics/commit/f5b85ce16f71b305af077744c9c50224efcccb1e))

## [16.0.5](https://github.com/dhis2/analytics/compare/v16.0.4...v16.0.5) (2021-03-05)


### Bug Fixes

* check number of points ([#857](https://github.com/dhis2/analytics/issues/857)) ([bff8e0a](https://github.com/dhis2/analytics/commit/bff8e0af587c2822ce25bb867fe2e6d856c81df3))

## [16.0.4](https://github.com/dhis2/analytics/compare/v16.0.3...v16.0.4) (2021-03-05)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([502407a](https://github.com/dhis2/analytics/commit/502407a7dc4b86651f72d52454bdedc2845b2d73))

## [16.0.3](https://github.com/dhis2/analytics/compare/v16.0.2...v16.0.3) (2021-03-04)


### Bug Fixes

* use y-residuals instead of xy-ratio for normalization (DHIS2-10261) ([#845](https://github.com/dhis2/analytics/issues/845)) ([653823b](https://github.com/dhis2/analytics/commit/653823b3e8b5dcab49c3144c7197172fde65adeb))

## [16.0.2](https://github.com/dhis2/analytics/compare/v16.0.1...v16.0.2) (2021-03-04)


### Bug Fixes

* bump d2-ui dependencies ([#852](https://github.com/dhis2/analytics/issues/852)) ([da0c0f2](https://github.com/dhis2/analytics/commit/da0c0f275bec4cd0491fa75d7f1f582d5b775a7e))

## [16.0.1](https://github.com/dhis2/analytics/compare/v16.0.0...v16.0.1) (2021-03-04)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([dd896e2](https://github.com/dhis2/analytics/commit/dd896e2b33b1febe1788c353b806e64cda53fd6b))

# [16.0.0](https://github.com/dhis2/analytics/compare/v15.1.5...v16.0.0) (2021-03-03)


### Bug Fixes

* dynamic dimension use displayNameProp ([#841](https://github.com/dhis2/analytics/issues/841)) ([f1be837](https://github.com/dhis2/analytics/commit/f1be837b43bbfd66f9cb1e029da4097e638c01b7))


### BREAKING CHANGES

* DynamicDimension requires displayNameProp

## [15.1.5](https://github.com/dhis2/analytics/compare/v15.1.4...v15.1.5) (2021-03-03)


### Bug Fixes

* correct texts for outlier strings ([#843](https://github.com/dhis2/analytics/issues/843)) ([96f9f17](https://github.com/dhis2/analytics/commit/96f9f17109d2f4116ad69daef6e8d18eaacd8fb9))

## [15.1.4](https://github.com/dhis2/analytics/compare/v15.1.3...v15.1.4) (2021-03-01)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([9be37ac](https://github.com/dhis2/analytics/commit/9be37acc0dc507605b228d0607230a3bfb51f3b8))

## [15.1.3](https://github.com/dhis2/analytics/compare/v15.1.2...v15.1.3) (2021-02-28)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([c5bff4f](https://github.com/dhis2/analytics/commit/c5bff4f81a26dcee312c9adf268696c9ba11ad02))

## [15.1.2](https://github.com/dhis2/analytics/compare/v15.1.1...v15.1.2) (2021-02-26)


### Bug Fixes

* bump @dhis2/ui dep ([#837](https://github.com/dhis2/analytics/issues/837)) ([9c81b4e](https://github.com/dhis2/analytics/commit/9c81b4ed0eb53b60c591b530d7bebcda9440476f))

## [15.1.1](https://github.com/dhis2/analytics/compare/v15.1.0...v15.1.1) (2021-02-26)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([00ade8a](https://github.com/dhis2/analytics/commit/00ade8a1fe21d7a85eb7be495709d447493db7c4))

# [15.1.0](https://github.com/dhis2/analytics/compare/v15.0.8...v15.1.0) (2021-02-25)


### Features

* outlier detection ([#831](https://github.com/dhis2/analytics/issues/831)) ([fbab244](https://github.com/dhis2/analytics/commit/fbab244b621fb90d5b5d9f7c01dffc1cfd6cb2fb))

## [15.0.8](https://github.com/dhis2/analytics/compare/v15.0.7...v15.0.8) (2021-02-25)


### Bug Fixes

* tooltip placement and only for data type all ([#835](https://github.com/dhis2/analytics/issues/835)) ([b6a5fae](https://github.com/dhis2/analytics/commit/b6a5fae15e0d7658a4a6bfbaec06e0b5bacddca8))

## [15.0.7](https://github.com/dhis2/analytics/compare/v15.0.6...v15.0.7) (2021-02-25)


### Bug Fixes

* tooltip delay ([#832](https://github.com/dhis2/analytics/issues/832)) ([37dfed8](https://github.com/dhis2/analytics/commit/37dfed8bf4ccfe52a79ec0a87abfc9c16d4d15d6))

## [15.0.6](https://github.com/dhis2/analytics/compare/v15.0.5...v15.0.6) (2021-02-23)


### Bug Fixes

* data dim selector improvements (DHIS2-7943) ([#828](https://github.com/dhis2/analytics/issues/828)) ([79bff70](https://github.com/dhis2/analytics/commit/79bff70d729035e0684b724c310bd52c0ae9d725))

## [15.0.5](https://github.com/dhis2/analytics/compare/v15.0.4...v15.0.5) (2021-02-23)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([4f68ff2](https://github.com/dhis2/analytics/commit/4f68ff255565caf08e74ad67b252d98c1b0b746b))

## [15.0.4](https://github.com/dhis2/analytics/compare/v15.0.3...v15.0.4) (2021-02-22)


### Bug Fixes

* data dim selector improvements (DHIS2-7943) ([#826](https://github.com/dhis2/analytics/issues/826)) ([2d3d389](https://github.com/dhis2/analytics/commit/2d3d3898326de1d06dd0c026206b21762d7a8da6))

## [15.0.3](https://github.com/dhis2/analytics/compare/v15.0.2...v15.0.3) (2021-02-21)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([4225a86](https://github.com/dhis2/analytics/commit/4225a86649eb2a36ab1d368c1fa831d8f2737a87))

## [15.0.2](https://github.com/dhis2/analytics/compare/v15.0.1...v15.0.2) (2021-02-20)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([58f8282](https://github.com/dhis2/analytics/commit/58f8282a33550fe0d969f7080af301c2f412063e))

## [15.0.1](https://github.com/dhis2/analytics/compare/v15.0.0...v15.0.1) (2021-02-19)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([de42b5b](https://github.com/dhis2/analytics/commit/de42b5b1ebc80e563bf0a6d7d5159fda3f85342c))

# [15.0.0](https://github.com/dhis2/analytics/compare/v14.1.13...v15.0.0) (2021-02-18)


### Features

* new data dim selector (DHIS2-7943) ([#787](https://github.com/dhis2/analytics/issues/787)) ([2eac045](https://github.com/dhis2/analytics/commit/2eac045602c5d9b004aadd421a075f803a4d8c02))


### BREAKING CHANGES

* DataDimension no longer accepts the following props: DataEngine, onDeselect, onReorder

## [14.1.13](https://github.com/dhis2/analytics/compare/v14.1.12...v14.1.13) (2021-02-18)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([a4631e3](https://github.com/dhis2/analytics/commit/a4631e3ff5ae7d264bf295eb5f0910a9379b173c))

## [14.1.12](https://github.com/dhis2/analytics/compare/v14.1.11...v14.1.12) (2021-02-17)


### Bug Fixes

* pin styled-jsx to 3.3.2 ([#818](https://github.com/dhis2/analytics/issues/818)) ([9c12156](https://github.com/dhis2/analytics/commit/9c121569cedec018c6e018979e36b139d4905c24))

## [14.1.11](https://github.com/dhis2/analytics/compare/v14.1.10...v14.1.11) (2021-02-17)


### Bug Fixes

* move singletons to peer dependencies ([#815](https://github.com/dhis2/analytics/issues/815)) ([8ccf306](https://github.com/dhis2/analytics/commit/8ccf30678d0750edc0b9b1e3a11fa1bb8f688739))

## [14.1.10](https://github.com/dhis2/analytics/compare/v14.1.9...v14.1.10) (2021-02-17)


### Bug Fixes

* account for perpendicular totals row when finalizing totals ([#816](https://github.com/dhis2/analytics/issues/816)) ([6cdb15e](https://github.com/dhis2/analytics/commit/6cdb15e9c7842747bb1ffb01437222a85b026e25))

## [14.1.9](https://github.com/dhis2/analytics/compare/v14.1.8...v14.1.9) (2021-02-15)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([7440aaa](https://github.com/dhis2/analytics/commit/7440aaa6ba241d863a526aeb449ef5d34a639a50))

## [14.1.8](https://github.com/dhis2/analytics/compare/v14.1.7...v14.1.8) (2021-02-11)


### Bug Fixes

* YOY with relative week/days periods DHIS2-9729 ([#758](https://github.com/dhis2/analytics/issues/758)) ([d7c8695](https://github.com/dhis2/analytics/commit/d7c8695a59ac0667a6df4d767efc7d49bfe71762))

## [14.1.7](https://github.com/dhis2/analytics/compare/v14.1.6...v14.1.7) (2021-02-11)


### Bug Fixes

* color items based on legend strategy + only for legendset types ([#808](https://github.com/dhis2/analytics/issues/808)) ([869dc48](https://github.com/dhis2/analytics/commit/869dc48fa73b40f8f6aaa6beec28382798f82779))

## [14.1.6](https://github.com/dhis2/analytics/compare/v14.1.5...v14.1.6) (2021-02-09)


### Bug Fixes

* series item color set color of middle legend in legendset (DHIS2-147) ([#807](https://github.com/dhis2/analytics/issues/807)) ([1d8d130](https://github.com/dhis2/analytics/commit/1d8d130573f0eb8d53c4a0b6642d80d8eba90f97))

## [14.1.5](https://github.com/dhis2/analytics/compare/v14.1.4...v14.1.5) (2021-02-07)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([c4137b9](https://github.com/dhis2/analytics/commit/c4137b9d10133b81dafe6c2e7eb758a1ffd47775))

## [14.1.4](https://github.com/dhis2/analytics/compare/v14.1.3...v14.1.4) (2021-02-05)


### Bug Fixes

* add data-test attributes for testing, fixed delete callback ([#798](https://github.com/dhis2/analytics/issues/798)) ([d75bc56](https://github.com/dhis2/analytics/commit/d75bc56bff089a17812118131d33407d03520d37))

## [14.1.3](https://github.com/dhis2/analytics/compare/v14.1.2...v14.1.3) (2021-02-05)


### Bug Fixes

* fix hide empty categories with non-available data DHIS2-8174 ([#773](https://github.com/dhis2/analytics/issues/773)) ([5703a57](https://github.com/dhis2/analytics/commit/5703a570ecbf31c27cbe0a2b327723fcb4d3e231))

## [14.1.2](https://github.com/dhis2/analytics/compare/v14.1.1...v14.1.2) (2021-02-04)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([6815ced](https://github.com/dhis2/analytics/commit/6815ceda929b4581576ebf8d4ee3b47700afed64))

## [14.1.1](https://github.com/dhis2/analytics/compare/v14.1.0...v14.1.1) (2021-02-03)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([ef7c166](https://github.com/dhis2/analytics/commit/ef7c1662f97f1936c84fe1c196bf6192dbeae2da))

# [14.1.0](https://github.com/dhis2/analytics/compare/v14.0.3...v14.1.0) (2021-02-02)


### Features

* implement FileMenu using @dhis2/ui components ([#655](https://github.com/dhis2/analytics/issues/655)) ([853dc7c](https://github.com/dhis2/analytics/commit/853dc7cc4681f7826b7c17af265fc1f4d43fc55e))

## [14.0.3](https://github.com/dhis2/analytics/compare/v14.0.2...v14.0.3) (2021-02-01)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([348fa5d](https://github.com/dhis2/analytics/commit/348fa5d394bfad0e68f5e9ed6649d37790336042))

## [14.0.2](https://github.com/dhis2/analytics/compare/v14.0.1...v14.0.2) (2021-01-29)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([79c4cc6](https://github.com/dhis2/analytics/commit/79c4cc6b33f538638335e624ee691d4c0cbfbdb7))

## [14.0.1](https://github.com/dhis2/analytics/compare/v14.0.0...v14.0.1) (2021-01-28)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([4046218](https://github.com/dhis2/analytics/commit/40462187c1c3e2174d5f374edd9a6905ed4d8bac))

# [14.0.0](https://github.com/dhis2/analytics/compare/v13.0.5...v14.0.0) (2021-01-27)


### Features

* scatter options (DHIS2-10006) ([#751](https://github.com/dhis2/analytics/issues/751)) ([89ad5aa](https://github.com/dhis2/analytics/commit/89ad5aa7730e3c894b13230d1060d565230b2031))


### BREAKING CHANGES

* FONT_STYLE_SERIES_AXIS_LABELS and FONT_STYLE_CATEGORY_AXIS_LABELS are replaced by FONT_STYLE_AXIS_LABELS

## [13.0.5](https://github.com/dhis2/analytics/compare/v13.0.4...v13.0.5) (2021-01-27)


### Bug Fixes

* restore buildUrl and buildQuery functions ([#785](https://github.com/dhis2/analytics/issues/785)) ([a348fac](https://github.com/dhis2/analytics/commit/a348fac4d6604f36a12dea9ff0cf95c9c6084174))

## [13.0.4](https://github.com/dhis2/analytics/compare/v13.0.3...v13.0.4) (2021-01-26)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([1935ee9](https://github.com/dhis2/analytics/commit/1935ee9b715607e5d9e58e33a5ee14496f0beeeb))

## [13.0.3](https://github.com/dhis2/analytics/compare/v13.0.2...v13.0.3) (2021-01-24)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([482b621](https://github.com/dhis2/analytics/commit/482b6211681f723ca28935d0ea6dd6f335d12cb4))

## [13.0.2](https://github.com/dhis2/analytics/compare/v13.0.1...v13.0.2) (2021-01-22)


### Bug Fixes

* only pass fixed dimensions as dimension ([#776](https://github.com/dhis2/analytics/issues/776)) ([9c02508](https://github.com/dhis2/analytics/commit/9c02508bb04c1a7db4ee5766828c1b42ac611e63))

## [13.0.1](https://github.com/dhis2/analytics/compare/v13.0.0...v13.0.1) (2021-01-22)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([a1aaba6](https://github.com/dhis2/analytics/commit/a1aaba6b1d4ec25b388c9416f656857a28bb07e7))

# [13.0.0](https://github.com/dhis2/analytics/compare/v12.1.10...v13.0.0) (2021-01-21)


### Features

* paging of dynamic dimension items (DHIS2-9274) ([#583](https://github.com/dhis2/analytics/issues/583)) ([670dc79](https://github.com/dhis2/analytics/commit/670dc79a4c55aa070a3219c4d01799bb38b5b631))


### BREAKING CHANGES

* DynamicDimension no longer requires context and instead requires dimensionTitle

## [12.1.10](https://github.com/dhis2/analytics/compare/v12.1.9...v12.1.10) (2021-01-19)


### Bug Fixes

* update vis type descriptions ([#772](https://github.com/dhis2/analytics/issues/772)) ([ce79923](https://github.com/dhis2/analytics/commit/ce7992369fc9f42b1bc81bcc5a2d84e6834651e4))

## [12.1.9](https://github.com/dhis2/analytics/compare/v12.1.8...v12.1.9) (2021-01-19)


### Bug Fixes

* migrate to storybook 6 ([#771](https://github.com/dhis2/analytics/issues/771)) ([49e0f0a](https://github.com/dhis2/analytics/commit/49e0f0a18529d4d64f09e96d1231ee79b9cc9fef))
* revert styled-jsx to avoid bug ([#770](https://github.com/dhis2/analytics/issues/770)) ([1a53c6a](https://github.com/dhis2/analytics/commit/1a53c6af5186ca203b63f0628fe8b30b79ec9092))

## [12.1.8](https://github.com/dhis2/analytics/compare/v12.1.7...v12.1.8) (2021-01-18)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([5ce6b36](https://github.com/dhis2/analytics/commit/5ce6b36063db539ffc18339ff633f34a343d7d27))

## [12.1.7](https://github.com/dhis2/analytics/compare/v12.1.6...v12.1.7) (2021-01-14)


### Bug Fixes

* add default color for values out of bounds ([#762](https://github.com/dhis2/analytics/issues/762)) ([b52e00f](https://github.com/dhis2/analytics/commit/b52e00fb2398c24a2fb689ee2d436c66bb8bdc3b))

## [12.1.6](https://github.com/dhis2/analytics/compare/v12.1.5...v12.1.6) (2021-01-14)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([72d73d6](https://github.com/dhis2/analytics/commit/72d73d69f6fef22a55b7ed3184d6e3d9f78e86ba))

## [12.1.5](https://github.com/dhis2/analytics/compare/v12.1.4...v12.1.5) (2021-01-13)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([73f8c22](https://github.com/dhis2/analytics/commit/73f8c2286fe612037a3123c5bbbf331554e6bd6b))

## [12.1.4](https://github.com/dhis2/analytics/compare/v12.1.3...v12.1.4) (2021-01-12)


### Bug Fixes

* add custom title and subtitle for scatter (DHIS2-10170) ([#754](https://github.com/dhis2/analytics/issues/754)) ([f266a8f](https://github.com/dhis2/analytics/commit/f266a8f27ca0efa4b38c7bf8fc2ead97cf70eee7))

## [12.1.3](https://github.com/dhis2/analytics/compare/v12.1.2...v12.1.3) (2021-01-06)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([edc15fd](https://github.com/dhis2/analytics/commit/edc15fdf549bb06fbd3216d23763f294e6885d2f))

## [12.1.2](https://github.com/dhis2/analytics/compare/v12.1.1...v12.1.2) (2020-12-24)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([3828f50](https://github.com/dhis2/analytics/commit/3828f509b57f3d5b97ec7dcff9daef6fbc25d37f))

## [12.1.1](https://github.com/dhis2/analytics/compare/v12.1.0...v12.1.1) (2020-12-22)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([e431213](https://github.com/dhis2/analytics/commit/e431213aed2b99a6378b13c86567116f7b8ce80f))

# [12.1.0](https://github.com/dhis2/analytics/compare/v12.0.5...v12.1.0) (2020-12-21)


### Features

* reverse-map values to labels for large datasets (DHIS2-10103) ([#727](https://github.com/dhis2/analytics/issues/727)) ([8e8ad91](https://github.com/dhis2/analytics/commit/8e8ad9128a50ae99279daf71ef9949d48b3acd2a))

## [12.0.5](https://github.com/dhis2/analytics/compare/v12.0.4...v12.0.5) (2020-12-21)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([0e4731a](https://github.com/dhis2/analytics/commit/0e4731a69d51db9fa68c76f481413a922358f8f0))

## [12.0.4](https://github.com/dhis2/analytics/compare/v12.0.3...v12.0.4) (2020-12-18)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([1aaeb65](https://github.com/dhis2/analytics/commit/1aaeb65a4a6d319b14b776677c09b7f6a72fff38))

## [12.0.3](https://github.com/dhis2/analytics/compare/v12.0.2...v12.0.3) (2020-12-15)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([ce87605](https://github.com/dhis2/analytics/commit/ce876055520561a43afdd611571ce007f47f0d84))

## [12.0.2](https://github.com/dhis2/analytics/compare/v12.0.1...v12.0.2) (2020-12-14)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([54e2550](https://github.com/dhis2/analytics/commit/54e2550f0b0871f607b3387eb5e7dd8c01668221))

## [12.0.1](https://github.com/dhis2/analytics/compare/v12.0.0...v12.0.1) (2020-12-12)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([1b30fc9](https://github.com/dhis2/analytics/commit/1b30fc9b97f573f21700997d22531dc6f4081ee6))

# [12.0.0](https://github.com/dhis2/analytics/compare/v11.3.5...v12.0.0) (2020-12-11)


### Features

* use dataEngine (trigger publish) ([#730](https://github.com/dhis2/analytics/issues/730)) ([93a2703](https://github.com/dhis2/analytics/commit/93a2703922a40cb95bb030b51c4a4ea7d8a73922))


### BREAKING CHANGES

* Apps need to pass the dataEngine in place of d2

## [11.3.5](https://github.com/dhis2/analytics/compare/v11.3.4...v11.3.5) (2020-12-11)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([708153d](https://github.com/dhis2/analytics/commit/708153d6610cfe7b9b707fa057e87c31ceddcc71))

## [11.3.4](https://github.com/dhis2/analytics/compare/v11.3.3...v11.3.4) (2020-12-09)


### Bug Fixes

* add data test to the data dim info box ([#726](https://github.com/dhis2/analytics/issues/726)) ([001136d](https://github.com/dhis2/analytics/commit/001136d8de0e52948138f25bdfa7fdecfb139231))

## [11.3.3](https://github.com/dhis2/analytics/compare/v11.3.2...v11.3.3) (2020-12-08)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([97065aa](https://github.com/dhis2/analytics/commit/97065aabdc8c5ee530ee52f8e4647a303d2b45a0))

## [11.3.2](https://github.com/dhis2/analytics/compare/v11.3.1...v11.3.2) (2020-12-05)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([a25185f](https://github.com/dhis2/analytics/commit/a25185f8dde539f690d20da402eee90c6e3dba19))

## [11.3.1](https://github.com/dhis2/analytics/compare/v11.3.0...v11.3.1) (2020-12-04)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([e03bb6d](https://github.com/dhis2/analytics/commit/e03bb6d8d19694cef9cd794d0dcc11b318b0c41d))

# [11.3.0](https://github.com/dhis2/analytics/compare/v11.2.10...v11.3.0) (2020-12-03)


### Features

* add support for scatter charts ([#644](https://github.com/dhis2/analytics/issues/644)) ([a2c97dd](https://github.com/dhis2/analytics/commit/a2c97ddf12a700bef59ca287b618fada21345c27))

## [11.2.10](https://github.com/dhis2/analytics/compare/v11.2.9...v11.2.10) (2020-11-26)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([25789cc](https://github.com/dhis2/analytics/commit/25789cc1f5453dd4c529c032a650bc40e2c79aa2))

## [11.2.9](https://github.com/dhis2/analytics/compare/v11.2.8...v11.2.9) (2020-11-25)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([644c4d7](https://github.com/dhis2/analytics/commit/644c4d7c9495615d6d91e29e6c5a0e14a6fc1bf3))

## [11.2.8](https://github.com/dhis2/analytics/compare/v11.2.7...v11.2.8) (2020-11-17)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([d62c44a](https://github.com/dhis2/analytics/commit/d62c44a19f7eacdd71ce5b4b37de055f4b2c0ccf))

## [11.2.7](https://github.com/dhis2/analytics/compare/v11.2.6...v11.2.7) (2020-11-15)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([c2b97db](https://github.com/dhis2/analytics/commit/c2b97db3bf66e97b14e9daf6f9f635bbac8da4ba))

## [11.2.6](https://github.com/dhis2/analytics/compare/v11.2.5...v11.2.6) (2020-11-14)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([a10db1b](https://github.com/dhis2/analytics/commit/a10db1be0252fb10e64f2c9e0b00669b33fdf5ec))

## [11.2.5](https://github.com/dhis2/analytics/compare/v11.2.4...v11.2.5) (2020-11-13)


### Bug Fixes

* bump ui to latest 5.7.3 ([#697](https://github.com/dhis2/analytics/issues/697)) ([5c3b372](https://github.com/dhis2/analytics/commit/5c3b372dc72f041c6ac85387dd7c4f033f721e48))

## [11.2.4](https://github.com/dhis2/analytics/compare/v11.2.3...v11.2.4) (2020-11-13)


### Bug Fixes

* add data test props ([#679](https://github.com/dhis2/analytics/issues/679)) ([d45b39f](https://github.com/dhis2/analytics/commit/d45b39f499617f1671de736a06c2c122c01ac13b))

## [11.2.3](https://github.com/dhis2/analytics/compare/v11.2.2...v11.2.3) (2020-11-13)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([eae1df4](https://github.com/dhis2/analytics/commit/eae1df40da4053ce56f4416e462752a2226cffbd))

## [11.2.2](https://github.com/dhis2/analytics/compare/v11.2.1...v11.2.2) (2020-11-11)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([59a58a7](https://github.com/dhis2/analytics/commit/59a58a7b63e2ceeda3a3c75d709b366b7bd30ef4))

## [11.2.1](https://github.com/dhis2/analytics/compare/v11.2.0...v11.2.1) (2020-11-10)


### Bug Fixes

* trigger release to finalize jira migration ([ac993cc](https://github.com/dhis2/analytics/commit/ac993cce7d2a568a802c922df7c4fb7d15720f19))

# [11.2.0](https://github.com/dhis2/analytics/compare/v11.1.11...v11.2.0) (2020-11-06)


### Features

* add function that returns a modified layout based on a given visualization type and original layout [DHIS2-9599] ([#654](https://github.com/dhis2/analytics/issues/654)) ([3de1f77](https://github.com/dhis2/analytics/commit/3de1f773d41980ad33b00462664e7c5048a0e844))

## [11.1.11](https://github.com/dhis2/analytics/compare/v11.1.10...v11.1.11) (2020-11-02)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([e383893](https://github.com/dhis2/analytics/commit/e3838931da3d53ccce1a13279fbba0911d36c7be))

## [11.1.10](https://github.com/dhis2/analytics/compare/v11.1.9...v11.1.10) (2020-11-01)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([6a38f4d](https://github.com/dhis2/analytics/commit/6a38f4d315f7b7876f8cb96dabd9c0b8c03aeff8))

## [11.1.9](https://github.com/dhis2/analytics/compare/v11.1.8...v11.1.9) (2020-10-31)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([41fdf6c](https://github.com/dhis2/analytics/commit/41fdf6ccd766f80b0dd5955f5ad5faceb606e040))

## [11.1.8](https://github.com/dhis2/analytics/compare/v11.1.7...v11.1.8) (2020-10-30)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([970f178](https://github.com/dhis2/analytics/commit/970f178e338be04ed19c2c1efa8f52e550fc9425))

## [11.1.7](https://github.com/dhis2/analytics/compare/v11.1.6...v11.1.7) (2020-10-29)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([10adbcd](https://github.com/dhis2/analytics/commit/10adbcdb435e0f2c46aa626e578916450d8c0745))

## [11.1.6](https://github.com/dhis2/analytics/compare/v11.1.5...v11.1.6) (2020-10-27)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([a91f72b](https://github.com/dhis2/analytics/commit/a91f72b1891092a44dbd72306db37b40ca871750))

## [11.1.5](https://github.com/dhis2/analytics/compare/v11.1.4...v11.1.5) (2020-10-23)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([63be072](https://github.com/dhis2/analytics/commit/63be0725169cdbeec0af7b9b0794da9923ecc8c1))

## [11.1.4](https://github.com/dhis2/analytics/compare/v11.1.3...v11.1.4) (2020-10-22)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([d5a29ca](https://github.com/dhis2/analytics/commit/d5a29ca2a81d9f8df2ce8cffc5b8d6b4b7abcc68))

## [11.1.3](https://github.com/dhis2/analytics/compare/v11.1.2...v11.1.3) (2020-10-22)


### Bug Fixes

* render trendlines in front of columns (DHIS2-9829) ([#657](https://github.com/dhis2/analytics/issues/657)) ([66fd0e9](https://github.com/dhis2/analytics/commit/66fd0e9e0aee6eb5efc8ebb4eb6d7744910fecd4))

## [11.1.2](https://github.com/dhis2/analytics/compare/v11.1.1...v11.1.2) (2020-10-21)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([444a918](https://github.com/dhis2/analytics/commit/444a91860dce3d58d7cb1459f6a12c6445e3e789))

## [11.1.1](https://github.com/dhis2/analytics/compare/v11.1.0...v11.1.1) (2020-10-21)


### Bug Fixes

* display info msg when no legend is found (DHIS2-147) ([#656](https://github.com/dhis2/analytics/issues/656)) ([19d7860](https://github.com/dhis2/analytics/commit/19d786065edcd3cdd87fc4e61590357cc590cfa5))

# [11.1.0](https://github.com/dhis2/analytics/compare/v11.0.16...v11.1.0) (2020-10-20)


### Features

* legend sets for column + bar (DHIS2-147) ([#650](https://github.com/dhis2/analytics/issues/650)) ([fde0eaf](https://github.com/dhis2/analytics/commit/fde0eaf9b8aeb67dc0f34b3015b5a8822c9c4f60))

## [11.0.16](https://github.com/dhis2/analytics/compare/v11.0.15...v11.0.16) (2020-10-20)


### Bug Fixes

* dynamic min/max based on content of data values ([#635](https://github.com/dhis2/analytics/issues/635)) ([000cd18](https://github.com/dhis2/analytics/commit/000cd1896b90da5cda9fe3ff477f3d3a7a2ec799))

## [11.0.15](https://github.com/dhis2/analytics/compare/v11.0.14...v11.0.15) (2020-10-19)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([f7221bc](https://github.com/dhis2/analytics/commit/f7221bc0a651945d7f0851e2ab31d74f1b1e351a))

## [11.0.14](https://github.com/dhis2/analytics/compare/v11.0.13...v11.0.14) (2020-10-19)


### Bug Fixes

* fix debouncing in filterText onChange ([#604](https://github.com/dhis2/analytics/issues/604)) ([c8b7e47](https://github.com/dhis2/analytics/commit/c8b7e47fcd46c92e53789a90ac87664da67045e6))

## [11.0.13](https://github.com/dhis2/analytics/compare/v11.0.12...v11.0.13) (2020-10-12)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([5d9d4c8](https://github.com/dhis2/analytics/commit/5d9d4c895a90632f600f0cb638347e7682679604))

## [11.0.12](https://github.com/dhis2/analytics/compare/v11.0.11...v11.0.12) (2020-10-08)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([f77fa9b](https://github.com/dhis2/analytics/commit/f77fa9ba97db19e3ba91c0fde0c206eb22ad00d9))

## [11.0.11](https://github.com/dhis2/analytics/compare/v11.0.10...v11.0.11) (2020-10-07)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([63fc012](https://github.com/dhis2/analytics/commit/63fc0124a1ede906567c69c8722f4c8f4aea5fdb))

## [11.0.10](https://github.com/dhis2/analytics/compare/v11.0.9...v11.0.10) (2020-09-24)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([956060f](https://github.com/dhis2/analytics/commit/956060f46f1f0a473c76bd16216571784c2208b8))

## [11.0.9](https://github.com/dhis2/analytics/compare/v11.0.8...v11.0.9) (2020-09-24)


### Bug Fixes

* polynomial regression breaks with 1 data point only ([#626](https://github.com/dhis2/analytics/issues/626)) ([7825e04](https://github.com/dhis2/analytics/commit/7825e047dd4b096b786933e58f45b89b4d4b245d))

## [11.0.8](https://github.com/dhis2/analytics/compare/v11.0.7...v11.0.8) (2020-09-23)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([a3623d9](https://github.com/dhis2/analytics/commit/a3623d954212bdb04e8f4c925eb134ebf5cc0c48))

## [11.0.7](https://github.com/dhis2/analytics/compare/v11.0.6...v11.0.7) (2020-09-23)


### Bug Fixes

* extract color from pattern for trendlines ([#619](https://github.com/dhis2/analytics/issues/619)) ([27356be](https://github.com/dhis2/analytics/commit/27356be1320196517083472da44dac735532913a))

## [11.0.6](https://github.com/dhis2/analytics/compare/v11.0.5...v11.0.6) (2020-09-22)


### Bug Fixes

* radar clashing axis titles ([#618](https://github.com/dhis2/analytics/issues/618)) ([c875950](https://github.com/dhis2/analytics/commit/c875950cfbeca3eeb00679821c4666cefadf71b8))

## [11.0.5](https://github.com/dhis2/analytics/compare/v11.0.4...v11.0.5) (2020-09-21)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([1772a05](https://github.com/dhis2/analytics/commit/1772a058d2dd016850e8bd594dfdcc26d58c35a6))
* setting org unit as series cause crash ([#613](https://github.com/dhis2/analytics/issues/613)) ([2077592](https://github.com/dhis2/analytics/commit/20775926ee3b7e22fb0ea7c428bf15f9009e2f9a))

## [11.0.4](https://github.com/dhis2/analytics/compare/v11.0.3...v11.0.4) (2020-09-19)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([6006030](https://github.com/dhis2/analytics/commit/6006030a76976f748e9ca708b828a9995ce4b6c4))

## [11.0.3](https://github.com/dhis2/analytics/compare/v11.0.2...v11.0.3) (2020-09-18)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([39e81f0](https://github.com/dhis2/analytics/commit/39e81f0ab2d96d881512f5236be3cf76bdd8ed84))

## [11.0.2](https://github.com/dhis2/analytics/compare/v11.0.1...v11.0.2) (2020-09-18)


### Bug Fixes

* export hasRelativeItems and use as condition for Highcharts config ([#605](https://github.com/dhis2/analytics/issues/605)) ([1892347](https://github.com/dhis2/analytics/commit/189234705f90c5d28d21fc675f1c6d1fa79fcd96)), closes [dhis2/data-visualizer-app#1280](https://github.com/dhis2/data-visualizer-app/issues/1280)

## [11.0.1](https://github.com/dhis2/analytics/compare/v11.0.0...v11.0.1) (2020-09-18)


### Bug Fixes

* org unit z-index ([#602](https://github.com/dhis2/analytics/issues/602)) ([f173e53](https://github.com/dhis2/analytics/commit/f173e5354ee27cf890c4c18060018ea6f0805df9))

# [11.0.0](https://github.com/dhis2/analytics/compare/v10.0.7...v11.0.0) (2020-09-18)


### Features

* solve font style related issues ([#597](https://github.com/dhis2/analytics/issues/597)) ([a9ca8b6](https://github.com/dhis2/analytics/commit/a9ca8b62c4bcee8d5e793d1c34ffc27bb98b7b2d))


### BREAKING CHANGES

* - COLOR_SET_MONO_PATTERNS renamed to COLOR_SET_PATTERNS
- getFontSizeOptions requires the prop fontStyleKey to be passed in
- getTextAlignOptions exports an array instead of an object and requires the prop visType to be passed in

## [10.0.7](https://github.com/dhis2/analytics/compare/v10.0.6...v10.0.7) (2020-09-18)


### Bug Fixes

* apply legend color to SV when using DGS ([#599](https://github.com/dhis2/analytics/issues/599)) ([5fb7538](https://github.com/dhis2/analytics/commit/5fb7538612c4b1dcc4b78d3b7251a8f6f8a9b69f))
* custom sort order, hide empty categories options crash pie/gauge ([#596](https://github.com/dhis2/analytics/issues/596)) ([97970a1](https://github.com/dhis2/analytics/commit/97970a14bb70358236b315fb4d450f7d06d98791))
* fix trendline handling for stacked area with 2 categories ([#603](https://github.com/dhis2/analytics/issues/603)) ([4c53d9a](https://github.com/dhis2/analytics/commit/4c53d9a0e2c2a9ad99dbd7071359969f09f6ee52))

## [10.0.6](https://github.com/dhis2/analytics/compare/v10.0.5...v10.0.6) (2020-09-17)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([6674d93](https://github.com/dhis2/analytics/commit/6674d933b6f223c5b9290f9577bc94996227b753))

## [10.0.5](https://github.com/dhis2/analytics/compare/v10.0.4...v10.0.5) (2020-09-14)


### Bug Fixes

* exclude negative sign from digit group separation ([#598](https://github.com/dhis2/analytics/issues/598)) ([d7ec310](https://github.com/dhis2/analytics/commit/d7ec310f31dcdbb6053f0104d97b80f435ddfdd0))

## [10.0.4](https://github.com/dhis2/analytics/compare/v10.0.3...v10.0.4) (2020-09-14)


### Bug Fixes

* text styling not applied when switching to 2 category ([#595](https://github.com/dhis2/analytics/issues/595)) ([1694652](https://github.com/dhis2/analytics/commit/16946523993061a0ea8b1c23a01c0db456bcf2ab))

## [10.0.3](https://github.com/dhis2/analytics/compare/v10.0.2...v10.0.3) (2020-09-07)


### Bug Fixes

* subtract initial empty columns from partition calculation ([#591](https://github.com/dhis2/analytics/issues/591)) ([df458d9](https://github.com/dhis2/analytics/commit/df458d95f7a5900e0a5ba369e90efd0f5db1e2a8))

## [10.0.2](https://github.com/dhis2/analytics/compare/v10.0.1...v10.0.2) (2020-09-07)


### Bug Fixes

* optional chaining for legend items ([#587](https://github.com/dhis2/analytics/issues/587)) ([b0c8124](https://github.com/dhis2/analytics/commit/b0c8124de1326ab4fac927b011424fd8e40d9f13))
* resolve previously introduced build error (DHIS2-9413) ([#589](https://github.com/dhis2/analytics/issues/589)) ([3246306](https://github.com/dhis2/analytics/commit/3246306d6e0647ab1adb31121c902de5c1cf72a6))

## [10.0.1](https://github.com/dhis2/analytics/compare/v10.0.0...v10.0.1) (2020-09-02)


### Bug Fixes

* deduplicate yarn.lock ([#582](https://github.com/dhis2/analytics/issues/582)) ([66e65c2](https://github.com/dhis2/analytics/commit/66e65c206830382cdf905f77c9c6418a4aa8f078))

# [10.0.0](https://github.com/dhis2/analytics/compare/v9.0.1...v10.0.0) (2020-09-02)


### Features

* 6f3562c00068a76201cba6c64d655c1bc217c514 ([eaed76e](https://github.com/dhis2/analytics/commit/eaed76ea875e38edefde5d8834a748093f2df2b5))


### BREAKING CHANGES

* DimensionMenu no longer accepts anchorEl

## [9.0.1](https://github.com/dhis2/analytics/compare/v9.0.0...v9.0.1) (2020-09-02)


### Bug Fixes

* dimension menu updates requested by DV (DHIS2-9365) ([#578](https://github.com/dhis2/analytics/issues/578)) ([6f3562c](https://github.com/dhis2/analytics/commit/6f3562c00068a76201cba6c64d655c1bc217c514))

# [9.0.0](https://github.com/dhis2/analytics/compare/v8.9.8...v9.0.0) (2020-08-28)


### Features

* allow multi dx (DHIS2-8808) ([#574](https://github.com/dhis2/analytics/issues/574)) ([c184e8b](https://github.com/dhis2/analytics/commit/c184e8bb1193acfa513e08237ff87fb274d65be1))


### BREAKING CHANGES

* no series for YOY charts

* fix: newline

## [8.9.8](https://github.com/dhis2/analytics/compare/v8.9.7...v8.9.8) (2020-08-28)


### Bug Fixes

* fix bug when 1 item is selected for each of the 2 categories (DHIS2-9350) ([#573](https://github.com/dhis2/analytics/issues/573)) ([e0c726b](https://github.com/dhis2/analytics/commit/e0c726b89ea33cadfdff78b7c5379c6bb03e2d4e))

## [8.9.7](https://github.com/dhis2/analytics/compare/v8.9.6...v8.9.7) (2020-08-27)


### Bug Fixes

* implement digit group separator in SV ([#571](https://github.com/dhis2/analytics/issues/571)) ([5159c8e](https://github.com/dhis2/analytics/commit/5159c8ea0ea39001cd11d5b29dae3551966d0ded))

## [8.9.6](https://github.com/dhis2/analytics/compare/v8.9.5...v8.9.6) (2020-08-24)


### Bug Fixes

* Remove deep cloning from fontStyle (DHIS2-8426) ([#560](https://github.com/dhis2/analytics/issues/560)) ([8ae9a57](https://github.com/dhis2/analytics/commit/8ae9a57e501210da19ea295e5c3a72234a1696b4))

## [8.9.5](https://github.com/dhis2/analytics/compare/v8.9.4...v8.9.5) (2020-08-20)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([142a47b](https://github.com/dhis2/analytics/commit/142a47b636b1b6f183f33aea01aba516844c5e32))

## [8.9.4](https://github.com/dhis2/analytics/compare/v8.9.3...v8.9.4) (2020-08-20)


### Bug Fixes

* Multi-axis colors incorrect (DHIS2-9220) ([#554](https://github.com/dhis2/analytics/issues/554)) ([390b8a0](https://github.com/dhis2/analytics/commit/390b8a092bfb85535e262ac4f7b091a9789747cc))

## [8.9.3](https://github.com/dhis2/analytics/compare/v8.9.2...v8.9.3) (2020-08-19)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([1026fd2](https://github.com/dhis2/analytics/commit/1026fd22aaa31cf1abd04ce8a973260825215cc4))

## [8.9.2](https://github.com/dhis2/analytics/compare/v8.9.1...v8.9.2) (2020-08-19)


### Bug Fixes

* remove manage axis divider (DHIS2-6385) ([#555](https://github.com/dhis2/analytics/issues/555)) ([1794afe](https://github.com/dhis2/analytics/commit/1794afea3749ad76396673fb2a88882ca692920f))

## [8.9.1](https://github.com/dhis2/analytics/compare/v8.9.0...v8.9.1) (2020-08-18)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([ab1f70f](https://github.com/dhis2/analytics/commit/ab1f70f4a0437bfe3ba71d987ceb8353ae7263e2))

# [8.9.0](https://github.com/dhis2/analytics/compare/v8.8.0...v8.9.0) (2020-08-18)


### Features

* add more daily relative periods (DHIS2-8438) ([#557](https://github.com/dhis2/analytics/issues/557)) ([a181068](https://github.com/dhis2/analytics/commit/a1810684f21fdb82420e5b4b52d3fe00d51018d9))

# [8.8.0](https://github.com/dhis2/analytics/compare/v8.7.0...v8.8.0) (2020-08-18)


### Features

* support font style options (DHIS2-8426) ([#534](https://github.com/dhis2/analytics/issues/534)) ([27939c3](https://github.com/dhis2/analytics/commit/27939c3380024178522504ea47905ba2411eb3c1))

# [8.7.0](https://github.com/dhis2/analytics/compare/v8.6.1...v8.7.0) (2020-08-17)


### Features

* bump cli-app-scripts and ui ([#553](https://github.com/dhis2/analytics/issues/553)) ([69e9283](https://github.com/dhis2/analytics/commit/69e92839d7fc123c089914aaa614a6644382b554))

## [8.6.1](https://github.com/dhis2/analytics/compare/v8.6.0...v8.6.1) (2020-08-14)


### Bug Fixes

* enable multi axis for Area (DHIS2-9011) ([#550](https://github.com/dhis2/analytics/issues/550)) ([1a9cce0](https://github.com/dhis2/analytics/commit/1a9cce0af066de202c239bc9e174fe70a3631072))

# [8.6.0](https://github.com/dhis2/analytics/compare/v8.5.1...v8.6.0) (2020-08-14)


### Features

* 2 category charts (DHIS2-7876) ([#508](https://github.com/dhis2/analytics/issues/508)) ([9e7f5c2](https://github.com/dhis2/analytics/commit/9e7f5c222c00bcf9db76c754e43436d9caba2296))

## [8.5.1](https://github.com/dhis2/analytics/compare/v8.5.0...v8.5.1) (2020-08-13)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([7e3587b](https://github.com/dhis2/analytics/commit/7e3587b84b72b52b374b42b491b56dafbde89dda))

# [8.5.0](https://github.com/dhis2/analytics/compare/v8.4.0...v8.5.0) (2020-08-13)


### Features

* add support for DV's colorSet option (DHIS2-670) ([#531](https://github.com/dhis2/analytics/issues/531)) ([e2eb37c](https://github.com/dhis2/analytics/commit/e2eb37c24f14fa0a64286420d1b057e2a93723aa))

# [8.4.0](https://github.com/dhis2/analytics/compare/v8.3.1...v8.4.0) (2020-08-12)


### Features

* introduce fixed-period-select component ([#509](https://github.com/dhis2/analytics/issues/509)) ([3f7a07a](https://github.com/dhis2/analytics/commit/3f7a07a4de8915035727140a2776edf6d74c7666))

## [8.3.1](https://github.com/dhis2/analytics/compare/v8.3.0...v8.3.1) (2020-08-11)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([3eb09c5](https://github.com/dhis2/analytics/commit/3eb09c5ce928f428fe8adc3200debfa861c3041f))

# [8.3.0](https://github.com/dhis2/analytics/compare/v8.2.0...v8.3.0) (2020-08-11)


### Features

* new vis type for stacked area (DHIS2-9217) ([#536](https://github.com/dhis2/analytics/issues/536)) ([de49779](https://github.com/dhis2/analytics/commit/de49779606a75ec74e2f4e70d0f7a0db3cf12499))

# [8.2.0](https://github.com/dhis2/analytics/compare/v8.1.2...v8.2.0) (2020-08-11)


### Features

* add vis type descriptions (DHIS2-7855) ([#527](https://github.com/dhis2/analytics/issues/527)) ([8294cb7](https://github.com/dhis2/analytics/commit/8294cb792b7f242aaf710c1da42a49a5bfcb97b1))

## [8.1.2](https://github.com/dhis2/analytics/compare/v8.1.1...v8.1.2) (2020-08-11)


### Bug Fixes

* prevent saved AOs without series from crashing ([#535](https://github.com/dhis2/analytics/issues/535)) ([19f540c](https://github.com/dhis2/analytics/commit/19f540c5e689154b3c5ee9f1e3bab84363ec1bbf))

## [8.1.1](https://github.com/dhis2/analytics/compare/v8.1.0...v8.1.1) (2020-08-10)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([c980e5a](https://github.com/dhis2/analytics/commit/c980e5aca041a58d929655d28a160afbb0d3d83a))

# [8.1.0](https://github.com/dhis2/analytics/compare/v8.0.1...v8.1.0) (2020-08-07)


### Features

* move and export hasCustomAxes (DHIS2-9010) ([#529](https://github.com/dhis2/analytics/issues/529)) ([9cdce22](https://github.com/dhis2/analytics/commit/9cdce22783c83f7e815ac1ef1442074986c34eac))

## [8.0.1](https://github.com/dhis2/analytics/compare/v8.0.0...v8.0.1) (2020-07-29)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([4b16ae2](https://github.com/dhis2/analytics/commit/4b16ae295eb6b01dff2895597ecb08213ceea8a6))

# [8.0.0](https://github.com/dhis2/analytics/compare/v7.2.1...v8.0.0) (2020-07-29)


### Features

* implement new series options and 4 axes (DHIS2-9103, DHIS2-9011, DHIS2-9012) ([#515](https://github.com/dhis2/analytics/issues/515)) ([c727213](https://github.com/dhis2/analytics/commit/c7272137dff45072ad9a41e7ac18b6b8c0287bcd))


### BREAKING CHANGES

* dualAxisItemHandler prop removed from DimensionMenu

## [7.2.1](https://github.com/dhis2/analytics/compare/v7.2.0...v7.2.1) (2020-07-27)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([9034475](https://github.com/dhis2/analytics/commit/9034475fc91a02795a076c368f906ba3bffdd41d))

# [7.2.0](https://github.com/dhis2/analytics/compare/v7.1.6...v7.2.0) (2020-07-27)


### Features

* new @dhis2/ui Transfer props (DHIS2-8807, DHIS2-8831) ([#520](https://github.com/dhis2/analytics/issues/520)) ([bbb693d](https://github.com/dhis2/analytics/commit/bbb693df2d94c6fa4df2e53fba2ee44966e5c62d))

## [7.1.6](https://github.com/dhis2/analytics/compare/v7.1.5...v7.1.6) (2020-07-27)


### Bug Fixes

* pass selected as part of options to Transfer ([#511](https://github.com/dhis2/analytics/issues/511)) ([1e779ae](https://github.com/dhis2/analytics/commit/1e779ae50175e1415d4f960312abe6e6e0f15ae4))

## [7.1.5](https://github.com/dhis2/analytics/compare/v7.1.4...v7.1.5) (2020-07-05)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([7196f65](https://github.com/dhis2/analytics/commit/7196f658fe2aeb1c127ce2dec9acf546a7f4bc16))

## [7.1.4](https://github.com/dhis2/analytics/compare/v7.1.3...v7.1.4) (2020-06-18)


### Bug Fixes

* data dimension spacing and crash (NO JIRA) ([#504](https://github.com/dhis2/analytics/issues/504)) ([99d6c73](https://github.com/dhis2/analytics/commit/99d6c73afc35052d19536e797f3160802684bfd3))

## [7.1.3](https://github.com/dhis2/analytics/compare/v7.1.2...v7.1.3) (2020-06-15)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([94ece6d](https://github.com/dhis2/analytics/commit/94ece6d8228d08cdab71e192bc77f5c75ac8f34f))

## [7.1.2](https://github.com/dhis2/analytics/compare/v7.1.1...v7.1.2) (2020-06-14)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([606bf7f](https://github.com/dhis2/analytics/commit/606bf7f29716972789e1396b0376c997ba12f49a))

## [7.1.1](https://github.com/dhis2/analytics/compare/v7.1.0...v7.1.1) (2020-06-11)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([fc25df9](https://github.com/dhis2/analytics/commit/fc25df99171e4772982325f68947c4a216576c13))

# [7.1.0](https://github.com/dhis2/analytics/compare/v7.0.3...v7.1.0) (2020-06-11)


### Features

* upgrade to ui@5 (TECH-387) ([#476](https://github.com/dhis2/analytics/issues/476)) ([8045a6e](https://github.com/dhis2/analytics/commit/8045a6ee166e60de541af0a140e74b5c2bcad600)), closes [dhis2/data-visualizer-app#1068](https://github.com/dhis2/data-visualizer-app/issues/1068) [dhis2/dashboards-app#891](https://github.com/dhis2/dashboards-app/issues/891)

## [7.0.3](https://github.com/dhis2/analytics/compare/v7.0.2...v7.0.3) (2020-06-10)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([49f075a](https://github.com/dhis2/analytics/commit/49f075a3d3cc6f42094c88432b01aeaca3d2d705))

## [7.0.2](https://github.com/dhis2/analytics/compare/v7.0.1...v7.0.2) (2020-06-09)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([7044978](https://github.com/dhis2/analytics/commit/7044978b0ca29c04c768bc22111f0b1841a6c8af))

## [7.0.1](https://github.com/dhis2/analytics/compare/v7.0.0...v7.0.1) (2020-06-03)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([29bac42](https://github.com/dhis2/analytics/commit/29bac4279c10748e0aea25120826372d3127e4ad))

# [7.0.0](https://github.com/dhis2/analytics/compare/v6.0.4...v7.0.0) (2020-06-03)


### Features

* Dynamic Dimension using ui-core components (DHIS2-8831) ([#469](https://github.com/dhis2/analytics/issues/469)) ([1d3ff34](https://github.com/dhis2/analytics/commit/1d3ff34aba992d3fed569e82f203dde91f3e3bec))


### BREAKING CHANGES

* onDeselect, onReorder deprecated. d2 renamed to context. dialogId renamed to dimensionId.

## [6.0.4](https://github.com/dhis2/analytics/compare/v6.0.3...v6.0.4) (2020-06-02)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([e327207](https://github.com/dhis2/analytics/commit/e32720790f5aada706b8f423f879996c3111121e))

## [6.0.3](https://github.com/dhis2/analytics/compare/v6.0.2...v6.0.3) (2020-06-02)


### Bug Fixes

* complete translations ([#462](https://github.com/dhis2/analytics/issues/462)) ([f1a1fbc](https://github.com/dhis2/analytics/commit/f1a1fbc92c09c5b7b446f3da044633b2451cfc64))

## [6.0.2](https://github.com/dhis2/analytics/compare/v6.0.1...v6.0.2) (2020-05-29)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([5ab016e](https://github.com/dhis2/analytics/commit/5ab016ed4c4a12549b317b15d4af065facf63188))

## [6.0.1](https://github.com/dhis2/analytics/compare/v6.0.0...v6.0.1) (2020-05-28)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([656e75d](https://github.com/dhis2/analytics/commit/656e75dbd7a234850c8f9b1ba95d5be60d823abf))

# [6.0.0](https://github.com/dhis2/analytics/compare/v5.1.6...v6.0.0) (2020-05-28)


### Features

* PeriodDimension using ui-core components (DHIS2-8807) ([#452](https://github.com/dhis2/analytics/issues/452)) ([0878eb6](https://github.com/dhis2/analytics/commit/0878eb6561cb80e67e4158369c8b231d0d0032fc))


### BREAKING CHANGES

* and known issues / missing features (see PR for details)
* PeriodDimension props onDeselect and onReorder deprecated

## [5.1.6](https://github.com/dhis2/analytics/compare/v5.1.5...v5.1.6) (2020-05-26)


### Bug Fixes

* onClick and classes props on PivotTableEmptyCell ([#454](https://github.com/dhis2/analytics/issues/454)) ([3d52a53](https://github.com/dhis2/analytics/commit/3d52a53a923b774a13849698c53e9bfc2b184898))

## [5.1.5](https://github.com/dhis2/analytics/compare/v5.1.4...v5.1.5) (2020-05-26)


### Bug Fixes

* disable onClick on value cells if no ouId ([#451](https://github.com/dhis2/analytics/issues/451)) ([e827792](https://github.com/dhis2/analytics/commit/e827792eb2e585de78dfbc9596a4ffe2aff2c4c9))

## [5.1.4](https://github.com/dhis2/analytics/compare/v5.1.3...v5.1.4) (2020-05-20)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([3006f60](https://github.com/dhis2/analytics/commit/3006f60757bc80b58c3314d66d78369b894024db))

## [5.1.3](https://github.com/dhis2/analytics/compare/v5.1.2...v5.1.3) (2020-05-20)


### Bug Fixes

* fix drilling on empty value cells ([#444](https://github.com/dhis2/analytics/issues/444)) ([1dbb143](https://github.com/dhis2/analytics/commit/1dbb14356b2e9401ed01670d3159bd1230fd26e0))

## [5.1.2](https://github.com/dhis2/analytics/compare/v5.1.1...v5.1.2) (2020-05-20)


### Bug Fixes

* support empty cell drill by looking up headers instead of data rows ([#443](https://github.com/dhis2/analytics/issues/443)) ([f7d4608](https://github.com/dhis2/analytics/commit/f7d4608062d6af2f5434224e9a4765dc742c0de8))

## [5.1.1](https://github.com/dhis2/analytics/compare/v5.1.0...v5.1.1) (2020-05-20)


### Bug Fixes

* use pointer cursor style on clickable value cells ([#439](https://github.com/dhis2/analytics/issues/439)) ([0973a76](https://github.com/dhis2/analytics/commit/0973a76b47a43072897a8ebb27f059910f711acb))

# [5.1.0](https://github.com/dhis2/analytics/compare/v5.0.0...v5.1.0) (2020-05-19)


### Features

* drill down/up support on table cells ([#432](https://github.com/dhis2/analytics/issues/432)) ([091c6b0](https://github.com/dhis2/analytics/commit/091c6b0c23226fd673923d53597b1a2c2f5496eb))

# [5.0.0](https://github.com/dhis2/analytics/compare/v4.3.28...v5.0.0) (2020-05-18)


### Bug Fixes

* move 4.3.26-28 to 5 ([ad28004](https://github.com/dhis2/analytics/commit/ad280049b81313f1e4b04de04fcfdfe442db45fe))


### BREAKING CHANGES

* see logs for 4.3.26-28

## [4.3.28](https://github.com/dhis2/analytics/compare/v4.3.27...v4.3.28) (2020-05-06)


### Bug Fixes

* dimension panel search field is missing the 'x' to clear (DHIS2-8790) ([#408](https://github.com/dhis2/analytics/issues/408)) ([3fb9a06](https://github.com/dhis2/analytics/commit/3fb9a0668455244c7cf24f319553d505643d043f))

## [4.3.27](https://github.com/dhis2/analytics/compare/v4.3.26...v4.3.27) (2020-04-15)


### Bug Fixes

* replace MUI with ui-core for dimension modals (TECH-325, TECH-328, TECH-329, TECH-330, TECH-331, TECH-332)  ([#382](https://github.com/dhis2/analytics/issues/382)) ([eee6688](https://github.com/dhis2/analytics/commit/eee668897510422da67dff0bfab8cc61abe99238))

## [4.3.26](https://github.com/dhis2/analytics/compare/v4.3.25...v4.3.26) (2020-03-30)


### Bug Fixes

* build library with DHIS2 App Platform, fix static analysis bugs ([#376](https://github.com/dhis2/analytics/issues/376)) ([95f4d52](https://github.com/dhis2/analytics/commit/95f4d52717c168f51d26c4e46e718d0949a2e99c))

## [4.3.25](https://github.com/dhis2/analytics/compare/v4.3.24...v4.3.25) (2020-03-23)


### Bug Fixes

* skip superfluous data rows which don't match table headers (DHIS2-8497) ([#371](https://github.com/dhis2/analytics/issues/371)) ([b7568dd](https://github.com/dhis2/analytics/commit/b7568ddead9765880570fbd2506e912aa234623d))

## [4.3.24](https://github.com/dhis2/analytics/compare/v4.3.23...v4.3.24) (2020-03-19)


### Bug Fixes

* use interpolation to give context for translators [DHIS2-8473] ([#372](https://github.com/dhis2/analytics/issues/372)) ([e441461](https://github.com/dhis2/analytics/commit/e44146142b3e86e15d6fecd8efc9ec30766cc42f))

## [4.3.23](https://github.com/dhis2/analytics/compare/v4.3.22...v4.3.23) (2020-03-18)


### Bug Fixes

* title should not use 'in' when no ou selected ([#369](https://github.com/dhis2/analytics/issues/369)) ([268a6b7](https://github.com/dhis2/analytics/commit/268a6b76fa431ce34be94fc35f5f443642fdccb6))

## [4.3.22](https://github.com/dhis2/analytics/compare/v4.3.21...v4.3.22) (2020-03-18)


### Bug Fixes

* sort data when sorting org unit hierarchy headers ([#370](https://github.com/dhis2/analytics/issues/370)) ([7c651fd](https://github.com/dhis2/analytics/commit/7c651fd298c82dd0193e5a40cab48da55f323b22))

## [4.3.21](https://github.com/dhis2/analytics/compare/v4.3.20...v4.3.21) (2020-03-16)


### Bug Fixes

* left-align org-unit hierarchies in row headers ([#368](https://github.com/dhis2/analytics/issues/368)) ([5ac779d](https://github.com/dhis2/analytics/commit/5ac779dfd7fef9c3e62f4c510760c0eb288a340c))

## [4.3.20](https://github.com/dhis2/analytics/compare/v4.3.19...v4.3.20) (2020-03-16)


### Bug Fixes

* correctly finalize combined subtotals and totals ([#357](https://github.com/dhis2/analytics/issues/357)) ([6b20bcb](https://github.com/dhis2/analytics/commit/6b20bcbe1d6585a1dfa386aa0083358401a12fef))

## [4.3.19](https://github.com/dhis2/analytics/compare/v4.3.18...v4.3.19) (2020-03-16)


### Bug Fixes

* fix gauge size to avoid clipping (DHIS2-8412) ([#358](https://github.com/dhis2/analytics/issues/358)) ([4420f64](https://github.com/dhis2/analytics/commit/4420f642d55f42aac387ea4666e69ca7adeb0618))

## [4.3.18](https://github.com/dhis2/analytics/compare/v4.3.17...v4.3.18) (2020-03-11)


### Bug Fixes

* support deep-single-axis tables with dimension labels ([#356](https://github.com/dhis2/analytics/issues/356)) ([2d11580](https://github.com/dhis2/analytics/commit/2d1158077b9743e01dd58da9850c80713d7f93d8))
* use sum aggregation for column or row percentages ([#355](https://github.com/dhis2/analytics/issues/355)) ([23ed056](https://github.com/dhis2/analytics/commit/23ed056b5d7356774a925e31f9afb755b348b070))

## [4.3.17](https://github.com/dhis2/analytics/compare/v4.3.16...v4.3.17) (2020-03-11)


### Bug Fixes

* check for empty cells when sorting ([#354](https://github.com/dhis2/analytics/issues/354)) ([af787a4](https://github.com/dhis2/analytics/commit/af787a425d03cc99ec84305aa286f3e262000469))
* full title row span in single-axis, refactor header counts ([#353](https://github.com/dhis2/analytics/issues/353)) ([c0eff2f](https://github.com/dhis2/analytics/commit/c0eff2f439bfbd9e566f4030b8e6e81c1871e466))

## [4.3.16](https://github.com/dhis2/analytics/compare/v4.3.15...v4.3.16) (2020-03-11)


### Bug Fixes

* sort OU hierarchy items ([#348](https://github.com/dhis2/analytics/issues/348)) ([950f321](https://github.com/dhis2/analytics/commit/950f321a822d70d655fdefe197877a3da5337cac))

## [4.3.15](https://github.com/dhis2/analytics/compare/v4.3.14...v4.3.15) (2020-03-10)


### Bug Fixes

* correct support for data element group sets as dx dimension ([#346](https://github.com/dhis2/analytics/issues/346)) ([c85d943](https://github.com/dhis2/analytics/commit/c85d943103df6c2d0d1010055724ad7395708da7))

## [4.3.14](https://github.com/dhis2/analytics/compare/v4.3.13...v4.3.14) (2020-03-10)


### Bug Fixes

* apply legend to raw value, not percent value ([#352](https://github.com/dhis2/analytics/issues/352)) ([2e9a94d](https://github.com/dhis2/analytics/commit/2e9a94dc5bdbeec2b6c75e3a1d1d41c5d6c37176))

## [4.3.13](https://github.com/dhis2/analytics/compare/v4.3.12...v4.3.13) (2020-03-10)


### Bug Fixes

* include legendSet in dx dimension lookup result, fix by-dx legends ([#351](https://github.com/dhis2/analytics/issues/351)) ([9a878a2](https://github.com/dhis2/analytics/commit/9a878a20a123f82d3d896a6247a0376860f0401a))

## [4.3.12](https://github.com/dhis2/analytics/compare/v4.3.11...v4.3.12) (2020-03-10)


### Bug Fixes

* make the gauge use more viewport space (DHIS2-8412) ([#345](https://github.com/dhis2/analytics/issues/345)) ([00fb7db](https://github.com/dhis2/analytics/commit/00fb7db886114f5dc66888b9e9553a4c3ea6b87e))

## [4.3.11](https://github.com/dhis2/analytics/compare/v4.3.10...v4.3.11) (2020-03-10)


### Bug Fixes

* correct calculation of row subtotal column totals ([#349](https://github.com/dhis2/analytics/issues/349)) ([079b9ad](https://github.com/dhis2/analytics/commit/079b9ad21d108b8d837c63cbcd51cfdba4fe9306))

## [4.3.10](https://github.com/dhis2/analytics/compare/v4.3.9...v4.3.10) (2020-03-10)


### Bug Fixes

* support single-axis tables ([#347](https://github.com/dhis2/analytics/issues/347)) ([4c60eca](https://github.com/dhis2/analytics/commit/4c60eca337d53b087708cf564992c8be5f61581a))

## [4.3.9](https://github.com/dhis2/analytics/compare/v4.3.8...v4.3.9) (2020-03-06)


### Bug Fixes

* don't sort total when hideEmptyRows, fix column subtotals ([#344](https://github.com/dhis2/analytics/issues/344)) ([7cff6d8](https://github.com/dhis2/analytics/commit/7cff6d83e228eaf93b60e51ed410268059bfd10b))

## [4.3.8](https://github.com/dhis2/analytics/compare/v4.3.7...v4.3.8) (2020-03-06)


### Bug Fixes

* adds ellipsis to highcarts titles ([#340](https://github.com/dhis2/analytics/issues/340)) ([2aa508e](https://github.com/dhis2/analytics/commit/2aa508e00d0fa76a88392a1a94720f4a3082e395))

## [4.3.7](https://github.com/dhis2/analytics/compare/v4.3.6...v4.3.7) (2020-03-05)


### Bug Fixes

* don't assume data dimension is a column or row, could be filter ([#341](https://github.com/dhis2/analytics/issues/341)) ([1d0afc0](https://github.com/dhis2/analytics/commit/1d0afc019b48cacf03915c64de5a14ed100a4ecb))

## [4.3.6](https://github.com/dhis2/analytics/compare/v4.3.5...v4.3.6) (2020-03-04)


### Bug Fixes

* adaptive clipping ([#336](https://github.com/dhis2/analytics/issues/336)) ([da85413](https://github.com/dhis2/analytics/commit/da854132742f5c5889c15a49da41dcfe64cfe0c8))

## [4.3.5](https://github.com/dhis2/analytics/compare/v4.3.4...v4.3.5) (2020-03-04)


### Bug Fixes

* align numbers right and text items left ([#339](https://github.com/dhis2/analytics/issues/339)) ([e4088c8](https://github.com/dhis2/analytics/commit/e4088c8346be3b520009f03a87b8fa385602f2b4))

## [4.3.4](https://github.com/dhis2/analytics/compare/v4.3.3...v4.3.4) (2020-03-04)


### Bug Fixes

* bump @dhis2/d2-ui-org-unit-dialog@6.5.9 to fix DHIS2-6562 ([#337](https://github.com/dhis2/analytics/issues/337)) ([593b29d](https://github.com/dhis2/analytics/commit/593b29d80429678e8b653d9ebc6a13f0fdb8dbf5))

## [4.3.3](https://github.com/dhis2/analytics/compare/v4.3.2...v4.3.3) (2020-03-03)


### Bug Fixes

* fix wrong export for default vis type ([#335](https://github.com/dhis2/analytics/issues/335)) ([0ce8f6f](https://github.com/dhis2/analytics/commit/0ce8f6fb5fc110756842e6a9ec1a300af046d39f))

## [4.3.2](https://github.com/dhis2/analytics/compare/v4.3.1...v4.3.2) (2020-03-02)


### Bug Fixes

* reflow pivot table when interpretations panel is toggled ([#332](https://github.com/dhis2/analytics/issues/332)) ([f1c136d](https://github.com/dhis2/analytics/commit/f1c136daeb8d696bbd94723d3509f7be9e2c5e81))

## [4.3.1](https://github.com/dhis2/analytics/compare/v4.3.0...v4.3.1) (2020-02-27)


### Bug Fixes

* use default scrollbar, remove sticky headers, remove z-index ([#329](https://github.com/dhis2/analytics/issues/329)) ([7e8e815](https://github.com/dhis2/analytics/commit/7e8e8155873df7c8450ff1ccbac6423c2c7fe20d))

# [4.3.0](https://github.com/dhis2/analytics/compare/v4.2.0...v4.3.0) (2020-02-26)


### Features

* show filter text in an additional title row ([#327](https://github.com/dhis2/analytics/issues/327)) [skip ci] ([257e32f](https://github.com/dhis2/analytics/commit/257e32fe5e2f0839acf18ceb9ed30e7ceedf9392))
* support row and column percentage number types ([#326](https://github.com/dhis2/analytics/issues/326)) [skip ci] ([542d784](https://github.com/dhis2/analytics/commit/542d784f11017dad3d29c86c08fefe9bcb396688))
* support style options, use ellipses for text overflow ([#328](https://github.com/dhis2/analytics/issues/328)) ([c920044](https://github.com/dhis2/analytics/commit/c920044027ad7260899abcb8b2c321af62993b2b))

# [4.2.0](https://github.com/dhis2/analytics/compare/v4.1.5...v4.2.0) (2020-02-26)


### Features

* support by-dx legends, non-sum aggtypes, sortable columns, and ou hierarchies ([#318](https://github.com/dhis2/analytics/issues/318)) ([2bddbf3](https://github.com/dhis2/analytics/commit/2bddbf327cca96e66d586076cf90717e04cddab5))

## [4.1.5](https://github.com/dhis2/analytics/compare/v4.1.4...v4.1.5) (2020-02-26)


### Bug Fixes

* dimensions panel style prop ([#316](https://github.com/dhis2/analytics/issues/316)) ([46a4b3a](https://github.com/dhis2/analytics/commit/46a4b3a6c8ab0798494d53f4a474889130a03253))

## [4.1.4](https://github.com/dhis2/analytics/compare/v4.1.3...v4.1.4) (2020-02-25)


### Bug Fixes

* issue with range not matching selected value ([#321](https://github.com/dhis2/analytics/issues/321)) ([70b59e7](https://github.com/dhis2/analytics/commit/70b59e72287f58395ea7ca3005a9fb548650f84d))

## [4.1.3](https://github.com/dhis2/analytics/compare/v4.1.2...v4.1.3) (2020-02-25)


### Bug Fixes

* single value legend (DHIS2-8348) ([#320](https://github.com/dhis2/analytics/issues/320)) ([63c4eac](https://github.com/dhis2/analytics/commit/63c4eac9a4bf5157b85e6839dfebfd0ddae9c4b4))

## [4.1.2](https://github.com/dhis2/analytics/compare/v4.1.1...v4.1.2) (2020-02-24)


### Bug Fixes

* loading spinner in ou dialog DHIS2-8360 ([#319](https://github.com/dhis2/analytics/issues/319)) ([fdcdb52](https://github.com/dhis2/analytics/commit/fdcdb52b07dc2d8cc063f9298982a084db58bfc4))

## [4.1.1](https://github.com/dhis2/analytics/compare/v4.1.0...v4.1.1) (2020-02-24)


### Bug Fixes

* legends for gauge ([#315](https://github.com/dhis2/analytics/issues/315)) ([23e086f](https://github.com/dhis2/analytics/commit/23e086f8a5739bd7c285f8f0a362278ccc377f34))

# [4.1.0](https://github.com/dhis2/analytics/compare/v4.0.2...v4.1.0) (2020-02-20)


### Features

* support fixed legends and fix floating-point totals bug ([#310](https://github.com/dhis2/analytics/issues/310)) ([4f8fe54](https://github.com/dhis2/analytics/commit/4f8fe5497650c8e883d77f026ba0219608f52d95))

## [4.0.2](https://github.com/dhis2/analytics/compare/v4.0.1...v4.0.2) (2020-02-18)


### Bug Fixes

* upgrade period selector to remove lib mismatch ([#312](https://github.com/dhis2/analytics/issues/312)) ([ca8d418](https://github.com/dhis2/analytics/commit/ca8d418d7562c5d52c3723c91ffcc729ced7fcd0))

## [4.0.1](https://github.com/dhis2/analytics/compare/v4.0.0...v4.0.1) (2020-02-18)


### Bug Fixes

* add some basic info to the README ([#309](https://github.com/dhis2/analytics/issues/309)) ([9d62114](https://github.com/dhis2/analytics/commit/9d62114b51b08d3051469dfeb7663272ba8b3c99))

# [4.0.0](https://github.com/dhis2/analytics/compare/v3.3.3...v4.0.0) (2020-02-18)


### Bug Fixes

* axisItemHandler to pass new props ([#294](https://github.com/dhis2/analytics/issues/294)) ([c12b9b0](https://github.com/dhis2/analytics/commit/c12b9b0ae0e09495146d981984d55b9b9531121e))


### BREAKING CHANGES

* axisItemHandler requires an object with 5 props instead of 3 regular props

## [3.3.3](https://github.com/dhis2/analytics/compare/v3.3.2...v3.3.3) (2020-02-14)


### Bug Fixes

* correct string number parsing and rendering ([#304](https://github.com/dhis2/analytics/issues/304)) ([8b16c39](https://github.com/dhis2/analytics/commit/8b16c39091d212031b3422943b8eb05b6427ccbb))

## [3.3.2](https://github.com/dhis2/analytics/compare/v3.3.1...v3.3.2) (2020-02-14)


### Bug Fixes

* lock icon horizontal alignment ([#305](https://github.com/dhis2/analytics/issues/305)) ([e9cf3a6](https://github.com/dhis2/analytics/commit/e9cf3a68a9174e639eeaff2367d44689609856c7))

## [3.3.1](https://github.com/dhis2/analytics/compare/v3.3.0...v3.3.1) (2020-02-13)


### Bug Fixes

* weird pie chart graphics for selections with no data (DHIS2-8302) ([#303](https://github.com/dhis2/analytics/issues/303)) ([278f3aa](https://github.com/dhis2/analytics/commit/278f3aa25b59bbc1fd541392576686b5bb2fe739))

# [3.3.0](https://github.com/dhis2/analytics/compare/v3.2.0...v3.3.0) (2020-02-12)


### Features

* increase pivot table engine feature coverage ([#279](https://github.com/dhis2/analytics/issues/279)) ([8be0417](https://github.com/dhis2/analytics/commit/8be04170f2ab19b235e3676c2816dc794a0fdd05))

# [3.2.0](https://github.com/dhis2/analytics/compare/v3.1.3...v3.2.0) (2020-02-12)


### Features

* gauge plot lines and range values ([#288](https://github.com/dhis2/analytics/issues/288)) ([507d969](https://github.com/dhis2/analytics/commit/507d9698e39b3aea80e34f5c9ddcf08681b3fb9b))

## [3.1.3](https://github.com/dhis2/analytics/compare/v3.1.2...v3.1.3) (2020-02-07)


### Bug Fixes

* dynamic axis names based on vis type ([#284](https://github.com/dhis2/analytics/issues/284)) ([070a661](https://github.com/dhis2/analytics/commit/070a661a25e2b7cd43c97f2b227ee1605d9bd481))

## [3.1.2](https://github.com/dhis2/analytics/compare/v3.1.1...v3.1.2) (2020-02-07)


### Bug Fixes

* only run empty check after all values have been added ([#285](https://github.com/dhis2/analytics/issues/285)) ([6ee424d](https://github.com/dhis2/analytics/commit/6ee424d1d143eaa492e0bede989a0955e8eea11e))

## [3.1.1](https://github.com/dhis2/analytics/compare/v3.1.0...v3.1.1) (2020-02-04)


### Bug Fixes

* various ui glitches ([#274](https://github.com/dhis2/analytics/issues/274)) ([9a63e72](https://github.com/dhis2/analytics/commit/9a63e72f4137f4bc6219b07897d1c1e6c7ab99c3))

# [3.1.0](https://github.com/dhis2/analytics/compare/v3.0.1...v3.1.0) (2020-01-31)


### Features

* add PivotTable component and PivotTableEngine utility ([#255](https://github.com/dhis2/analytics/issues/255)) ([0f4315c](https://github.com/dhis2/analytics/commit/0f4315cd7e5481e40f0cb7c2a57524644f7f27de)), closes [#264](https://github.com/dhis2/analytics/issues/264)

## [3.0.1](https://github.com/dhis2/analytics/compare/v3.0.0...v3.0.1) (2020-01-30)


### Bug Fixes

* dimensions panel redesign ([#269](https://github.com/dhis2/analytics/issues/269)) ([0217776](https://github.com/dhis2/analytics/commit/0217776bf0bd9dc89bb5278f81ab3148ad93e8a9))

# [3.0.0](https://github.com/dhis2/analytics/compare/v2.9.0...v3.0.0) (2020-01-29)


### Bug Fixes

* fixed and dynamic dimensions ([#262](https://github.com/dhis2/analytics/issues/262)) ([abc32c0](https://github.com/dhis2/analytics/commit/abc32c08fca3cf1573b36b7a82155175cc423f3b))


### BREAKING CHANGES

* everything related to fixed dimensions has been renamed to predefined dimensions

# [2.9.0](https://github.com/dhis2/analytics/compare/v2.8.6...v2.9.0) (2020-01-29)


### Features

* leave it to parent component to apply dnd features to dimension item ([#261](https://github.com/dhis2/analytics/issues/261)) ([ff94158](https://github.com/dhis2/analytics/commit/ff9415879303c09b424f8976eaeb2210fbe17461))

## [2.8.6](https://github.com/dhis2/analytics/compare/v2.8.5...v2.8.6) (2020-01-28)


### Bug Fixes

* add pivot table layout type ([#263](https://github.com/dhis2/analytics/issues/263)) ([585ef88](https://github.com/dhis2/analytics/commit/585ef8858f58e877bf0e12dbb9211609657e5e44))

## [2.8.5](https://github.com/dhis2/analytics/compare/v2.8.4...v2.8.5) (2020-01-24)


### Bug Fixes

* helpers for full axis, locked dimension, dimension can be added to axis ([#253](https://github.com/dhis2/analytics/issues/253)) ([2d6b68f](https://github.com/dhis2/analytics/commit/2d6b68f799db597e717a5206541cb10eba2ae865))

## [2.8.4](https://github.com/dhis2/analytics/compare/v2.8.3...v2.8.4) (2020-01-23)


### Bug Fixes

* added icons for vis types ([#254](https://github.com/dhis2/analytics/issues/254)) ([8635ed4](https://github.com/dhis2/analytics/commit/8635ed426f0f33c2450aa19ff08cf5d1d89d7cbf))

## [2.8.3](https://github.com/dhis2/analytics/compare/v2.8.2...v2.8.3) (2020-01-21)


### Bug Fixes

* long dim names (DHIS2-7932, DHIS2-7787) ([#246](https://github.com/dhis2/analytics/issues/246)) ([a343f5f](https://github.com/dhis2/analytics/commit/a343f5f90d4476fe708a7099f00cdebd4784ea0a))

## [2.8.2](https://github.com/dhis2/analytics/compare/v2.8.1...v2.8.2) (2020-01-16)


### Bug Fixes

* use optimizeForSpeed mode for styled-jsx ([#229](https://github.com/dhis2/analytics/issues/229)) ([1743598](https://github.com/dhis2/analytics/commit/17435982d05821d4a93e8ef9d7e2023f36ef31af))

## [2.8.1](https://github.com/dhis2/analytics/compare/v2.8.0...v2.8.1) (2020-01-14)


### Bug Fixes

* ui glitch ([#222](https://github.com/dhis2/analytics/issues/222)) ([4acbc8c](https://github.com/dhis2/analytics/commit/4acbc8c6a61c000c434943f3b4750468ed16d681))

# [2.8.0](https://github.com/dhis2/analytics/compare/v2.7.3...v2.8.0) (2020-01-14)


### Features

* assigned categories DHIS2-7701 ([#189](https://github.com/dhis2/analytics/issues/189)) ([5aeac4f](https://github.com/dhis2/analytics/commit/5aeac4f209de91ecf47e8e36d419152deed5d83e))

## [2.7.3](https://github.com/dhis2/analytics/compare/v2.7.2...v2.7.3) (2020-01-13)


### Bug Fixes

* ui glitch for data elements ([#211](https://github.com/dhis2/analytics/issues/211)) ([ef3ac59](https://github.com/dhis2/analytics/commit/ef3ac59a018d36d36eb1455f4e0021cee205f49b))

## [2.7.2](https://github.com/dhis2/analytics/compare/v2.7.1...v2.7.2) (2020-01-09)


### Bug Fixes

* update seriesItems to match backend ([#194](https://github.com/dhis2/analytics/issues/194)) ([b72e96f](https://github.com/dhis2/analytics/commit/b72e96ff877849f5b181bb8dd0c73fdaf5e032dc))

## [2.7.1](https://github.com/dhis2/analytics/compare/v2.7.0...v2.7.1) (2019-12-19)


### Bug Fixes

* export apiFetchRecommendedIds ([#185](https://github.com/dhis2/analytics/issues/185)) ([b1c373e](https://github.com/dhis2/analytics/commit/b1c373e7d9722f16943417f84b1d7de918a694bc))

# [2.7.0](https://github.com/dhis2/analytics/compare/v2.6.20...v2.7.0) (2019-12-17)


### Features

* always show dual axis DHIS2-8009 ([#184](https://github.com/dhis2/analytics/issues/184)) ([ff2ab52](https://github.com/dhis2/analytics/commit/ff2ab52dd654a3bd685a7b8340e370ba1eaba313))

## [2.6.20](https://github.com/dhis2/analytics/compare/v2.6.19...v2.6.20) (2019-12-12)


### Bug Fixes

* cli-style commit hooks ([#183](https://github.com/dhis2/analytics/issues/183)) ([a784e42](https://github.com/dhis2/analytics/commit/a784e426762734dcae61f9ca9bc6e4ea61eafd24))

## [2.6.19](https://github.com/dhis2/analytics/compare/v2.6.18...v2.6.19) (2019-12-11)


### Bug Fixes

* use latest version for d2-ui deps ([#181](https://github.com/dhis2/analytics/issues/181)) ([8b96776](https://github.com/dhis2/analytics/commit/8b96776757703ca67fe12e60991e8761d5d07a1c))

## [2.6.18](https://github.com/dhis2/analytics/compare/v2.6.17...v2.6.18) (2019-12-11)


### Bug Fixes

* use latest version for d2-ui deps and ui-core ([#180](https://github.com/dhis2/analytics/issues/180)) ([01ff3b9](https://github.com/dhis2/analytics/commit/01ff3b9fdb272d0a4cd9270aa83936a957155a23))

## [2.6.17](https://github.com/dhis2/analytics/compare/v2.6.16...v2.6.17) (2019-12-10)


### Bug Fixes

* unimported code ([#179](https://github.com/dhis2/analytics/issues/179)) ([0c2d72d](https://github.com/dhis2/analytics/commit/0c2d72d3ed840b0ab8d45ceb24d91b5667a2a9e7))

## [2.6.16](https://github.com/dhis2/analytics/compare/v2.6.15...v2.6.16) (2019-12-05)


### Bug Fixes

* rules allowed dimensions bug ([#173](https://github.com/dhis2/analytics/issues/173)) ([6240e9a](https://github.com/dhis2/analytics/commit/6240e9a6f8ff14b748e8c728845759b72edb3861))

## [2.6.15](https://github.com/dhis2/analytics/compare/v2.6.14...v2.6.15) (2019-12-05)


### Bug Fixes

* rules tests ([#172](https://github.com/dhis2/analytics/issues/172)) ([9290cd6](https://github.com/dhis2/analytics/commit/9290cd6b2e4cf76c8489cb341238c9cdbd0ba91e))

## [2.6.14](https://github.com/dhis2/analytics/compare/v2.6.13...v2.6.14) (2019-12-03)


### Bug Fixes

* fix Dimension Panel styles after ui-core update ([#171](https://github.com/dhis2/analytics/issues/171)) ([100d0d0](https://github.com/dhis2/analytics/commit/100d0d0cff456202a563c912075baac3633597dd))

## [2.6.13](https://github.com/dhis2/analytics/compare/v2.6.12...v2.6.13) (2019-12-02)


### Bug Fixes

* missing imports ([#170](https://github.com/dhis2/analytics/issues/170)) ([6d41da7](https://github.com/dhis2/analytics/commit/6d41da76c30616d8231a1d14102e57cc994c06f7))

## [2.6.12](https://github.com/dhis2/analytics/compare/v2.6.11...v2.6.12) (2019-11-28)


### Bug Fixes

* rules structure ([#161](https://github.com/dhis2/analytics/issues/161)) ([907d8ee](https://github.com/dhis2/analytics/commit/907d8ee363d42db3a6c3b72dff5df03309314d6c))

## [2.6.11](https://github.com/dhis2/analytics/compare/v2.6.10...v2.6.11) (2019-11-21)


### Bug Fixes

* ui glitch for data dim groups DHIS2-7907 ([#156](https://github.com/dhis2/analytics/issues/156)) ([c5a1b30](https://github.com/dhis2/analytics/commit/c5a1b30355bbc08961b2cbe05a2912d0245988f2))

## [2.6.10](https://github.com/dhis2/analytics/compare/v2.6.9...v2.6.10) (2019-11-21)


### Bug Fixes

* add support for PT vis type ([#143](https://github.com/dhis2/analytics/issues/143)) ([abc3ca2](https://github.com/dhis2/analytics/commit/abc3ca2bd1bd3003b1a0ca10b18abb05a9ed47b2))

## [2.6.9](https://github.com/dhis2/analytics/compare/v2.6.8...v2.6.9) (2019-11-21)


### Bug Fixes

* rules dim handling ([#155](https://github.com/dhis2/analytics/issues/155)) ([b095805](https://github.com/dhis2/analytics/commit/b0958053c75f4bf1f909655946b97a5508d84141))

## [2.6.8](https://github.com/dhis2/analytics/compare/v2.6.7...v2.6.8) (2019-11-20)


### Bug Fixes

* use get axis name fn ([#154](https://github.com/dhis2/analytics/issues/154)) ([e56d1c7](https://github.com/dhis2/analytics/commit/e56d1c73c76f4c983df75d63fa89ca172b3bf563))

## [2.6.7](https://github.com/dhis2/analytics/compare/v2.6.6...v2.6.7) (2019-11-20)


### Bug Fixes

* rename axis name to axis id ([#153](https://github.com/dhis2/analytics/issues/153)) ([11d4786](https://github.com/dhis2/analytics/commit/11d47862dc9fc20f6ea33ed0ffba18d3c0261e1d))

## [2.6.6](https://github.com/dhis2/analytics/compare/v2.6.5...v2.6.6) (2019-11-20)


### Bug Fixes

* added a rule for locked dimensions ([#152](https://github.com/dhis2/analytics/issues/152)) ([5c2c405](https://github.com/dhis2/analytics/commit/5c2c4053c16c42518309ef552ff89e8be10c0a3b))

## [2.6.5](https://github.com/dhis2/analytics/compare/v2.6.4...v2.6.5) (2019-11-20)


### Bug Fixes

* clean up layout fns ([#151](https://github.com/dhis2/analytics/issues/151)) ([72a24f7](https://github.com/dhis2/analytics/commit/72a24f78a8c464d5c2970bf18ecc4af309b8567d))

## [2.6.4](https://github.com/dhis2/analytics/compare/v2.6.3...v2.6.4) (2019-11-19)


### Bug Fixes

* fix function name typo ([#150](https://github.com/dhis2/analytics/issues/150)) ([53c7967](https://github.com/dhis2/analytics/commit/53c796736c0840e544c722f516b981371dac80bb))

## [2.6.3](https://github.com/dhis2/analytics/compare/v2.6.2...v2.6.3) (2019-11-18)


### Bug Fixes

* use max items rule ([#149](https://github.com/dhis2/analytics/issues/149)) ([fac8585](https://github.com/dhis2/analytics/commit/fac85855218053962c71264cddc343c84a3690dc))

## [2.6.2](https://github.com/dhis2/analytics/compare/v2.6.1...v2.6.2) (2019-11-15)


### Bug Fixes

* changed incorrect prop types and import ([#147](https://github.com/dhis2/analytics/issues/147)) ([c1ec7dc](https://github.com/dhis2/analytics/commit/c1ec7dcb2fa98c148df9fedbb0c4334f5b6b3c33))

## [2.6.1](https://github.com/dhis2/analytics/compare/v2.6.0...v2.6.1) (2019-11-15)


### Bug Fixes

* map is not a vis type ([#146](https://github.com/dhis2/analytics/issues/146)) ([23f6a72](https://github.com/dhis2/analytics/commit/23f6a72387930532975d102360abffc62973a1c3))

# [2.6.0](https://github.com/dhis2/analytics/compare/v2.5.2...v2.6.0) (2019-11-14)


### Features

* disallowed dims rule ([#144](https://github.com/dhis2/analytics/issues/144)) ([0789d7a](https://github.com/dhis2/analytics/commit/0789d7a06046a6694c4498b9726d22d792dc90c8))

## [2.5.2](https://github.com/dhis2/analytics/compare/v2.5.1...v2.5.2) (2019-11-12)


### Bug Fixes

* use shared vis types ([#142](https://github.com/dhis2/analytics/issues/142)) ([dbadcbf](https://github.com/dhis2/analytics/commit/dbadcbf02750dbb22f75770cb20c5878a3950e3c))

## [2.5.1](https://github.com/dhis2/analytics/compare/v2.5.0...v2.5.1) (2019-11-11)


### Bug Fixes

* added comment to axis label ([#141](https://github.com/dhis2/analytics/issues/141)) ([f786fc9](https://github.com/dhis2/analytics/commit/f786fc985b30980755a4647d5fea0e0b06f48d66))

# [2.5.0](https://github.com/dhis2/analytics/compare/v2.4.5...v2.5.0) (2019-11-04)


### Features

* add layout rules and helpers ([#130](https://github.com/dhis2/analytics/issues/130)) ([99b0b6c](https://github.com/dhis2/analytics/commit/99b0b6c4f274526557dceca1f058c982595b5f29))

## [2.4.5](https://github.com/dhis2/analytics/compare/v2.4.4...v2.4.5) (2019-10-10)


### Bug Fixes

* tooltip on pie show correct serie info ([#118](https://github.com/dhis2/analytics/issues/118)) ([e7bcdb9](https://github.com/dhis2/analytics/commit/e7bcdb98167e276e746a4c0cdd7c44fe50beec6f))

## [2.4.4](https://github.com/dhis2/analytics/compare/v2.4.3...v2.4.4) (2019-10-04)


### Bug Fixes

* pass all ou roots to d2-ui OrgUnitSelector ([#111](https://github.com/dhis2/analytics/issues/111)) ([b2c86fd](https://github.com/dhis2/analytics/commit/b2c86fd))

## [2.4.3](https://github.com/dhis2/analytics/compare/v2.4.2...v2.4.3) (2019-10-01)


### Bug Fixes

* small style adjustments for SV ([#109](https://github.com/dhis2/analytics/issues/109)) ([aa69320](https://github.com/dhis2/analytics/commit/aa69320))

## [2.4.2](https://github.com/dhis2/analytics/compare/v2.4.1...v2.4.2) (2019-09-26)


### Bug Fixes

* avoid value overlapping title/subtitle in dashboard ([#105](https://github.com/dhis2/analytics/issues/105)) ([04b6c21](https://github.com/dhis2/analytics/commit/04b6c21))

## [2.4.1](https://github.com/dhis2/analytics/compare/v2.4.0...v2.4.1) (2019-09-24)


### Bug Fixes

* improved SV styling for dashboard ([#104](https://github.com/dhis2/analytics/issues/104)) ([74bed67](https://github.com/dhis2/analytics/commit/74bed67))

# [2.4.0](https://github.com/dhis2/analytics/compare/v2.3.10...v2.4.0) (2019-09-23)


### Features

* add layoutGetDimensionItems function ([#80](https://github.com/dhis2/analytics/issues/80)) ([898ea8c](https://github.com/dhis2/analytics/commit/898ea8c))

## [2.3.10](https://github.com/dhis2/analytics/compare/v2.3.9...v2.3.10) (2019-09-23)


### Bug Fixes

* expand user org unit names and keep relative period names in title/subtitle ([#84](https://github.com/dhis2/analytics/issues/84)) ([ca736b3](https://github.com/dhis2/analytics/commit/ca736b3))

## [2.3.9](https://github.com/dhis2/analytics/compare/v2.3.8...v2.3.9) (2019-09-19)


### Bug Fixes

* fix for Edge and scale ratio calculation ([#100](https://github.com/dhis2/analytics/issues/100)) ([cd682de](https://github.com/dhis2/analytics/commit/cd682de))

## [2.3.8](https://github.com/dhis2/analytics/compare/v2.3.7...v2.3.8) (2019-09-18)


### Bug Fixes

* SV value centering in Firefox/Safari ([#99](https://github.com/dhis2/analytics/issues/99)) ([684aa79](https://github.com/dhis2/analytics/commit/684aa79))

## [2.3.7](https://github.com/dhis2/analytics/compare/v2.3.6...v2.3.7) (2019-09-17)


### Bug Fixes

* reduce white space and fix resize issues ([#94](https://github.com/dhis2/analytics/issues/94)) ([923782b](https://github.com/dhis2/analytics/commit/923782b))

## [2.3.6](https://github.com/dhis2/analytics/compare/v2.3.5...v2.3.6) (2019-09-11)


### Bug Fixes

* attempt to fix some resize/scaling issues in SV ([#89](https://github.com/dhis2/analytics/issues/89)) ([1557cb2](https://github.com/dhis2/analytics/commit/1557cb2))

## [2.3.5](https://github.com/dhis2/analytics/compare/v2.3.4...v2.3.5) (2019-09-02)


### Bug Fixes

* download for Single Value visualization ([#85](https://github.com/dhis2/analytics/issues/85)) ([a5bac2c](https://github.com/dhis2/analytics/commit/a5bac2c))

## [2.3.4](https://github.com/dhis2/analytics/compare/v2.3.3...v2.3.4) (2019-08-20)


### Bug Fixes

* add function to replace a dimension in the layout ([#79](https://github.com/dhis2/analytics/issues/79)) ([86beb09](https://github.com/dhis2/analytics/commit/86beb09))

## [2.3.3](https://github.com/dhis2/analytics/compare/v2.3.2...v2.3.3) (2019-08-20)


### Bug Fixes

* summarize ou level and groups in filter title ([#45](https://github.com/dhis2/analytics/issues/45)) ([7db57d9](https://github.com/dhis2/analytics/commit/7db57d9))

## [2.3.2](https://github.com/dhis2/analytics/compare/v2.3.1...v2.3.2) (2019-08-12)


### Bug Fixes

* remove padding around DimensionPanel ([#73](https://github.com/dhis2/analytics/issues/73)) ([2a832af](https://github.com/dhis2/analytics/commit/2a832af))

## [2.3.1](https://github.com/dhis2/analytics/compare/v2.3.0...v2.3.1) (2019-08-08)


### Bug Fixes

* show "No data" instead of undefined when no data is returned ([#72](https://github.com/dhis2/analytics/issues/72)) ([f23a752](https://github.com/dhis2/analytics/commit/f23a752))

# [2.3.0](https://github.com/dhis2/analytics/compare/v2.2.1...v2.3.0) (2019-08-07)


### Features

* empty commit to trigger publishing ([0bd722c](https://github.com/dhis2/analytics/commit/0bd722c))

## [2.2.1](https://github.com/dhis2/analytics/compare/v2.2.0...v2.2.1) (2019-07-30)


### Bug Fixes

* Single value title should only include the first data item ([#51](https://github.com/dhis2/analytics/issues/51)) ([6d330a1](https://github.com/dhis2/analytics/commit/6d330a1))

# [2.2.0](https://github.com/dhis2/analytics/compare/v2.1.3...v2.2.0) (2019-07-08)


### Features

* active/inactive styling for dimension items ([#30](https://github.com/dhis2/analytics/issues/30)) ([56534ff](https://github.com/dhis2/analytics/commit/56534ff))

## [2.1.3](https://github.com/dhis2/analytics/compare/v2.1.2...v2.1.3) (2019-07-01)


### Bug Fixes

* bump @babel/preset-env from 7.4.3 to 7.4.5 ([#44](https://github.com/dhis2/analytics/issues/44)) ([908ebb9](https://github.com/dhis2/analytics/commit/908ebb9))

## [2.1.2](https://github.com/dhis2/analytics/compare/v2.1.1...v2.1.2) (2019-06-27)


### Bug Fixes

* apply d2-style ([#35](https://github.com/dhis2/analytics/issues/35)) ([c870cf1](https://github.com/dhis2/analytics/commit/c870cf1))

## [2.1.1](https://github.com/dhis2/analytics/compare/v2.1.0...v2.1.1) (2019-06-27)


### Bug Fixes

* remove console log ([#34](https://github.com/dhis2/analytics/issues/34)) ([271feb5](https://github.com/dhis2/analytics/commit/271feb5))

# [2.1.0](https://github.com/dhis2/analytics/compare/v2.0.0...v2.1.0) (2019-06-26)


### Features

* **visualizations:** move d2-charts-api to visualizations ([#32](https://github.com/dhis2/analytics/issues/32)) ([fd05e33](https://github.com/dhis2/analytics/commit/fd05e33))

# [2.0.0](https://github.com/dhis2/analytics/compare/v1.0.5...v2.0.0) (2019-06-25)


### Features

* export orgUnitId functions for detecting and creating org unit level and group ids ([#29](https://github.com/dhis2/analytics/issues/29)) ([bda28ba](https://github.com/dhis2/analytics/commit/bda28ba))


### BREAKING CHANGES

* several functions that were not necessary have been removed, and the name of the export has been changed.

## [1.0.5](https://github.com/dhis2/d2-ui-analytics/compare/v1.0.4...v1.0.5) (2019-05-29)


### Bug Fixes

* upgrade d2-ui dependency for biweekly support ([#28](https://github.com/dhis2/d2-ui-analytics/issues/28)) ([3f920b1](https://github.com/dhis2/d2-ui-analytics/commit/3f920b1))

## [1.0.4](https://github.com/dhis2/d2-ui-analytics/compare/v1.0.3...v1.0.4) (2019-05-22)


### Bug Fixes

* **layout module:** move/add functions, constants and tests from DV app ([#25](https://github.com/dhis2/d2-ui-analytics/issues/25)) ([7c8658f](https://github.com/dhis2/d2-ui-analytics/commit/7c8658f))

## [1.0.3](https://github.com/dhis2/d2-ui-analytics/compare/v1.0.2...v1.0.3) (2019-05-07)


### Bug Fixes

* **style:** remove outline on dimension panel list ([#24](https://github.com/dhis2/d2-ui-analytics/issues/24)) ([383a447](https://github.com/dhis2/d2-ui-analytics/commit/383a447))

## [1.0.2](https://github.com/dhis2/d2-ui-analytics/compare/v1.0.1...v1.0.2) (2019-04-26)


### Bug Fixes

* org unit dimension property names and event handling ([#23](https://github.com/dhis2/d2-ui-analytics/issues/23)) ([c1a7341](https://github.com/dhis2/d2-ui-analytics/commit/c1a7341))

## [1.0.1](https://github.com/dhis2/d2-ui-analytics/compare/v1.0.0...v1.0.1) (2019-04-25)


### Bug Fixes

* upgrade PeriodDimension to period-selector 5.3.10 ([#22](https://github.com/dhis2/d2-ui-analytics/issues/22)) ([20e1a56](https://github.com/dhis2/d2-ui-analytics/commit/20e1a56))

# [1.0.0](https://github.com/dhis2/d2-ui-analytics/compare/v0.0.20...v1.0.0) (2019-04-25)


### Bug Fixes

* ItemSelector - name functions and properties consistently ([#21](https://github.com/dhis2/d2-ui-analytics/issues/21)) ([bb946cf](https://github.com/dhis2/d2-ui-analytics/commit/bb946cf))


### BREAKING CHANGES

* property names of returned objects have changed to better reflect their content.

Changes include:

name functions consitently
name returned properties according to their content

## [0.0.20](https://github.com/dhis2/d2-ui-analytics/compare/v0.0.19...v0.0.20) (2019-04-25)


### Bug Fixes

* adjust item selector arrow button styles when being acted on ([#19](https://github.com/dhis2/d2-ui-analytics/issues/19)) ([c6ba238](https://github.com/dhis2/d2-ui-analytics/commit/c6ba238))

## [0.0.19](https://github.com/dhis2/d2-ui-analytics/compare/v0.0.18...v0.0.19) (2019-04-24)


### Bug Fixes

* period-selector multidrag and scrollbar fixes ([#18](https://github.com/dhis2/d2-ui-analytics/issues/18)) ([be18ede](https://github.com/dhis2/d2-ui-analytics/commit/be18ede))

## [0.0.18](https://github.com/dhis2/d2-ui-analytics/compare/v0.0.17...v0.0.18) (2019-04-23)


### Bug Fixes

* adjustments to heights and positions in ItemSelector ([#17](https://github.com/dhis2/d2-ui-analytics/issues/17)) ([1edfdac](https://github.com/dhis2/d2-ui-analytics/commit/1edfdac))

## [0.0.17](https://github.com/dhis2/d2-ui-analytics/compare/v0.0.16...v0.0.17) (2019-04-23)


### Bug Fixes

* **api:** fetch also dataDimensionType for dimensions ([#16](https://github.com/dhis2/d2-ui-analytics/issues/16)) ([b3ca5bc](https://github.com/dhis2/d2-ui-analytics/commit/b3ca5bc))

## [0.0.16](https://github.com/dhis2/d2-ui-analytics/compare/v0.0.15...v0.0.16) (2019-04-23)


### Bug Fixes

* determine the unselected items based on selected list ([#13](https://github.com/dhis2/d2-ui-analytics/issues/13)) ([9e14e12](https://github.com/dhis2/d2-ui-analytics/commit/9e14e12))

## [0.0.15](https://github.com/dhis2/d2-ui-analytics/compare/v0.0.14...v0.0.15) (2019-04-23)


### Bug Fixes

* set overflow to auto to only show scrollbar when needed([#15](https://github.com/dhis2/d2-ui-analytics/issues/15)) ([2d2f1c2](https://github.com/dhis2/d2-ui-analytics/commit/2d2f1c2))

## [0.0.14](https://github.com/dhis2/d2-ui-analytics/compare/v0.0.13...v0.0.14) (2019-04-15)


### Bug Fixes

* **recommended-icon:** pointer cursor ([#11](https://github.com/dhis2/d2-ui-analytics/issues/11)) ([ad7a622](https://github.com/dhis2/d2-ui-analytics/commit/ad7a622))

## [0.0.13](https://github.com/dhis2/d2-ui-analytics/compare/v0.0.12...v0.0.13) (2019-04-15)


### Bug Fixes

* sort correctly when selecting multiple items ([#10](https://github.com/dhis2/d2-ui-analytics/issues/10)) ([cc7e25c](https://github.com/dhis2/d2-ui-analytics/commit/cc7e25c))

## [0.0.12](https://github.com/dhis2/d2-ui-analytics/compare/v0.0.11...v0.0.12) (2019-04-12)


### Bug Fixes

* fix dragging error in ItemSelector and add tests ([#8](https://github.com/dhis2/d2-ui-analytics/issues/8)) ([62a8c82](https://github.com/dhis2/d2-ui-analytics/commit/62a8c82))

## [0.0.11](https://github.com/dhis2/d2-ui-analytics/compare/v0.0.10...v0.0.11) (2019-04-11)


### Bug Fixes

* **config:** need to transpile regeneratorRuntime ([#7](https://github.com/dhis2/d2-ui-analytics/issues/7)) ([ea20e35](https://github.com/dhis2/d2-ui-analytics/commit/ea20e35))

## [0.0.10](https://github.com/dhis2/d2-ui-analytics/compare/v0.0.9...v0.0.10) (2019-04-11)


### Bug Fixes

* **ItemSelector:** fix reordering of items in list ([#6](https://github.com/dhis2/d2-ui-analytics/issues/6)) ([42e0e07](https://github.com/dhis2/d2-ui-analytics/commit/42e0e07))

## [0.0.9](https://github.com/dhis2/d2-ui-analytics/compare/v0.0.8...v0.0.9) (2019-04-11)


### Bug Fixes

* **dynamicdimension:** fix typo in Array function name ([#5](https://github.com/dhis2/d2-ui-analytics/issues/5)) ([c0db557](https://github.com/dhis2/d2-ui-analytics/commit/c0db557))
