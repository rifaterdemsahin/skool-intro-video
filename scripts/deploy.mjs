#!/usr/bin/env node
import { execSync, spawnSync } from 'node:child_process';

const VAULT_NAME = 'dp-kv-deliverypilot';
const TOKEN_SECRET_NAME = 'cloudflare-api-token';
const ACCOUNT_SECRET_NAME = 'cloudflare-account-id';

console.log('🚀 [Skool Management Platform] Initializing Just-In-Time (JIT) Azure Deployment...');

try {
  console.log(`🔐 Fetching '${TOKEN_SECRET_NAME}' securely from Azure Key Vault: ${VAULT_NAME}...`);
  const token = execSync(
    `az keyvault secret show --vault-name ${VAULT_NAME} --name ${TOKEN_SECRET_NAME} --query value -o tsv`,
    { encoding: 'utf-8', stdio: ['ignore', 'pipe', 'pipe'] }
  ).trim();

  console.log(`🔐 Fetching '${ACCOUNT_SECRET_NAME}' securely from Azure Key Vault: ${VAULT_NAME}...`);
  const accountId = execSync(
    `az keyvault secret show --vault-name ${VAULT_NAME} --name ${ACCOUNT_SECRET_NAME} --query value -o tsv`,
    { encoding: 'utf-8', stdio: ['ignore', 'pipe', 'pipe'] }
  ).trim();

  if (!token || !accountId) {
    throw new Error('Retrieved empty Cloudflare credentials from Azure Key Vault.');
  }

  console.log('✅ Credentials retrieved into memory. No plaintext secrets stored on disk.');
  console.log('⚡ Deploying Cloudflare Worker via Wrangler...');

  const deployProcess = spawnSync('npx', ['wrangler', 'deploy'], {
    stdio: 'inherit',
    env: {
      ...process.env,
      CLOUDFLARE_API_TOKEN: token,
      CLOUDFLARE_ACCOUNT_ID: accountId
    }
  });

  if (deployProcess.status !== 0) {
    process.exit(deployProcess.status || 1);
  }

  console.log('🎉 Deployment complete! Worker is live on Cloudflare Edge.');
} catch (err) {
  console.error('❌ Deployment failed:', err.message || err);
  process.exit(1);
}
