// The theme manifest. scripts/build.js adds the file list (sizes and SHA-256
// hashes of the real output bytes) and writes it as 2fa-theme.json.
export const theme = {
  themeApiVersion: 2,
  kind: "app",
  sdkApiVersion: 1,
  id: "cupertino-for-2fa",
  name: "Cupertino（果味原生）",
  version: "1.0.0",
  minHostVersion: "2.0.0",
  author: "2FA Theme Contributors",
  description:
    "侧栏按服务查找，分组列表突出当前码和圆环倒计时。手机用下拉选择服务，下一码放在账号菜单中。",
  preview: "preview.webp",
  entry: "src/theme.js",
  styles: ["src/styles/tokens.css", "src/styles/theme.css"],
  capabilities: ["accounts", "host-flows", "preferences"],
  settings: [
    {
      key: "accent",
      type: "select",
      label: "强调色 / Accent",
      default: "blue",
      options: [
        { value: "blue", label: "系统蓝 / System blue" },
        { value: "indigo", label: "靛青紫 / Indigo" },
        { value: "teal", label: "松石青 / Teal" },
      ],
    },
    {
      key: "density",
      type: "select",
      label: "信息密度 / Density",
      default: "comfortable",
      options: [
        { value: "comfortable", label: "舒适 / Comfortable" },
        { value: "compact", label: "紧凑 / Compact" },
      ],
    },
  ],
};
