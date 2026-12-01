// BounceBot: a 6-hour Solana memecoin paper-trading bot for make.fun's
// "$2 Sprint: 6-Hour Solana Memecoin Paper-Trading Bot" bounty.
// The strategy lives in strategy.ts and the SDK shim is the kit's
// sdk/ts/makefun-bot.ts, vendored byte for byte in vendor/.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
