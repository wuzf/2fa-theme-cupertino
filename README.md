# Cupertino（果味原生）

**[在线体验此主题](https://2fa-themes.pages.dev/#cupertino-for-2fa)**

侧栏按服务查找，分组列表突出当前码和圆环倒计时。手机用下拉选择服务，下一码放在账号菜单中。

![浅色桌面预览](preview.webp)

[查看手机深色预览](screenshots/mobile-dark.webp) · 截图使用模拟数据。

## 使用

点页尾的版本号打开信息菜单。当前码旁的圆环内显示剩余秒数，HOTP 单独显示计数器。

- 电脑上，在左栏选择服务，右侧用分组列表显示账号。蓝色数字是当前验证码，右侧圆环显示剩余秒数。
- 平板上，720 像素起保留左栏，窄平板缩小侧栏和行间距。
- 手机上，719 像素及以下用服务选择器替代侧栏。点数字复制，点省略号选择下一码。

在 [2FA](https://github.com/wuzf/2fa) 2.0.0 及以上版本中，打开「外观与主题 → 导入主题」，选择 `dist/2fa-theme.zip`。导入后可先预览，再应用。

## 主题设置

在 2FA 的「外观与主题 → 主题设置」中可实时切换：

| 键名      | 类型     | 默认值        | 说明                                                           |
| --------- | -------- | ------------- | -------------------------------------------------------------- |
| `accent`  | `select` | `blue`        | 强调色：`blue`（系统蓝）、`indigo`（靛青紫）、`teal`（松石青） |
| `density` | `select` | `comfortable` | 信息密度：`comfortable`（舒适）、`compact`（紧凑）             |

## 本地开发与构建

```bash
# 启动合成 SDK 本地预览壳
npm run dev

# 代码格式化与检查
npm run format
npm run format:check

# 打包生成 dist/2fa-theme.zip
npm run build

# 使用 2FA 宿主校验包结构并运行完整测试套件
HOST_ROOT=../2fa npm run test:host
HOST_ROOT=../2fa npm test
```

## 许可协议

本项目基于 [MIT License](./LICENSE) 开源，衍生自 `2fa-theme-template`（详见 [NOTICE.md](./NOTICE.md) 与 [licenses/Template-MIT.txt](./licenses/Template-MIT.txt)）。

操作图标来自 Lucide，服务标志来自 Simple Icons。参见 [图标许可](licenses/Icons.txt)。
