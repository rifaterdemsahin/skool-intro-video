# 🚀 Delivery Pilot — Skool Management Platform (POC)

[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers_Edge-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![Azure Key Vault](https://img.shields.io/badge/Azure-Key_Vault_JIT-0078D4?style=for-the-badge&logo=microsoftazure&logoColor=white)](https://azure.microsoft.com/en-us/products/key-vault/)
[![Skool Community](https://img.shields.io/badge/Skool-delivery--pilot--8938-F59E0B?style=for-the-badge&logo=buffer&logoColor=white)](https://www.skool.com/delivery-pilot-8938)
[![License](https://img.shields.io/badge/License-MIT-emerald?style=for-the-badge)](LICENSE)

A modern, high-performance edge web application and proof-of-concept coordinator designed to manage, coordinate, and scale the **Delivery Pilot** community on **[Skool](https://www.skool.com/delivery-pilot-8938)**, managed by **Rifat Erdem Sahin**.

---

## 🌐 Live Production Deployment

- 🚀 **Live Production URL:** [https://skool-delivery-pilot.polished-boat-17b2.workers.dev](https://skool-delivery-pilot.polished-boat-17b2.workers.dev)
- 📊 **Dashboard:** [https://skool-delivery-pilot.polished-boat-17b2.workers.dev/dashboard](https://skool-delivery-pilot.polished-boat-17b2.workers.dev/dashboard)
- 🗺️ **Member Journey:** [https://skool-delivery-pilot.polished-boat-17b2.workers.dev/journey](https://skool-delivery-pilot.polished-boat-17b2.workers.dev/journey)
- 📢 **Push Coordinator:** [https://skool-delivery-pilot.polished-boat-17b2.workers.dev/push](https://skool-delivery-pilot.polished-boat-17b2.workers.dev/push)
- 💡 **Explainer:** [https://skool-delivery-pilot.polished-boat-17b2.workers.dev/explainer](https://skool-delivery-pilot.polished-boat-17b2.workers.dev/explainer)
- 🏛️ **Architecture:** [https://skool-delivery-pilot.polished-boat-17b2.workers.dev/architecture](https://skool-delivery-pilot.polished-boat-17b2.workers.dev/architecture)
- 🔐 **Permissions & RBAC:** [https://skool-delivery-pilot.polished-boat-17b2.workers.dev/permissions](https://skool-delivery-pilot.polished-boat-17b2.workers.dev/permissions)
- 🎯 **Target Skool Community:** [https://www.skool.com/delivery-pilot-8938](https://www.skool.com/delivery-pilot-8938)

---

## 🌟 Key Features & Capabilities

1. ⚡ **Lightning-Fast Cloudflare Worker Edge:**
   - Sub-20ms global latency running on Cloudflare's serverless edge engine.
   - Built to operate seamlessly under Cloudflare's **100,000 requests/day Free Tier ($0/month)**.

2. 🔐 **Zero-Plaintext Azure Key Vault JIT Security:**
   - **Zero** hardcoded credentials or tokens in git repositories, local `.env` files, or wrangler configurations.
   - Dynamically resolves `cloudflare-api-token` and `cloudflare-account-id` Just-In-Time (JIT) directly from Azure Key Vault `dp-kv-deliverypilot` during deployments.

3. 🗺️ **5-Stage Community Member Lifecycle & Playbook:**
   - Comprehensive operational system bridging cloud/edge tools with human milestones: Onboarding (0-24h), Activation & 48h Quick Win, Habitual Engagement (Mon-Wed-Fri rhythm), Capstone Certification Defense, and Paid Contractor Placement.

4. 📢 **Skool Push Coordinator:**
   - Interactive broadcasting interface for course announcements, classroom module drops, community challenges, and webhook event payloads directly to the Delivery Pilot Skool group.

5. 💡 **Pedagogy & Flywheel Explainer:**
   - Comprehensive strategy breakdown of the Delivery Pilot learning tracks, gamification tiers, badge progression, and student retention loops.

6. 🛡️ **Role-Based Access Control (RBAC):**
   - Granular permissions matrix identifying Master Admin (**Rifat Erdem Sahin**), Co-Pilot Moderators, Sprint Mentors, and Enrolled Pilots.

---

## 🛠️ System Architecture

```
                               ┌────────────────────────────────┐
                               │       Azure Key Vault          │
                               │     (dp-kv-deliverypilot)      │
                               └──────────────┬─────────────────┘
                                              │ JIT Secrets (In-Memory Only)
                                              ▼
┌───────────────────────────┐      ┌────────────────────────────┐      ┌───────────────────────────┐
│     Local / CI Build      ├─────►│  Wrangler Deploy Engine    ├─────►│  Cloudflare Edge Worker   │
│    (npm run build)        │      │   (npm run deploy:azure)   │      │  (100k req/day Free Tier) │
└───────────────────────────┘      └────────────────────────────┘      └─────────────┬─────────────┘
                                                                                     │
                                                                                     │ Webhooks & Sync
                                                                                     ▼
                                                                       ┌───────────────────────────┐
                                                                       │  Delivery Pilot on Skool  │
                                                                       │ (delivery-pilot-8938)     │
                                                                       └───────────────────────────┘
```

---

## 💻 Available Scripts

| Command | Description |
|---|---|
| `npm run build` | Validates TypeScript compilation and types (`tsc --noEmit`) |
| `npm run dev` | Starts the local Cloudflare Worker development server via Wrangler |
| `npm run deploy:azure` | Dynamically fetches Cloudflare tokens from Azure Key Vault `dp-kv-deliverypilot` JIT and deploys to Cloudflare Edge |
| `npm run deploy` | Standard Wrangler deploy (requires pre-set environment variables) |

---

## 📡 API Endpoints

- `GET /api/health` — System status, edge region, and zero-trust verification.
- `GET /api/stats` — Community metrics, enrolled pilots, and active modules.
- `POST /api/push` — Webhook dispatch simulator for Skool announcements and modules.

---

## 👤 Project Leadership & Community

- **Founder & Administrator:** Rifat Erdem Sahin
- **Community:** [Delivery Pilot on Skool (8938)](https://www.skool.com/delivery-pilot-8938)
- **Deployment Platform:** Cloudflare Workers (Free Tier)
- **Key Vault:** Azure Key Vault (`dp-kv-deliverypilot`)
