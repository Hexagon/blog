---
title: Conclusion and Future Enhancements
part: 7
intro: "Welcome to the grand finale of our Detris series, where we've been guiding you through the creation of a full-featured Tetris game using Deno."
updated: "2026-12-13T23:00:00Z"
---

## Starting the game

Now you have a complete Tetris game, start the server using Deno. Deno KV is
still unstable, so it has to be enabled with a flag:

`deno run -A --unstable-kv main.ts`

_Updated 2026-12-13: the original command used `--unstable`, which was removed
in Deno 2. The code itself was written for Deno 1 and has not been tested on
Deno 2._

Check out the
[Detris GitHub repository](https://github.com/Hexagon/detris/blob/main/README.md),
or create an issue if you have any problems or feedback!

## What We've Built

Congrats, you've made it to the end of the series! Let's recap what we've built:

- A web-based Tetris game using Deno
- Single-player mode with server-side calculations
- Additional multiplayer modes, Co-Op and Battle
- Basic AI opponents

## Wrapping Up

Thanks for following along! I hope you enjoyed this series and learned something
new. Now go ahead and build your own awesome version of Tetris!

See you in the next project!
