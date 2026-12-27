# Raw lines of the third probe

Copied by the custodian's script from the files of the runs; only the line ends are changed. The status line at each rest is taken out of its reading.

The false start (`probe-3/false-start/rests-base.log`):

```
place3: locator.boundingBox: Timeout 30000ms exceeded.
```

The status line at each rest, base (`rests-base.log`), head (`rests-head.log`), and the three opens at the head (`running-head.log`):

```
open 1, open: Showing 2000000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom.
open 1, place: Showing all features in view. 1847254 features loaded, including any outside the view.
open 1, outwards: Showing all features in view. 1781894 features loaded, including any outside the view.

open 1, open: Showing 2000000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom.
open 1, place: Showing all features in view. 1847254 features loaded, including any outside the view.
open 1, outwards: Showing all features in view. 1803168 features loaded, including any outside the view.

open 1, open: Showing 2000000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom.
open 1, after-change: Showing all features in view. 1729436 features loaded, including any outside the view.
open 2, open: Showing 2000000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom.
open 2, after-change: Showing all features in view. 1886252 features loaded, including any outside the view.
open 3, open: Showing 2000000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom.
open 3, after-change: Showing all features in view. 1803168 features loaded, including any outside the view.
```

The form of the complete sentence, as the report writes it, with `<n>` for the count:

```
Showing all features in view. <n> features loaded, including any outside the view.
```

The statement in the three opens (`running-head.log`):

```
open 1: after the change: candidate-unplaced-rows-terminal: sh_be8f960d6c32503147c83176971a7a66: CompletedCounted — unread 0, row limit reached false
open 2: after the change: candidate-unplaced-rows-gave-way: sh_56053047df8bab49ecbadb1b6456c7d1: cancelled because a tile is asked for
open 2: after the change: candidate-unplaced-rows-terminal: sh_e06efb9d5f6366c913930fd2b288b34e: CompletedCounted — unread 0, row limit reached false
open 3: after the change: candidate-unplaced-rows-terminal: sh_8b5ba50d9cecf95d842932edfe6c0272: CompletedCounted — unread 0, row limit reached false
```

The two refusals at the base (`rests-base.log`), alike:

```
CONNECTION REFUSAL: {"code":"engine.connections_exhausted","fields":{"capacity":"4","class":"stream"},"message":"refused: this dataset's stream connection capacity (4) is fully leased. The engine refuses rather than queueing; queueing would decide an admission policy that is reserved elsewhere"}
```

The message of the engine's stream thread at the base (`app-rests-base.log`), whose place in the source is left out:

```
Failed to fetch Arrow record batch: INTERRUPT Error: Interrupted!
```
