---
date: "2026-11-30"
scope: [build, website]
status: completed
type: task
---

# 准备 Exts 2.8.0 版本

## 当前阶段

用户已确认验收通过并批准结项。完整发布验证尚有缺口。

## 目标与范围

以 v2.7.0 为基线更新根产品版本和官网日志，记录 Studio 侧栏返回入口并修复发布包 OIDC 配置注入。

## Todo

- [x] 更新根版本与官网日志。
- [x] 执行本机可运行的发布验证。
- [x] 记录发布验证结果与待处理事项。

## 验收标准

- 根产品版本为 2.8.0，官网条目描述 Studio 侧栏返回入口和发布包登录修复。
- 发布打包读取 GitHub Actions 仓库变量，缺值时失败。实际 ZIP 登录由用户验收。
- 记录发布验证结果及发布包登录状态。

## 唯一下一步

正式发布前确认仓库变量 VITE_OIDC_CLIENT_ID，验证 GitHub Actions 生成的 ZIP 能发起 Neon 登录。

## 交付记录

用户批准创建 Issue 并更新版本和官网日志。

- 官网日志暂以北京时间 2026-11-30 为条目日期。根版本与 Chrome 构建 Manifest 均为 2.8.0。Git 差异检查通过。
- 根构建与发布、官网逻辑、桌面启动脚本、API 启动脚本和 npm 工具共 76 项 Node 测试通过。扩展 Vitest 182 项通过，官网和扩展类型检查及正式构建通过。
- API unittest 69 项中 60 项通过、9 项因缺少隔离 PostgreSQL 跳过。Release 工作流同样未配置隔离 PostgreSQL 连接。
- 稳定产物包测试、类型检查与真实 WXT 包集成通过。Exts UI 7 项测试、类型检查、构建与真实 tarball 消费验证通过。
- 本版本侧栏变更属于浏览器交互，现有测试入口覆盖逻辑与构建，侧栏整行返回由用户在 Chrome 或 Edge 验收。保留现有 Release 脚本和应用逻辑测试。建议在隔离 PostgreSQL 环境补齐既有集成检查。
- Windows 未执行 macOS 原生测试及 ZIP／DMG 发布打包。仓库 Release 工作流提供相应入口，本次尚未触发。
- 用户同意补入发布包登录修复。打包步骤已注入 GitHub Actions 仓库变量 VITE_OIDC_CLIENT_ID，空值和纯空白会阻止打包。官网日志已补入 OIDC 修复。实际远端变量、生成的 ZIP 和 Neon 登录仍待核实。该次验证时尚未提交或推送。
- 对工作流的 Bash 打包步骤用替身命令验证三种输入，空值及纯空白拒绝，非空时调用 pnpm release。官网类型检查、发布日志生成测试（3 项）及 Git 差异检查通过。GitHub CLI 查询仓库变量返回 401，未能确认变量是否已配置。


用户确认全部验收通过并批准推送。沿用已有验证结果。仓库变量、发布 ZIP 的 Neon 登录、隔离 PostgreSQL 与 macOS 检查仍待验证。

CI 提交 64ccb8f 仅含 .github/workflows/exts-deploy.yml。

    ci(build): 为发布包注入 OIDC 客户端配置

    - 读取 GitHub Actions 仓库变量并在缺值时停止打包

版本提交 3f942b5 包含 package.json 与 apps/website/src/pages/changelog/data.ts。

    build(build): 更新产品版本至 2.8.0

    - 更新根版本和官网的侧栏返回与登录修复日志

文档提交仅含本归档 Issue。

    docs(build): 归档 2.8.0 发布准备工作项

    - 记录验收、验证结果及发布待核实事项

## 关联文档

[发布验证](../../../verification.md)
