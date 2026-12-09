# UIEIP · 远齐低代码开发平台

> 一个 Go 单文件服务，集成数据建模、表单、权限、流程、门户与 AI 知识库，让企业应用开发聚焦于**模型、页面与服务端 JavaScript**。

[English](readme-en.md) | 中文

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-v1.0-success.svg)](web/document/note.md)
[![Go](https://img.shields.io/badge/Go-single%20binary-00ADD8.svg)](https://go.dev/)
[![Gitee](https://img.shields.io/badge/Gitee-%E4%BB%A3%E7%A0%81%E4%BB%93%E5%BA%93-c71d23.svg)](https://gitee.com/uieip/yuanqi-open)

- **主仓库**：Gitee <https://gitee.com/uieip/yuanqi-open>（Issue、Pull Request 与发行版均在此维护）
- **当前版本**：v1.0（2026-10-06）　**许可证**：MIT　**文档源码**：[docs/](docs/)

> **发布内容**：本仓库提供 Windows x64 和 Linux AMD64 可执行程序、Web 应用与组件资源、示例数据库和文档，不包含 Go 服务端源码，也无需在本地编译服务端。

## 界面预览

以下截图来自发布包的实际运行界面（Windows + SQLite）。

| 登录页 | 数据建模（字段与属性配置） |
| --- | --- |
| ![登录页](docs/assets/screenshots/login.png) | ![数据建模](docs/assets/screenshots/model-designer.png) |

| 流程设计器 | YQWIN-Plus 组件库 |
| --- | --- |
| ![流程设计器](docs/assets/screenshots/workflow-designer.png) | ![组件库](docs/assets/screenshots/component-library.png) |

## 快速开始

### 1. 启动服务

运行环境为 Windows 10/11、Windows Server（x64）或 Linux（AMD64）。基础运行**无需安装 Go、Node.js、数据库或 Web 服务器**。

**Windows 平台：**

```powershell
git clone https://gitee.com/uieip/yuanqi-open.git D:\Spring\yuanqi-open
Set-Location D:\Spring\yuanqi-open
.\uieip-windows.exe
```

也可以下载 Release 压缩包，解压后双击 `uieip-windows.exe`。

**Linux 平台：**

```bash
git clone https://gitee.com/uieip/yuanqi-open.git /home/yuanqi-open/gitee
cd /home/yuanqi-open/gitee
chmod +x uieip-linux-amd
./uieip-linux-amd
```

服务默认监听 `8011` 端口，在前台运行时按 `Ctrl + C` 停止。

> **配置文件说明**：不同操作系统使用不同的配置文件。`config_sqlite.json` 对应 Windows 平台（路径为 Windows 格式），`config_sqlite_linux.json` 对应 Linux 平台（路径为 Linux 格式）。启动时通过 `-c` 参数指定配置文件；未指定时将自动尝试加载同目录下的配置。
>
> **注意安装路径**：默认配置的站点、数据库与文件柜路径指向各自系统下的默认目录。安装到其他目录时，请先修改配置中所有相关绝对路径，再启动服务；详见[换目录说明](docs/getting-started.md#换目录)。

### 2. 登录与访问

| 入口 | 地址 |
| --- | --- |
| 管理后台 | http://127.0.0.1:8011/adp/ |
| 站点首页 | http://127.0.0.1:8011/ |
| 登录页 | http://127.0.0.1:8011/login/ |
| 组件库示例 | http://127.0.0.1:8011/yqvue/ |

默认账号为 `spring`，密码为 `uieip.123`。

> 默认凭据仅用于本地体验。部署到生产环境前，请修改默认密码、替换 `config.json` 中的示例密钥，并按[部署与运维](docs/deploy.md)配置 HTTPS 和访问控制。

## 核心能力

UIEIP 将企业后台常用的建模、表单、权限、流程、文件与认证能力整合到同一平台，避免重复搭建基础设施。

| 能力 | 说明 |
| --- | --- |
| 数据引擎（建模） | 实体、字段、枚举、外键、关系图建模，自动生成表与通用接口；支持树形、排序、视图、表内文件 |
| 表单引擎 | 20+ 字段/复合组件，包括文本、下拉、外键、表格、树、属性、文件、HTML、Markdown、CSV、函数等 |
| 权限引擎 | 组织、部门、岗位、人员、角色、菜单、操作标识，控制 UI 入口、数据范围与业务操作 |
| 流程引擎 | 开始、退回、执行、判断、程序、结束、取消、注释节点；支持会签、或签、比例通过、代审、待办已办 |
| 单点登录 | OAuth2、OIDC、CAS 2.0、SAML2、LDAP、远齐 SSO 兼容协议、微信登录 |
| 门户 / CMS | 站点、栏目、导航、文章、模板管理，以及访问、点赞、收藏、评论统计 |
| 知识库与 AI | 接入 DeepSeek、Ollama 等大模型，支持 Milvus 向量库、火山引擎/Ollama Embedding 与知识库问答 |
| 脚本语言 | 服务端 JavaScript（ES5.1），内置 `request`、`response`、`http`、`data`、`session`、`cache`、`resource` 等对象 |
| 文件服务 | 数据库存储与本地文件柜，支持图片缩放、裁剪、水印、分片上传、文件指纹 |
| 多语言 | 内置翻译管理（`sys_trans`），支持中英文等语言包扩展 |
| 运维管理 | 缓存、系统监控、统计、DNS、Nginx、NSQ、参数等管理能力 |
| 组件库 | YQWIN-Plus：页面框架、表单、数据表格、树、弹窗、图表（ECharts/D3/GoJS）、看板、甘特图 |

## 技术架构

```text
浏览器 / 移动端
  │ HTTP / JSON / 文件请求
  ▼
UIEIP 服务（Go 单文件）
  ├─ 路由、静态资源、模板与服务端脚本（ES5.1）
  ├─ 数据、表单、权限、流程与 SSO 引擎
  └─ 文件、缓存/会话、日志与监控
  ▼
SQLite（data/yqbase.sqlite） + 本地文件柜（files/）
```

- **服务端**：Golang，单文件发布，无外部运行时依赖。
- **页面与业务逻辑**：服务端 JavaScript（ECMAScript 5.1），页面内 `<script runat="server">` 直接执行。
- **前端**：YQWIN-Plus（Vue 3 + TypeScript + Element Plus）。
- **数据库**：本发布包使用 SQLite；正式版支持 PostgreSQL、KingbaseES 等。
- **可选组件**：Redis（缓存/会话）、NSQ（消息队列）、Nginx（反向代理）、Milvus（向量库）。

基础运行仅使用随包 SQLite 与本地文件柜；Redis、NSQ、Milvus、大模型等仅在启用对应功能时需要。详见[技术架构](docs/architecture.md)。

## 目录结构

```text
yuanqi-open/
├─ uieip-windows.exe       # Windows x64 服务主程序
├─ uieip-linux-amd         # Linux AMD64 服务主程序
├─ config_sqlite.json      # Windows 平台配置（SQLite，Windows 路径格式）
├─ config_sqlite_linux.json # Linux 平台配置（SQLite，Linux 路径格式）
├─ config.json             # 默认配置
├─ data/
│  └─ yqbase.sqlite        # 系统数据库：模型、用户、权限、流程、CMS 等
├─ files/                  # 文件柜元数据（filedb.sqlite）与归档文件
├─ web/                    # 站点根目录
│  ├─ adp/                 # 管理后台
│  ├─ api/                 # API：请求 .json，对应同名 .html 服务端程序
│  ├─ cms/                 # 门户模板与页面
│  ├─ login/ account/      # 登录与个人中心
│  ├─ yqvue/               # YQWIN-Plus 组件库与示例
│  ├─ scripts/             # 前端脚本与静态资源
│  ├─ svrfunc/             # 服务端功能程序
│  └─ document/            # 内置产品与开发文档（Markdown）
├─ docs/                   # MkDocs 文档源码与截图
├─ mkdocs.yml              # 文档站配置
├─ requirements-docs.txt   # 文档构建依赖
└─ LICENSE                 # MIT License
```

## 当前发布包与正式版

> **跨平台说明**：后台服务基于 Golang 开发，具备良好的跨平台运行能力，可部署于 Windows、Linux、macOS 等主流操作系统。Open 版本已提供 Windows x64 和 Linux AMD64 发布包；如需 macOS 版本，请联系作者获取。后续版本将继续扩展支持更多平台。

| 对比项 | 当前发布包 | 正式版 |
| --- | --- | --- |
| 操作系统 | Windows x64 / Linux AMD64 | Windows / Linux / macOS 等 |
| 数据库 | SQLite | SQLite、PostgreSQL、KingbaseES；持续适配 MySQL、openGauss、GaussDB、OceanBase、TiDB |
| 部署 | 单文件、解压即用 | 服务化、容器化 |
| 适用场景 | 学习体验、原型验证、中小企业轻量应用 | 生产环境、企业级应用、国产化环境 |
| 支持方式 | 社区 | 按授权提供 |

> 正式版的多数据库与增强能力以实际发布和授权为准。迁移说明见[迁移与对比](docs/migration.md)。

## 文档与教程

- **入门与排障**：[快速开始](docs/getting-started.md)、[常见问题](docs/faq.md)
- **架构与运维**：[技术架构](docs/architecture.md)、[部署与运维](docs/deploy.md)
- **场景教程**：[审批流程](docs/scenarios/approval-workflow.md)、[客户管理应用](docs/scenarios/customer-app.md)、[知识库问答](docs/scenarios/knowledge-base-qa.md)
- **版本与迁移**：[迁移与对比](docs/migration.md)、[更新记录](web/document/note.md)
- **内置文档**：[web/document/](web/document/) 提供服务端、Web 框架、单点登录、脚本语言、数据库、工作流等详细资料。

文档站使用 MkDocs 构建：

```powershell
python -m pip install -r requirements-docs.txt
mkdocs serve    # 本地预览：http://127.0.0.1:8000
mkdocs build    # 生成静态站点：site/
```

构建产物 `site/` 可发布到任意静态托管服务，具体见[文档站发布说明](docs/deploy.md#文档站mkdocs)。

## 标签

`Go` `大模型` `Agent` `RAG` `LLM` `AI 框架` `低代码` `低代码平台` `工作流引擎` `企业应用`

## 参与共建

欢迎通过 Issue、文档修订、模板与组件贡献参与共建。反馈问题时，请附上操作系统版本、`config.json` 中**已脱敏**的相关配置和控制台日志。

## 许可证

本项目以 **MIT License** 发布，可免费用于商业项目。完整条款见 [LICENSE](LICENSE)。

## 免责声明

1. **软件按“现状”提供。** 不对完整性、准确性、可靠性、适用性或无中断运行作任何明示或默示担保；因使用或无法使用本软件产生的直接或间接损失，作者及贡献者不承担赔偿责任。
2. **第三方组件需自行申请授权。** Vue、Element Plus、ECharts、D3.js、GoJS、TinyMCE、Marked、Bootstrap、Ace、Sortable、vuedraggable 等遵循各自许可证；需要商业授权的组件由使用者自行向权利人申请并购买，本项目不代为申请，也不承担相关费用与责任。
3. **第三方服务需自行开通。** 微信登录、短信、邮件、大模型、Embedding、Milvus、对象存储等，均需自行注册、申请 Key、完成认证并承担费用与合规责任。`config.json` 中的示例密钥仅用于本地演示，不得用于生产。
4. **数据与安全责任。** 使用者自行负责数据备份、账号权限、网络安全、等级保护与内容合法性审查；因配置不当、密钥泄露、误删除、数据丢失、业务中断、网络攻击等造成的损失，本项目不承担责任。
5. **二次开发与再分发。** 修改、二次开发或再分发时，应确保不侵犯第三方知识产权，保留必要的版权与许可声明，并独立承担法律责任。
6. **使用即视为同意。** 下载、安装、部署或以其他方式使用本项目，即表示已阅读、理解并同意本声明；如不同意，请停止使用并删除相关文件。

> 本声明不构成法律意见。涉及商业授权、数据合规等事项，请咨询专业法律顾问。
