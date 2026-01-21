declare module "*.json" {
  const value: Record<string, { code: string; hidden: boolean }>;
  export default value;
}
