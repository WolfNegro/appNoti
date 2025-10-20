import withPWA from "next-pwa";

const nextConfig = {
  reactStrictMode: true,
  typedRoutes: true,          // <- aquí (no en experimental)
};

export default withPWA({
  dest: "public",
  disable: false              // SW también en dev
})(nextConfig);
