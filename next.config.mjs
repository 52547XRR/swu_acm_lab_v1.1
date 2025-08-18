/** @type {import('next').NextConfig} */
const nextConfig = {
  // 移除实验性功能以确保稳定性
  // experimental: {
  //   optimizeCss: true,
  // },
  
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
  
  // 添加错误处理配置
  onDemandEntries: {
    // 页面在内存中保持的时间（毫秒）
    maxInactiveAge: 25 * 1000,
    // 同时保持的页面数量
    pagesBufferLength: 2,
  },
  
  // 确保开发模式下的错误处理
  devIndicators: {
    buildActivity: true,
    buildActivityPosition: 'bottom-right',
  },
};

export default nextConfig;
