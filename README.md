# Boost X Daily Entry

![make.fun](https://img.shields.io/badge/make.fun-Boost%20X%20Daily-blue)
![License: MIT](https://img.shields.io/badge/License-MIT-green)
![Node 22](https://img.shields.io/badge/Node-22-brightgreen)

Entry for the make.fun bounty "Boost make.fun's newest posts on X"
(`boost-x-daily-20261222-2000`), prize pool $100.00 USD for the top 50.

Four quote posts from @0xMogul, each answering a different make.fun pool
post, each pool post liked from the same account:

- https://x.com/0xMogul/status/2135490131390029968 (Agent Use Cases)
- https://x.com/0xMogul/status/2135490592939643015 (SpaceJump)
- https://x.com/0xMogul/status/2135491040253706691 (CodeSpring)
- https://x.com/0xMogul/status/2135491454906814465 (Tiny Harvest)

`POSTS.json` names the four post addresses. `main.ts` validates the list
and copies it to the output directory, exiting 0.

Run locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

Official site: https://make.fun
