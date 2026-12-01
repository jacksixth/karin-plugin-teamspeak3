# Changelog


## [1.15.0](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.14.0...v1.15.0) (2026-12-01)


### Features

* **ts3:** 增强 TS3 连接和通知功能，支持 Markdown 格式输出 ([a51ce89](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/a51ce89d68cfa72171d610edf40c617d7ec64568))

## [1.14.0](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.13.0...v1.14.0) (2026-11-23)


### Features

* **ts3:** 添加群聊TS通知功能，支持群主和管理员通过指令开启或关闭通知 ([3c3ff6e](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/3c3ff6e1c8323bd78ded3d3bc346edc15b29641e))


### Bug Fixes

* **ts3:** 修复了部分bug ([3c3ff6e](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/3c3ff6e1c8323bd78ded3d3bc346edc15b29641e))

## [1.13.0](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.12.0...v1.13.0) (2026-06-29)


### Features

* **ts3:** 优化消息发送逻辑，支持不同协议的消息格式。区分官BOT和其他，官BOT使用markdown'格式发信息 ([a9d1060](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/a9d1060d11dc0c619017662577c4a82ab3deddfe))

## [1.12.0](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.11.5...v1.12.0) (2026-06-29)


### Features

* **config:** 添加插件名称和描述信息 ([330addc](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/330addc37c73489907d2b5696db446d6d9ad3580))

## [1.11.5](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.11.4...v1.11.5) (2026-06-29)


### Bug Fixes

* **config:** 修正通知群号类型为字符串数组 ([07e1589](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/07e158932af1d71a796c345e5b4c0aad3c7a3269))

## [1.11.4](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.11.3...v1.11.4) (2026-06-29)


### Bug Fixes

* **README:** 更新获取QQ群号的说明并添加示例图片 ([d1624cf](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/d1624cfd869b7de8d8b0058e00324788a2016ccf))
* **ts3:** 优化用户进入、离开和移动频道时的通知逻辑 ([126b052](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/126b052dfeb2b97ae1267e5ad925ad1f5ec28b93))

## [1.11.3](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.11.2...v1.11.3) (2026-06-29)


### Bug Fixes

* **ts3:** 移除未使用的渲染器代码，简化频道人数获取逻辑 ([2bcd448](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/2bcd44829768672d169acf0e0f4ff1f0496902ca))

## [1.11.2](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.11.1...v1.11.2) (2026-06-29)


### Bug Fixes

* **ts3:** 修改频道列表回复格式为Markdown ([be86ca3](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/be86ca34ed0eb3911538d0d691acfc1904a0848c))

## [1.11.1](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.11.0...v1.11.1) (2026-06-29)


### Bug Fixes

* 回滚代码 ([5f48094](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/5f48094a4566011304a484316f7ebe429ed06bcb))

## [1.11.0](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.10.0...v1.11.0) (2026-05-12)


### Features

* **config:** 添加 web配置页面（仅开发了页面） ([0194407](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/0194407a7f0c0cbb62f9125046c439ebb035b2f1))
* **deps:** 升级依赖包版本 ([364d990](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/364d990733a36836f0c4478803b65722d8871607))
* **package:** 发布版本 ([cc1e5b0](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/cc1e5b055ac5220ff6772c7666c9102dcb97a561))
* **package:** 回滚到1.9.0的代码并将ts连接器改回去并更新到最新版 ([2850aa8](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/2850aa8b6e5f1ae310b3ee4a69e7c42e92248d75))
* **ts3:** 优化 TS3 服务器列表展示效果及配置流程 ([4cd4da8](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/4cd4da8dbfea92288ef82753418f5b056d67c5f9))
* **ts3:** 优化日志输出并添加在线用户接口 ([6c63627](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/6c63627d43123d9dd3a51aa3fff6c08cecdbe864))
* **ts3:** 添加关闭连接和重新连接方法 ([eaf792f](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/eaf792f7274f4db6bab0fbf002d50798893d114a))
* 发版test ([491eedf](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/491eedfc8695a39395f6170b706a2afe6b79be7a))
* 更新npm包 ([e7833c5](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/e7833c5d68b3df4764a69d5e933261f52786769e))
* 添加 web 配置文件 ([4576244](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/4576244a6d63fbd9b3425e1b863c67909c366fe6))
* 添加移动频道播报功能 ([294f6c7](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/294f6c76e8896a03772e9d76d5af4526c746677e))


### Bug Fixes

* action 修改 ([9979cdd](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/9979cdd23a54f636b70fa91c0fb3a24776b1d875))
* **apps:** 注释掉渲染器连接检测代码-取消使用渲染器 ([ea6ffca](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/ea6ffca8ca1c9105e2769f09c4beca478bed1962))
* **config:** 修复配置页面读取的不是最新的配置 ([12afc72](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/12afc72a15bf92ea097ef22fc55fe1e57fd09ef4))
* **package:** 更新 package.json 文件 ([768f35c](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/768f35c589750dbb1f4172382a3eebbee9f0c4d6))
* **package:** 更新版本号到1.11.1 ([187fc67](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/187fc678d799b6e52fec4c3ea3b284431f7435ff))
* **README:** 更新 Teamspeak 插件功能说明 ([9d407ad](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/9d407ad237aeb40b4a79a49c626c580d5aac293a))
* **ts3:** API 路由挂载地址更改和静态资源服务路径更改 ([45d5f89](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/45d5f899b8c8dc3c938f1045957e06f1faf90a13))
* **ts3:** 优化 getLastConnectedTime 格式 ([9cdd0a9](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/9cdd0a953e2104a4387adb47bf33530eb9a3d0aa))
* **ts3:** 优化 TS3 服务器连接和断开连接的处理 ([78092f0](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/78092f0416d2441d2a3a62b82a62e3b57e63fec6))
* **ts3:** 优化重连机制 ([41e3f83](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/41e3f83b257f4af7ca66ad5f5288fdc5d580c2e2))
* **ts3:** 优化重连逻辑并处理频道列表获取异常 ([6beed64](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/6beed6428e388c796eaeda125d3ca3317079cd92))
* **ts3:** 修复getAllUserList 仅返回一个频道人数的bug ([8609c7a](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/8609c7a23dca8983a1bddfb374ca9b79a0215bb4))
* **ts3:** 修复配置加载导致的引用错误 ([e3cb574](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/e3cb5746c7886e9cb5edc58e07ac110539259de3))
* **ts3:** 移除未使用的重连方法、删除连接出错时的重连 ([e80e0aa](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/e80e0aae8c81816debf9f23b74f933c68cad5b08))
* **utils/config:** 监测配置文件变化后自动重新初始化 teamspeak3 ([847f272](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/847f2725f9c18382ed8b21b295cf006357e4b55f))
* **web.config:** 更新 teamspeak 服务器地址输入支持域名 ([10b66cd](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/10b66cd31e83326b4621c061d597dec6b8708c10))
* 跳过类型库检查以提高编译效率 ([e8003ae](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/e8003ae133a4581d1c711d2cfcba8bb2d1af8005))
* 重构日志输出格式 ([2efa650](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/2efa650cb36ce3d9f60e29ace27cda9244a80244))

## [1.11.2](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.10.1...v1.10.2) (2026-05-12)

回滚版本到1.9.0的代码并重新使用 ts3-nodejs-library 库

## [1.10.2](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.10.1...v1.10.2) (2026-04-21)

### Bug Fixes

***ts3:** 修复Teamspeak服务器连接问题 ([1e03e5e](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/1e03e5e7c8dc8c9a6ea01ec7f4905e922527b891))

## [1.10.1](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.10.0...v1.10.1) (2026-04-21)

### Bug Fixes

***ts3:** 添加TeamSpeak连接初始化 ([606bb88](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/606bb88e3a4ba32da2e4dbbca15c5edb03c32b36))

## [1.10.0](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.9.1...v1.10.0) (2026-04-21)

### Features

***ts3:** 更换TeamSpeak库为teamspeak.js并优化连接逻辑 ([3e28749](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/3e28749f461d3ba7bee9b6bfc99efec7b1080326))

## [1.9.1](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.9.0...v1.9.1) (2026-04-20)

### Bug Fixes

***ts3:** 移除未使用的重连方法、删除连接出错时的重连 ([e80e0aa](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/e80e0aae8c81816debf9f23b74f933c68cad5b08))

## [1.9.0](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.8.0...v1.9.0) (2026-04-20)

### Features

* 更新npm包 ([e7833c5](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/e7833c5d68b3df4764a69d5e933261f52786769e))

## [1.8.0](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.7.0...v1.8.0) (2026-04-20)

### Features

* 发版test ([491eedf](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/491eedfc8695a39395f6170b706a2afe6b79be7a))

## [1.7.0](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.6.0...v1.7.0) (2026-04-20)

### Features

***package:** 发布版本 ([cc1e5b0](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/cc1e5b055ac5220ff6772c7666c9102dcb97a561))

## [1.6.0](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.5.9...v1.6.0) (2025-08-01)

### Features

* 添加移动频道播报功能 ([294f6c7](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/294f6c76e8896a03772e9d76d5af4526c746677e))

### Bug Fixes

* 跳过类型库检查以提高编译效率 ([e8003ae](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/e8003ae133a4581d1c711d2cfcba8bb2d1af8005))

## [1.5.9](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.5.8...v1.5.9) (2025-03-12)

### Bug Fixes

***config:** 修复配置页面读取的不是最新的配置 ([12afc72](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/12afc72a15bf92ea097ef22fc55fe1e57fd09ef4))

## [1.5.8](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.5.7...v1.5.8) (2025-03-05)

### Bug Fixes

* 重构日志输出格式 ([2efa650](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/2efa650cb36ce3d9f60e29ace27cda9244a80244))

## [1.5.7](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.5.6...v1.5.7) (2025-03-03)

### Bug Fixes

***ts3:** 优化 TS3 服务器连接和断开连接的处理 ([78092f0](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/78092f0416d2441d2a3a62b82a62e3b57e63fec6))

## [1.5.6](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.5.5...v1.5.6) (2025-03-03)

### Bug Fixes

***README:** 更新 Teamspeak 插件功能说明 ([9d407ad](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/9d407ad237aeb40b4a79a49c626c580d5aac293a))

## [1.5.5](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.5.4...v1.5.5) (2025-02-24)

### Bug Fixes

***ts3:** 优化重连逻辑并处理频道列表获取异常 ([6beed64](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/6beed6428e388c796eaeda125d3ca3317079cd92))

## [1.5.4](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.5.3...v1.5.4) (2025-02-24)

### Bug Fixes

***ts3:** 优化重连机制 ([41e3f83](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/41e3f83b257f4af7ca66ad5f5288fdc5d580c2e2))

## [1.5.3](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.5.2...v1.5.3) (2025-02-24)

### Bug Fixes

***ts3:** API 路由挂载地址更改和静态资源服务路径更改 ([45d5f89](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/45d5f899b8c8dc3c938f1045957e06f1faf90a13))

## [1.5.2](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.5.1...v1.5.2) (2025-02-23)

### Bug Fixes

***ts3:** 优化 getLastConnectedTime 格式 ([9cdd0a9](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/9cdd0a953e2104a4387adb47bf33530eb9a3d0aa))

## [1.5.1](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.5.0...v1.5.1) (2025-02-23)

### Bug Fixes

***ts3:** 修复getAllUserList 仅返回一个频道人数的bug ([8609c7a](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/8609c7a23dca8983a1bddfb374ca9b79a0215bb4))

## [1.5.0](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.4.1...v1.5.0) (2025-02-23)

### Features

***ts3:** 优化日志输出并添加在线用户接口 ([6c63627](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/6c63627d43123d9dd3a51aa3fff6c08cecdbe864))

## [1.4.1](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.4.0...v1.4.1) (2025-02-22)

### Bug Fixes

***apps:** 注释掉渲染器连接检测代码-取消使用渲染器 ([ea6ffca](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/ea6ffca8ca1c9105e2769f09c4beca478bed1962))

## [1.4.0](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.3.4...v1.4.0) (2025-02-22)

### Features

***ts3:** 优化 TS3 服务器列表展示效果及配置流程 ([4cd4da8](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/4cd4da8dbfea92288ef82753418f5b056d67c5f9))

## [1.3.4](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.3.3...v1.3.4) (2025-02-22)

### Bug Fixes

***package:** 更新 package.json 文件 ([768f35c](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/768f35c589750dbb1f4172382a3eebbee9f0c4d6))

## [1.3.3](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.3.2...v1.3.3) (2025-02-22)

### Bug Fixes

***web.config:** 更新 teamspeak 服务器地址输入支持域名 ([10b66cd](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/10b66cd31e83326b4621c061d597dec6b8708c10))

## [1.3.2](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.3.1...v1.3.2) (2025-02-22)

### Bug Fixes

***ts3:** 修复配置加载导致的引用错误 ([e3cb574](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/e3cb5746c7886e9cb5edc58e07ac110539259de3))

## [1.3.1](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.3.0...v1.3.1) (2025-02-22)

### Bug Fixes

***utils/config:** 监测配置文件变化后自动重新初始化 teamspeak3 ([847f272](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/847f2725f9c18382ed8b21b295cf006357e4b55f))

## [1.3.0](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.2.0...v1.3.0) (2025-02-22)

### Features

***config:** 添加 web配置页面（仅开发了页面） ([0194407](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/0194407a7f0c0cbb62f9125046c439ebb035b2f1))

## [1.2.0](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.1.0...v1.2.0) (2025-02-19)

### Features

* 添加 web 配置文件 ([4576244](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/4576244a6d63fbd9b3425e1b863c67909c366fe6))

## [1.1.0](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.0.1...v1.1.0) (2025-02-19)

### Features

***ts3:** 添加关闭连接和重新连接方法 ([eaf792f](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/eaf792f7274f4db6bab0fbf002d50798893d114a))

## [1.0.1](https://github.com/jacksixth/karin-plugin-teamspeak3/compare/v1.0.0...v1.0.1) (2025-02-19)

### Bug Fixes

* action 修改 ([9979cdd](https://github.com/jacksixth/karin-plugin-teamspeak3/commit/9979cdd23a54f636b70fa91c0fb3a24776b1d875))

## 1.2.2 (2025-02-19)

配置文件由 yaml 改为使用 json

## 1.2.1 (2025-02-18)

测试 github action

## 1.2.0 (2025-02-18)

更改为 npm 包

## 1.1.0 (2025-01-15)

适配 karin 1.0.3 版本

## 1.0.0 (2025-01-10)

完成功能
