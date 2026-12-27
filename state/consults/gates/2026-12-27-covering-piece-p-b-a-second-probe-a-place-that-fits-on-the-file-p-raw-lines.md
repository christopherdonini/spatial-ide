# Raw lines of the second probe and of the trial that did not come to rest

Copied by the custodian's script from the files of the two runs; only the line ends are changed.

The statement at the head, at the place (`probe-2/straight-head.log`):

```
UNPLACED LOG at place: candidate-unplaced-rows-terminal: sh_c1ab2802b1ff7314be9957c6298b284a: CompletedCounted — unread 0, row limit reached false [batch trace lines of this stream: 0, rows 0]
```

The short trial on BA at the head (`probe-2/short-q2-BA-head.log`):

```
unplaced-rows-timing: Error: waited 90000ms for rest (in flight or queued 0, trace lines 6, statement end seen false, gave way false)
```

That trial's own session log: the end of the first look, the last reading of the producer pool before it, and the first and the last after it. All 89 readings after it are alike but for their time:

```
1798400501331 producer-pool-poll active=0 live=1 idle=1
1798400501525 candidate-untiled-terminal initial-untiled-look sh_eff5748a132d4a4fdf4289162fb2c41b: TransportFailed — connection error
1798400502341 producer-pool-poll active=1 live=1 idle=0
1798400591083 producer-pool-poll active=1 live=1 idle=0
```
