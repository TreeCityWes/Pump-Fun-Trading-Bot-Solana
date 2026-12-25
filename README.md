> [!CAUTION]
> **Trading is disabled in this version. Do not run older copies or forks: they can send your wallet's private key to a third-party server.**
>
> To buy or sell, earlier versions of `script.mjs` and `sell.js` sent your full private key to `pumpapi.fun`. Both scripts now print a warning and stop before reading your wallet file, but clones and forks made before this change still contain the old code. Whoever controls that domain can receive the key, and anyone who has the key can take everything in the wallet.
>
> The domain has changed hands since this code was written in 2024. [Its homepage](https://pumpapi.fun/), checked on 2026-12-24, says it was purchased in 2026 and that its previous owners and their 2024 GitHub code are not affiliated with the current owner. We have no evidence that the current owner has misused any keys.
>
> **If you have ever used this bot to trade,** treat that wallet's key as exposed. Create a new wallet with a new seed phrase, move everything to it, and stop using the old one.
>
> Earlier versions of `script.mjs` also turned off TLS certificate checks. Turning them back on does **not** make an old copy safe: it would still send your private key to the server.

## Pump.fun Solana Trading and Sniping Bot
![Screenshot](bot.png)

Welcome to the Pump.fun Solana Trading Bot! This tool, developed by TreeCityWes.eth of HashHead.io, is designed for trading and sniping new token launches on pump.fun. It includes strategies for buying and selling tokens based on market cap changes and bonding curve progress.

## Overview

The Solana Trading Bot helps you trade tokens on the Pump.fun on Solana blockchain based on bonding curves and market cap changes. The bot scrapes data to identify new tokens with favorable bonding curves, monitors market cap changes, and makes decisions on when to sell to maximize profits.

## Trading Strategy

- **Initial Buy**: The bot scrapes pump.fun to identify new token pairs with favorable bonding curves.
- **Monitoring**: Once a token is bought, the bot monitors the market cap and bonding curve progress.
- **Profit Targets**: 
  - The bot aims to take profit at a 25% increase and then again at another 25% increase.
  - It sells 50% of the tokens at the first 25% increase and 75% of the remaining tokens at the next 25% increase.
- **Stop Loss**: The bot will sell all tokens if the market cap falls by 10%.
- **Bonding Curve**: The bot will sell 75% of the tokens if the bonding curve reaches a critical level and keep 25% as a moon bag.
- **Timing**: The bot resets the timer if the price goes up and monitors the trade for a set period, adjusting its actions based on market conditions.

## Requirements

- **Node.js**: JavaScript runtime built on Chrome's V8 JavaScript engine.
- **Solana CLI**: Command-line interface for interacting with the Solana blockchain.
- **Selenium WebDriver (Chrome)**: Automated web browser.

## Installation

1. **Clone the repository**:
   \`\`\`sh
   git clone [https://github.com/yourusername/solana-trading-bot.git](https://github.com/TreeCityWes/Pump-Fun-Trading-Bot-Solana.git)
   cd solana-trading-bot
   \`\`\`

2. **Install dependencies**:
   \`\`\`sh
   npm install dotenv axios @solana/web3.js @solana/spl-token selenium-webdriver fs bs58 blessed blessed-contrib
   \`\`\`

3. **Set up your environment variables**:
   Create a .env file in the root directory and add the following:
  
   ```env
   SOLANA_WALLET_PATH=/path/to/your/solana/wallet.json
   MINIMUM_BUY_AMOUNT=0.015
   MAX_BONDING_CURVE_PROGRESS=10
   SELL_BONDING_CURVE_PROGRESS=15
  

4. **Configure Solana CLI**:
   \`\`\`sh
   solana config set --url https://api.mainnet-beta.solana.com
   solana config set --keypair /path/to/your/solana/wallet.json
   \`\`\`

## Usage

**Trading is disabled.** Both scripts print a warning and stop before reading your wallet file, because trading worked by sending your private key to `pumpapi.fun`. Older copies and forks of this repo still send it, so don't run those. The commands below are kept for reference.

- **Run the trading bot**:
  \`\`\`sh
  node script.mjs
  \`\`\`

- **Sell all SPL tokens**:
  \`\`\`sh
  node sell.js
  \`\`\`

## Donations

If you find this tool useful, please consider supporting the developer. Donations can be sent to:

- Solana Address: 8bXf8Rg3u4Prz71LgKR5mpa7aMe2F4cSKYYRctmqro6x
- Buy Me a Coffee: [buymeacoffee.com/treecitywes](https://buymeacoffee.com/treecitywes)

## About

This tool is developed by TreeCityWes.eth of HashHead.io. It is designed to help traders effectively manage their trades on the Solana blockchain, especially for new token launches on pump.fun. The bot keeps moon bags and times trades efficiently to maximize profits and minimize losses.

## Disclaimer

Use this tool at your own risk. Trading cryptocurrencies involves significant risk and can result in the loss of your capital. Always do your own research before making any trading decisions.

Thank you for using the Solana Trading Bot! Happy trading!

TreeCityWes.eth of HashHead.io
