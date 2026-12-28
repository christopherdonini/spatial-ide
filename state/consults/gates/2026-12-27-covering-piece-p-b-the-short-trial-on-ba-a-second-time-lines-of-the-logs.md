# The lines that the report quotes, as the logs hold them

No figure here is a result: both runs are short trials.

The session log of the run at the head (5933 bytes, sha256 84036847358ba11c00a8158184e5004af19b407e3c3edeceacb68200cd287d5e), its lines on the first connection, the plan and the statement:

```
1798414387632 candidate-untiled-terminal initial-untiled-look sh_3343eb91c88884f15b993a45a596a6b2: Completed — 
1798414387633 candidate-first-look-view-planned {xmin:2599850.60462713,ymin:1199199.834307994,xmax:2601389.5003360356,ymax:1200840.0944049114}
1798414393590 candidate-unplaced-rows-cut sh_d17f0382dc7079f21315543ba86bc247: cut at the render budget; the stream is cancelled
1798414400248 candidate-untiled-terminal initial-untiled-look sh_412b8ae7e142948f4ecddb877665988d: Completed — 
1798414400251 candidate-first-look-view-planned {xmin:2599850.60462713,ymin:1199199.834307994,xmax:2601389.5003360356,ymax:1200840.0944049114}
1798414406150 candidate-unplaced-rows-cut sh_b8572124ba1ea901d33d00513f7e35f8: cut at the render budget; the stream is cancelled
1798414413080 candidate-untiled-terminal initial-untiled-look sh_d338c249d081f72bed7f936bb84d224c: Completed — 
1798414413080 candidate-first-look-view-planned {xmin:2599850.60462713,ymin:1199199.834307994,xmax:2601389.5003360356,ymax:1200840.0944049114}
1798414418593 candidate-unplaced-rows-cut sh_b57aa4880072e5b1d5b5e7fcb6c2f27b: cut at the render budget; the stream is cancelled
```

The run at the head, its lines at rest:

```
Q2 open to the sentence at rest trial 0 (warm-up): 10744.4ms; status "Showing 19097 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling has finished for this view — the render budget is full; pan or zoom to see other areas."
Q2 open to the sentence at rest trial 1: 9286.5ms; status "Showing 19097 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling has finished for this view — the render budget is full; pan or zoom to see other areas."
Q2 open to the sentence at rest trial 2: 9301.3ms; status "Showing 19097 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling has finished for this view — the render budget is full; pan or zoom to see other areas."
```

The earlier short trial at the base, its lines at rest:

```
Q2 open to the sentence at rest trial 0 (warm-up): 5742.2ms; status "Showing all features in view. 10000 features loaded, including any outside the view."
Q2 open to the sentence at rest trial 1: 5774.9ms; status "Showing all features in view. 10000 features loaded, including any outside the view."
Q2 open to the sentence at rest trial 2: 4864.5ms; status "Showing all features in view. 10000 features loaded, including any outside the view."
```
