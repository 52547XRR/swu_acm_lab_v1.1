/** @type {import('next').NextConfig} */
const nextConfig = {
  // 确保CSS正确处理
  experimental: {
    optimizeCss: true,
  },
  // 确保静态资源正确处理
  assetPrefix: process.env.NODE_ENV === 'production' ? '' : '',
  // 确保CSS变量在生产环境中正确工作
  compiler: {
    styledComponents: false,
  },
  // 配置允许的图片域名
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
