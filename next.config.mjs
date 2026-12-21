const config = {
  output: 'export',
  ...(process.env.GITHUB_PAGES === 'true' ? { basePath: '/my-store' } : {}),
};

export default config;
