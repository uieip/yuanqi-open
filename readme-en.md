# UIEIP · Yuanqi Low-Code Development Platform

> A single Go service that integrates data modeling, forms, permissions, workflow, a portal, and an AI knowledge base, so enterprise application development can focus on **models, pages, and server-side JavaScript**.

English | [中文](README.md)

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-v1.0-success.svg)](web/document/note.md)
[![Go](https://img.shields.io/badge/Go-single%20binary-00ADD8.svg)](https://go.dev/)
[![Gitee](https://img.shields.io/badge/Gitee-repository-c71d23.svg)](https://gitee.com/uieip/yuanqi-open)

- **Primary repository**: Gitee <https://gitee.com/uieip/yuanqi-open> (issues, pull requests, and releases)
- **Current version**: v1.0 (2026-10-06)　**License**: MIT　**Documentation sources**: [docs/](docs/)

> **What this repository contains**: Windows x64 and Linux AMD64 executables, web applications and component assets, sample databases, and documentation. It does not contain the Go server source code, and no local server build is required.

## Screenshots

These screenshots were captured from the release package running on Windows with SQLite.

| Login | Data modeling (fields and properties) |
| --- | --- |
| ![Login](docs/assets/screenshots/login.png) | ![Data modeling](docs/assets/screenshots/model-designer.png) |

| Workflow designer | YQWIN-Plus component library |
| --- | --- |
| ![Workflow designer](docs/assets/screenshots/workflow-designer.png) | ![Component library](docs/assets/screenshots/component-library.png) |

## Quick start

### 1. Start the service

The package runs on Windows 10/11, Windows Server (x64), or Linux (AMD64). The basic setup **requires no Go, Node.js, database, or web server installation**.

**Windows platform:**

```powershell
git clone https://gitee.com/uieip/yuanqi-open.git D:\Spring\yuanqi-open
Set-Location D:\Spring\yuanqi-open
.\uieip-windows.exe
```

You can also download the Release archive, extract it, and double-click `uieip-windows.exe`.

**Linux platform:**

```bash
git clone https://gitee.com/uieip/yuanqi-open.git /home/yuanqi-open/gitee
cd /home/yuanqi-open/gitee
chmod +x uieip-linux-amd
./uieip-linux-amd
```

The service listens on port `8011` by default. Press `Ctrl + C` to stop it when running in the foreground.

> **Configuration files**: Different operating systems use different configuration files. `config_sqlite.json` is for Windows (with Windows-style paths), and `config_sqlite_linux.json` is for Linux (with Linux-style paths). Use the `-c` flag to specify a config file when starting; if omitted, the service auto-loads a config from the current directory.
>
> **Installation path**: The default configs point site, database, and file-cabinet paths to platform-specific directories. If you install the package elsewhere, update all absolute paths in the relevant config before starting the service. See [Changing directories](docs/getting-started.md#换目录).

### 2. Sign in and explore

| Entry | URL |
| --- | --- |
| Admin console | http://127.0.0.1:8011/adp/ |
| Site home | http://127.0.0.1:8011/ |
| Login page | http://127.0.0.1:8011/login/ |
| Component examples | http://127.0.0.1:8011/yqvue/ |

The default username is `spring`, and the password is `uieip.123`.

> These credentials are for local evaluation only. Before deploying to production, change the default password, replace the sample keys in `config.json`, and configure HTTPS and access control as described in [Deployment and operations](docs/deploy.md).

## Core capabilities

UIEIP brings the modeling, forms, permissions, workflow, file, and authentication capabilities commonly needed by enterprise back offices into one platform, avoiding repeated infrastructure work.

| Capability | Description |
| --- | --- |
| Data engine | Entities, fields, enums, foreign keys, and relationship diagrams; generated tables and generic APIs; tree, sort, view, and in-table file models |
| Form engine | 20+ field and composite components, including text, select, foreign key, grid, tree, properties, file, HTML, Markdown, CSV, and function |
| Permission engine | Organizations, departments, positions, users, roles, menus, and operation marks; controls UI entries, data scope, and business operations |
| Workflow engine | Start, Return, Exec, Judge, Proc, End, Cancel, and Comment nodes; countersign, any-approve, percentage approval, delegation, To-Do, and Done |
| Single sign-on | OAuth2, OIDC, CAS 2.0, SAML2, LDAP, Yuanqi SSO compatible protocol, and WeChat login |
| Portal / CMS | Sites, categories, navigation, articles, and templates, with view, like, favorite, and comment statistics |
| Knowledge base and AI | DeepSeek, Ollama, and other LLMs; Milvus vector database; Volcengine/Ollama embeddings; knowledge-base Q&A |
| Scripting | Server-side JavaScript (ES5.1) with `request`, `response`, `http`, `data`, `session`, `cache`, `resource`, and other built-in objects |
| File service | Database storage or a local file cabinet; image resize, crop, watermark, chunked upload, and fingerprinting |
| Multi-language | Built-in translation management (`sys_trans`) with extensible language packs such as Chinese and English |
| Operations | Management capabilities for cache, monitoring, statistics, DNS, Nginx, NSQ, and parameters |
| Component library | YQWIN-Plus: page framework, forms, grids, trees, dialogs, charts (ECharts/D3/GoJS), Kanban, and Gantt |

## Architecture

```text
Browser / Mobile
  │ HTTP / JSON / File requests
  ▼
UIEIP service (single Go binary)
  ├─ Routing, static assets, templates, and server-side scripts (ES5.1)
  ├─ Data, form, permission, workflow, and SSO engines
  └─ Files, cache/session, logging, and monitoring
  ▼
SQLite (data/yqbase.sqlite) + local file cabinet (files/)
```

- **Server**: Golang, distributed as a single binary with no external runtime dependency.
- **Pages and business logic**: server-side JavaScript (ECMAScript 5.1); `<script runat="server">` executes directly in pages.
- **Front end**: YQWIN-Plus (Vue 3 + TypeScript + Element Plus).
- **Database**: SQLite in this package; the official edition supports PostgreSQL, KingbaseES, and more.
- **Optional components**: Redis (cache/session), NSQ (message queue), Nginx (reverse proxy), and Milvus (vector database).

The basic setup uses only the bundled SQLite database and local file cabinet. Redis, NSQ, Milvus, LLMs, and other external services are needed only when their corresponding features are enabled. See [Architecture](docs/architecture.md) for details.

## Directory layout

```text
yuanqi-open/
├─ uieip-windows.exe       # Windows x64 service binary
├─ uieip-linux-amd         # Linux AMD64 service binary
├─ config_sqlite.json      # Windows config (SQLite, Windows-style paths)
├─ config_sqlite_linux.json # Linux config (SQLite, Linux-style paths)
├─ config.json             # Default configuration
├─ data/
│  └─ yqbase.sqlite        # System database: models, users, permissions, workflows, CMS, etc.
├─ files/                  # File-cabinet metadata (filedb.sqlite) and archived files
├─ web/                    # Site root
│  ├─ adp/                 # Admin console
│  ├─ api/                 # APIs: request .json, implemented by the same-named .html program
│  ├─ cms/                 # Portal templates and pages
│  ├─ login/ account/      # Login and account center
│  ├─ yqvue/               # YQWIN-Plus components and examples
│  ├─ scripts/             # Front-end scripts and static assets
│  ├─ svrfunc/             # Server-side function programs
│  └─ document/            # Built-in product and development docs (Markdown)
├─ docs/                   # MkDocs sources and screenshots
├─ mkdocs.yml              # Documentation site configuration
├─ requirements-docs.txt   # Documentation build dependencies
└─ LICENSE                 # MIT License
```

## This release vs the official edition

> **Cross-platform availability**: The backend service is written in Go and designed for cross-platform deployment on major operating systems, including Windows, Linux, and macOS. The Open edition currently provides Windows x64 and Linux AMD64 packages. To obtain a macOS build, please contact the author. Future releases will continue to expand platform support.

| Item | This release | Official edition |
| --- | --- | --- |
| OS | Windows x64 / Linux AMD64 | Windows / Linux / macOS and others |
| Database | SQLite | SQLite, PostgreSQL, KingbaseES; MySQL, openGauss, GaussDB, OceanBase, and TiDB being adapted |
| Deployment | Single binary, ready after extraction | Service-based and containerized |
| Use cases | Learning, prototyping, and lightweight SMB applications | Production, enterprise, and domestic/localized environments |
| Support | Community | Provided under license |

> Multi-database and enhanced capabilities in the official edition are subject to the actual release and license terms. See [Migration and comparison](docs/migration.md).

## Documentation and tutorials

- **Getting started and troubleshooting**: [Getting started](docs/getting-started.md), [FAQ](docs/faq.md)
- **Architecture and operations**: [Architecture](docs/architecture.md), [Deployment and operations](docs/deploy.md)
- **Scenario tutorials**: [Approval workflow](docs/scenarios/approval-workflow.md), [Customer management app](docs/scenarios/customer-app.md), [Knowledge-base Q&A](docs/scenarios/knowledge-base-qa.md)
- **Versions and migration**: [Migration and comparison](docs/migration.md), [Changelog](web/document/note.md)
- **Built-in documentation**: [web/document/](web/document/) provides detailed material on the server, web framework, SSO, scripting, database, workflow, and more.

The documentation site is built with MkDocs:

```powershell
python -m pip install -r requirements-docs.txt
mkdocs serve    # Local preview: http://127.0.0.1:8000
mkdocs build    # Static site output: site/
```

The generated `site/` directory can be published to any static hosting service. See [Publishing the documentation](docs/deploy.md#文档站mkdocs).

## Topics

`Go` `LLM` `AI Agent` `RAG` `Large Language Model` `AI Framework` `Low-Code` `Low-Code Platform` `Workflow Engine` `Enterprise Application`

## Contributing

Issues, documentation fixes, templates, and component contributions are welcome. When reporting a problem, include your OS version, the relevant **redacted** settings from `config.json`, and console logs.

## License

Released under the **MIT License** and free for commercial use. See [LICENSE](LICENSE) for the full text.

## Disclaimer

1. **The software is provided "as is".** No express or implied warranty of completeness, accuracy, reliability, fitness, or uninterrupted operation is provided. The authors and contributors are not liable for direct or indirect loss arising from use or inability to use the software.
2. **Third-party components require your own licenses.** Vue, Element Plus, ECharts, D3.js, GoJS, TinyMCE, Marked, Bootstrap, Ace, Sortable, vuedraggable, and other components remain under their respective licenses. You must obtain any required commercial licenses directly from the rights holders; this project does not obtain them for you and bears no related fees or liability.
3. **Third-party services must be activated by you.** WeChat login, SMS, email, LLMs, embeddings, Milvus, object storage, and similar services require registration, API keys, verification, and payment on your side. Sample keys in `config.json` are for local demos only and must not be used in production.
4. **Data and security responsibility.** You are responsible for backups, accounts and permissions, network security, compliance review, and content legality. The project is not liable for loss caused by misconfiguration, key leakage, accidental deletion, data loss, downtime, or attacks.
5. **Secondary development and redistribution.** Ensure that modifications, secondary development, and redistribution do not infringe third-party IP, retain the necessary copyright and license notices, and bear the resulting legal responsibility.
6. **Use constitutes acceptance.** By downloading, installing, deploying, or otherwise using this project, you confirm that you have read, understood, and agreed to this disclaimer; if not, stop using it and delete the related files.

> This disclaimer is not legal advice. Consult a qualified professional for licensing and compliance questions.
