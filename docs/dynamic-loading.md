# 动态加载指南（Dynamic Loading）

本仓库是 DSH **动态 Cordis 插件**的完整源码仓库：

- `src/host.js` → `code.host`（Host 端：文件读取、侧边聊天 LLM、终端 RPC）
- `src/client.js` → `code.client`（Client 端：右侧工作台面板 UI）

两个文件都是 `cordis_define` 的**函数体**（以 `return { apply(ctx) { ... } }` 开头），
不是 npm 入口模块，不能 `require` 或直接放进某个插件目录。

## 前提

- 一个正在运行的 DSH Web GUI 会话
- 会话的 agent 具备 `cordis_define` / `cordis_run` 工具（默认具备）

## 步骤

1. 获取源码：克隆本仓库，或直接复制这两个文件的内容：

   ```
   src/host.js
   src/client.js
   ```

2. 在会话中让 agent 执行（也可以把下面这段直接发给 agent）：

   ```
   请用 cordis_define 定义并运行 dsh-right-workbench-panel 插件：
   - code.host = <src/host.js 的完整内容>
   - code.client = <src/client.js 的完整内容>
   定义后调用 cordis_run 激活。
   ```

3. agent 返回 `pluginId` / `packageId` 后会调用 `cordis_run`。
   若 Client 端需要授权，请在弹出的 Run 卡片上点击允许。

## 生效与失效

- 生效：`cordis_run` 成功后，右侧会出现工作台面板；会话头部工具栏也会出现面板开关按钮。
- 失效：DSH 进程重启后动态插件全部消失，需要重新定义并运行。
- 停止：会话中可使用 `cordis_stop` 停用（保留定义），`cordis_undefine` 彻底删除。

## 长期安装（静态化，暂未提供）

动态加载只适合当前进程。若要每次启动自动加载，需要把本仓库改造成标准静态插件包：

1. 将 `src/host.js` 重写为 npm 包入口（导出 Cordis Plugin，去掉 `harness` 全局依赖，
   改为通过 Service/Event 或 `webServer` 路由提供 RPC）；
2. 将 `src/client.js` 打包为 Client bundle（`dsh.client` 清单 + `/plugins/<id>/client.js` 产物）；
3. 在 profile 的 `cordis.patch.yml`（或部署的 `cordis.yml`）中按 loader 补丁格式加入该包，
   并用 pnpm 安装到 profile。

这是后续路线图，本仓库暂不包含。
