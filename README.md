# Synapse · Pool Impact

Estimate price impact for different swap sizes in a constant product pool.

## Run locally

Download and extract the repository, then open **index.html** in a modern browser. No installation, account, wallet or API key. The initial result uses fictional data.

**Input** — USD reserve, token reserve, fee %, then USD trade sizes

~~~
50000,1000000,0.3,100,500,5000
~~~

Replace the example with your own values. Processing stays in your browser. Refreshing clears edits.

## Interpreting results

Includes the swap fee. Each scenario starts from the same reserves. Does not model concentrated liquidity or token taxes. This tool cannot place orders. Examples are simulations, not investment advice.

## Optional partner link

[Explore GMGN](https://gmgn.ai/?ref=7Ps1PEV1) · [Pump.fun · VibeApeOrgan](https://pump.fun/u/VibeApeOrgan)

@Synapse366 may earn a share of trading fees from eligible referrals. Both links are optional. No account or wallet is needed to use this tool.

## Development

Run **node test.cjs** with Node 20 or newer. Calculations live in engine.js. The interface uses only standard browser APIs.
