module.exports = {
  devServer: {
    proxy: {
      '/wp-json': {
        target: process.env.VUE_APP_WP_BASE_URL || 'https://demoapps.dev/wp-sample',
        changeOrigin: true,
        onProxyReq(proxyReq) {
          const user = process.env.VUE_APP_WP_BASIC_USER;
          const pass = process.env.VUE_APP_WP_BASIC_PASS;
          if (user && pass) {
            const token = Buffer.from(`${user}:${pass}`).toString('base64');
            proxyReq.setHeader('Authorization', `Basic ${token}`);
          }
        },
      },
    },
  },
};