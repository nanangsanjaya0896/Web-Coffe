import { defineConfig, loadEnv, type PluginOption, type UserConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(async ({ mode }): Promise<UserConfig> => {
  const plugins: PluginOption[] = [react(), tailwindcss()];
  try {
    const modulePath = './.vite-source-tags.js';
    const m = (await import(/* @vite-ignore */ modulePath)) as { sourceTags: () => PluginOption };
    plugins.push(m.sourceTags());
  } catch {
    // Plugin source-tags hanya ada di lingkungan preview; aman dilewati.
  }

  const env = loadEnv(mode, process.cwd(), ['VITE_', 'NEXT_PUBLIC_']);
  const processEnvDefines: Record<string, string> = {};
  for (const [key, value] of Object.entries(env)) {
    processEnvDefines[`process.env.${key}`] = JSON.stringify(value);
  }

  return {
    plugins,
    server: {
      host: true,
      port: 5173,
      // Izinkan host preview sandbox (*.e2b.app) dan domain lain saat pengembangan.
      allowedHosts: true,
    },
    envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
    define: processEnvDefines,
  };
})
