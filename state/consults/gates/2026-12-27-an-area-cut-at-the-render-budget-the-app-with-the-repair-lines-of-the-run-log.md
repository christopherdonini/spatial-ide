# Lines of the run log that the tester's report quotes

*Cut by the custodian's script from h-10-run.log (158332 bytes, sha256 43b9486e96a7fa12f1eec746e124736d952091d0f4a0cd267ae1c06d05486cd9), which stays in the run's folder. For each quotation of `state/consults/gates/2026-12-27-an-area-cut-at-the-render-budget-the-app-with-the-repair-tester-report.md` it takes the first line of the log that holds it, whole, in the log's order.*

````text
RUN|launched=true
STEP|mid|a00-open|settled by quiet|line="Showing all features in view. 10960 features loaded, including any outside the view."
STEP|mid|a01-out|settled by quiet|line="Showing all features in view. 11920 features loaded, including any outside the view."
STEP|mid|a02-out|settled by quiet|line="Showing all features in view. 17616 features loaded, including any outside the view."
STEP|mid|a03-out|settled by quiet|line="Showing 19080 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."
STEP|mid|b2-in|settled by quiet|line="Filling has finished for this view — some areas were not loaded; pan or zoom to load them."
STEP|mid|b2-in|requests by tile since the step before={"9:7":1}|vertices held=1948185|map white=no (drawn pixels of the whole canvas=45.1%)
STEP|mid|b2-in|BUDGET 1|protectedSum=1733126|lookVertices=1047351|totalResidentVertices=1999950|fits=true|requests traced since the line before=[]
STEP|mid|b3-in|settled by quiet|line="Showing all features in view. 18578 features loaded, including any outside the view."
STEP|mid-again-e|e3-small-pan|tiles in view=49 whole=37 cut=1 never asked=11 let go=0|asked this step=[]|let go this step=[]|first look rows=10000
E|mid-again-e|e3|asked for between the step's read and ten seconds after its picture: no|requests=[]|in flight=0 queued=4|line="Showing 19080 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."
STEP|edge|a03-out|settled by quiet|line="Showing 19085 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."
STEP|edge|b2-in|requests by tile since the step before={"8:7":1,"9:7":1}|vertices held=1948185|map white=no (drawn pixels of the whole canvas=45.1%)
STEP|edge|b2-in|BUDGET 1|protectedSum=1733154|lookVertices=1047351|totalResidentVertices=1999978|fits=true|requests traced since the line before=[]
STEP|edge-again-e|e3-small-pan|tiles in view=49 whole=36 cut=2 never asked=11 let go=0|asked this step=[]|let go this step=[]|first look rows=10000
STEP|edge-again-f|a03-out|settled by quiet|line="Showing 19089 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."
STEP|edge-again-f|b3-in|settled by quiet|line="Showing all features in view. 18576 features loaded, including any outside the view."
STEP|few|b2-in|requests by tile since the step before={"9:7":1}|vertices held=1948185|map white=no (drawn pixels of the whole canvas=45.1%)
STEP|few|b2-in|BUDGET 1|protectedSum=1733126|lookVertices=1047351|totalResidentVertices=1999950|fits=true|requests traced since the line before=[]
STEP|few-again-e|e3-small-pan|tiles in view=49 whole=37 cut=1 never asked=11 let go=0|asked this step=[]|let go this step=[]|first look rows=10000
RUN|window stayed to the end=true|app process ended before the stop=false
````
