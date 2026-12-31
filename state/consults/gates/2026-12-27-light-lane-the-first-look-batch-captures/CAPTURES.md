# The first look batch: the captures at its base and at its head

Facts from the project's tester, gathered by the custodian. Nobody judges the look here.

- **Base:** the project's main at `b88cc0939`. **Head:** the two commits of the batch, applied unchanged on that base. Each side was built and run by the project, at a device pixel ratio of 1, with the light and the dark system theme emulated.
- **`base/` and `head/`** hold the same names, but for their first word (`base`, `head-4`). `head/` has three more, the views by the Tab key alone.
- **Two window sizes:** 1366 x 768 and 1280 x 800. In the repository, the files of the second size stand only as a list of names and hashes, in `SECOND-WINDOW-SIZE.md`. The one exception is the view of Export by the Tab key at that size, which shows the case below.

| Name | What it shows |
|---|---|
| `S1` | A fresh start with no file |
| `S2` | A refused open, in Layers |
| `S3` | `100k-happy-path.parquet`, one filter card on and one off, one feature marked, the Inspector on its Layer tab |
| `S4` | S3 with Export open; the class words are in view |
| `S5` | The strip with a refused filter and Dismiss. The map is empty and nothing is selected: the way to this strip reopens a project |
| `S6` | The strip after the source file changed; the app has cleared the map |
| `C-<theme>-<control>-<state>` | One control up close at 1366 x 768: Clear at rest, hovered, held down and focused; the filter's text field and the Colour by list at rest and focused; the disabled Apply of the Style tab; Dismiss at rest |
| `C-<theme>-focus-<control>` | Keyboard focus up close at 1366 x 768: the selected tab "Layer", the disclosure Export, the switch On of a filter card, Dismiss |
| `L-<size>-<theme>-export-low` | Export with keyboard focus, as low in the Inspector as it can stand while whole. The script set the Inspector's scroll position |
| `T-<size>-light-export-by-tab` | Export where 29 presses of the Tab key alone leave it. Head only, light only |
| `boxes-<state>-<size>.json` | The place and size of the map and of each control |

Hover, held down and focus are real states of the pointer and the keyboard, read as true before and after each picture.

## The measurements

- **Boxes:** 276 compared in 12 pairs of files. None moved, none changed its size, none stands on one side alone. The map has the same width and height wherever there is a map. The comparison is in `boxes-base-against-head-4.txt`.
- **Export at its lowest.** At the head the whole frame is painted in all four pictures; its lower line is one pixel, directly under the last row of the letter "p", and covers none of it. At the base the browser's own outline has a lower side of one pixel. In dark that outline is 16/16/16 on 18/18/18, and the tester could not make it out by eye.
- **Export by the Tab key alone.** At 1366 x 768 the whole frame is painted. At 1280 x 800 the top and both sides are, and **the lower line is not**: the button ends at 752.08 and the Inspector's area at 752. Seen once. The base was not read at that place.

## What is not here

An open list of a select, the window's own title bar, any other scale, and the pending controls of a filter card that is off.
