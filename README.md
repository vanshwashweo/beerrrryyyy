# 🍓 BerrySwap

![BerrySwap Hero Banner](screenshots/dashboard.png)

<div align="center">
  <p><strong>The Sweetest DEX on Blockchain. Fresh Liquidity. Dreamy Swaps. 🎀</strong></p>
  
  [![BerrySwap CI](https://github.com/Garvitk06/blockchain-swap/actions/workflows/ci.yml/badge.svg)](https://github.com/Garvitk06/blockchain-swap/actions/workflows/ci.yml)
  [![Netlify Deployment](https://img.shields.io/badge/Netlify-Deployed-ff4d6d?style=flat&logo=netlify)](https://chimerical-malabi-f43e3e.netlify.app/)
  [![License: MIT](https://img.shields.io/badge/License-MIT-ff85a2.svg)](https://opensource.org/licenses/MIT)
  [![Network: Testnet](https://img.shields.io/badge/Network-Testnet-ffb3c1.svg)](https://developers.stellar.org/docs/fundamentals-and-concepts/network-passphrases)
</div>

---

### 🌸 [Live Demo](https://chimerical-malabi-f43e3e.netlify.app/)

BerrySwap is a soft and dreamy Decentralized Exchange (DEX) protocol built on the Blockchain network using Soroban smart contracts. It enables sweet, atomic trading and liquidity provision with a high-fidelity "Coquette" aesthetic.

## ✨ Features

- **Atomic Multi-Contract Execution**: Uses a dedicated Router contract to coordinate swaps across Token and Pool contracts in a single transaction.
- **AMM Constant Product Formula**: Implements $x \times y = k$ logic with a 0.3% protocol fee for liquidity providers (the Gardeners).
- **Real-Time Event Streaming**: Sub-second trade awareness powered by Network event polling.
- **Premium Strawberry UI**: High-fidelity trading desk built with Next.js 14, Framer Motion, and Tailwind CSS.
- **Dreamy Aesthetics**: Professional soft-pink themed design system with rounded interfaces and vibrant strawberry accents.

## 📱 Visual Showcase

### 🍓 Trading Dashboard
The main trading interface allows users to swap tokens with ease, featuring a real-time price chart and detailed token specifications.
![BerrySwap Dashboard](screenshots/dashboard.png)

### 🎀 Management & Analytics
The administrative hub provides a comprehensive overview of protocol health, including TVL, volume, and fee tracking.
![BerrySwap Admin](screenshots/admin.png)

## 🏗️ Technical Architecture

BerrySwap utilizes a hub-and-spoke execution model where the **Router** contract orchestrates interactions between standard tokens and liquidity reserves.

```mermaid
graph TD
    User((GARDENER Wallet)) -->|1. swap_exact_tokens| Router[Router Contract]
    Router -->|2. transfer_from| TokenA[Token A Contract]
    Router -->|3. swap| Pool[Liquidity Pool Contract]
    Pool -->|4. mint/burn shares| Pool
    Pool -->|5. transfer out| TokenB[Token B Contract]
    TokenB -->|6. output| User
    
    subgraph "Soroban Smart Contracts"
      Router
      TokenA
      Pool
    end
```

## 📜 Berry Registry (Testnet)

| Item | Value | Verification |
|------|-------|:---:|
| **Network** | Blockchain Testnet | [View Network](https://developers.stellar.org/docs/fundamentals-and-concepts/network-passphrases) |
| **Token Asset Code** | `BERRY` | - |
| **Token Issuer Address** | `GBKNHIATMCYTFZZZUX347NF2SCH7MKMT7HS73HOVCC55CDJEI53I6S5A` | [Verify Issuer](https://stellar.expert/explorer/testnet/account/GBKNHIATMCYTFZZZUX347NF2SCH7MKMT7HS73HOVCC55CDJEI53I6S5A) |
| **Router Contract ID** | `CBNKNOG37YHDBIAZDMDDLR2CVZ2KVJKASOM2APWSIFZ5ECGIRS3A6B55` | [Verify Router](https://stellar.expert/explorer/testnet/contract/CBNKNOG37YHDBIAZDMDDLR2CVZ2KVJKASOM2APWSIFZ5ECGIRS3A6B55) |
| **Liquidity Pool ID** | `GBSDMBQCO3Q73LABJKLHVGRAIBKESOXBATZ5UTMJE6PMQ6N6X4CQPNBM` | [Verify Orchard](https://stellar.expert/explorer/testnet/account/GBSDMBQCO3Q73LABJKLHVGRAIBKESOXBATZ5UTMJE6PMQ6N6X4CQPNBM) |
|**Sample Transaction Hash**| `17fe9879704a46ce0d2193e0ea1ed4263c2af3c8901ffa20bb3a1b11b8560cce` [Explorer Link] (https://stellar.expert/explorer/testnet/op/9322265170681857)|

## 🛠️ Tech Stack

- **Smart Contracts**: Soroban (Rust SDK v25.3.1)
- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Blockchain Interface**: Blockchain SDK, @stellar/freighter-api
- **CI/CD**: GitHub Actions

## 🏃 Getting Started

### 1. Prerequisites
- [Rust & Wasm Target](https://www.rust-lang.org/tools/install)
- [Stellar CLI](https://developers.stellar.org/docs/smart-contracts/getting-started/setup)
- [Node.js 20+](https://nodejs.org/)

### 2. Local Setup
```bash
# Clone the repository
git clone https://github.com/Garvitk06/blockchain-swap.git && cd blockchain-swap

# Setup Frontend
cd frontend && npm install
npm run dev
```

### 3. Contract Builds
```bash
# Build contracts to WASM
stellar contract build
# Run contract tests
cargo test
```

## 🧪 CI/CD Pipeline
BerrySwap uses GitHub Actions for automated verification. You can view the status badge at the top of this file. The pipeline ensures:
- Rust toolchain (v1.81.0) compatibility.
- successful WASM compilation for all contracts.
- Frontend linting and type checking.

## 📄 License

BerrySwap is open-source software licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

<div align="center">
  Built with ❤️ by the BerrySwap Team.
</div>
