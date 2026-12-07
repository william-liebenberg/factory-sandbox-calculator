# Factory state

This branch holds the state of the software factory. Do not edit it by hand:
the router (`factory.mjs reconcile`) is the only writer of each `jobs/<issue>/job.json`,
and each stage adds its own report files. See BOARD.md for the current jobs.
