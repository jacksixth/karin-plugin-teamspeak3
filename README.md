# karin-plugin-teamspeak3

karin 下的 [teamspeak](https://www.teamspeak.com/zh-CN/) 插件，使用 ts 开发。
需要搭配 [karin](https://karin.fun/) 使用。
在用户进入离开 ts 服务器时在群里发送用户进出提示
也会响应 QQ 群或私聊的 `人数` 命令发送当前服务器内有人在的频道的人数和进入时长

# 使用方法

1. 安装该插件
   - `包管理器` 可以通过 `pnpm add karin-plugin-teamspeak@latest -w` 安装
   - `使用编译产物` 可以 clone 该仓库的 build 分支 `git clone --depth=1 -b build https://github.com/jacksixth/karin-plugin-teamspeak3.git ./plugins/karin-plugin-teamspeak/`，然后通过运行 `pnpm install --filter=karin-plugin-teamspeak` 安装
2. 运行 `npx karin .`
3. 在 karin web 界面的插件页签中配置该插件
4. 保存配置后查看命令行是否成功连接服务器

# 官BOT获取QQ群群号
 - 官BOT无法使用正常的群号，需要使用获取到的群号（群 openid）。
 - 现在可以直接在需要通知的群聊中由群主或管理员发送 `开启ts通知`，插件会自动把该群的群号写入配置，无需手动复制。
 - 也可以在群聊中发送 `人数`，触发插件后命令行会打印出该群的群号，手动填入配置即可。
   ![1782722127619](image/README/1782722127619.png)

# 功能

1. 监听 ts 服务器用户进入离开事件，在配置的群聊里发送用户进出提示 如:`xxx进入ts`、`xxx离开ts`
2. 在群聊或私聊发送`人数`时，发送当前服务器内有人在的频道的人数和进入时长 如：
   ```
   【服务器名】
   当前在线 4 人（仅展示有人的频道）

   ■ 聊天听歌等待区
   - BOT (29005287:9)
   - xxx (0:4)

   ■ fps2
   - xxx (0:31)

   ■ fps3
   - xxx (96:31)
   ```
3. 群主或管理员可在群聊中发送 `开启ts通知` / `关闭ts通知`，自动把本群加入/移出 TS 进出通知列表（QQBot 适配器下保存的是群 openid）。
   - 以上指令前缀支持 `/` 或 `#`，例如 `/开启ts通知`、`#人数`。
4. 可以通过调用接口 `/api/teamspeak/getAllUserList` 获取各频道的在线用户和连接时长，包括空频道。同名频道的用户会合并到同一个键。服务器未连接或查询失败时返回 HTTP `503` 和 `{"error":"TS3 服务器暂时不可用"}`。成功时返回：

```
{
  name: "配置内的服务器名或host",
  res: {
   频道1:[{
      nickName:"xxx", //昵称
      lastconnected: "YYYY-MM-DD HH:mm:ss", //上次连接进来的时间
      connectTime:"", //已经连接的时间 - 单位分:秒
   },{},...],
   频道2:[{}],
   频道3:[{}],
   ...
   },
   count: 4 // 总在线人数
}
```
