module.exports = {
  async redirects() {
    return [{ source: '/privacy.html', destination: '/privacy', permanent: true }];
  },
};
