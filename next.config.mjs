import createMDX from "@next/mdx";

const withMDX = createMDX({ options: { remarkPlugins: ["remark-frontmatter"] } });
export default withMDX({
  devIndicators: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
});
