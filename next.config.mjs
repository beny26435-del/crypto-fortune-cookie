/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    // @metamask/sdk optionally requires @react-native-async-storage which
    // doesn't exist in a web project. Alias it to false to skip it.
    config.resolve.alias = {
      ...config.resolve.alias,
      "@react-native-async-storage/async-storage": false,
    };
    return config;
  },
};

export default nextConfig;
