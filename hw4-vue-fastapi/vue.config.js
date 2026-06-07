const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    // Forwards browser requests like GET /api/surveys to FastAPI (Uvicorn) on 8081.
    // Keeps StudentServeyService on relative URLs and avoids browser CORS issues in dev.
    proxy: {
      '/api': {
        target: 'http://localhost:8081',
        changeOrigin: true,
      },
    },
  },
})
