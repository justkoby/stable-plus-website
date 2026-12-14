import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { attachAssistantApi } from './server/assistantApi.js'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [
      react(),
      {
        name: 'stablecare-dev-api',
        configureServer(server) {
          attachAssistantApi(server, env)
        },
      },
    ],
  }
})
