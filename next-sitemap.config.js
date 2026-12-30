/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://www.alex-labuda.com',
  generateRobotsTxt: true,
  sitemapSize: 7000,
  changefreq: 'weekly',
  priority: 0.7,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
  },
  exclude: [],
  // Write into the static export: public/ is copied before this runs, so
  // writing there would deploy the previous build's sitemap
  outDir: './out',
} 