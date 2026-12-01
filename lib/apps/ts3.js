import { QueryProtocol, TeamSpeak } from "ts3-nodejs-library";
import { config, watchConfig } from "../utils/config.js";
import { escapeMarkdown } from "../utils/markdown.js";
import karin, { logger, segment, app } from "node-karin";
import moment from "node-karin/moment";
import express from "node-karin/express";
const loggerPluginName = logger.chalk.hex("#90CAF9")(" ===== ts3 ===== ");
const unavailableMessage = "TS3 服务器暂时不可用";
const notices = {
    join: { title: "🟢 用户上线", action: "进入了 TS 服务器" },
    leave: { title: "⚪ 用户下线", action: "离开了 TS 服务器" },
    move: { title: "🔀 切换频道", action: "移动到了频道" },
};
const connectionSettings = (cfg) => {
    const protocol = QueryProtocol[cfg.PROTOCOL];
    const queryport = Number(cfg.QUERY_PORT);
    const serverport = Number(cfg.SERVER_PORT);
    const retries = Number(cfg.RECONNECT_TIMER);
    if ((protocol !== QueryProtocol.RAW && protocol !== QueryProtocol.SSH) ||
        ![queryport, serverport].every(port => Number.isInteger(port) && port > 0 && port <= 65535) ||
        !Number.isInteger(retries) || retries < -1) {
        throw new Error("TS3 连接配置无效");
    }
    return {
        server: {
            host: cfg.HOST,
            protocol,
            queryport,
            serverport,
            username: cfg.USERNAME,
            password: cfg.PASSWORD,
            nickname: cfg.NICKNAME,
        },
        retries,
    };
};
const withTimeout = async (operation, ms, message) => {
    let timer;
    try {
        return await Promise.race([
            operation,
            new Promise((_resolve, reject) => {
                timer = setTimeout(() => reject(new Error(message)), ms);
            }),
        ]);
    }
    finally {
        clearTimeout(timer);
    }
};
class Ts3 {
    connection;
    ready = false;
    retryTimer;
    settings;
    reload = () => {
        try {
            const settings = connectionSettings(config());
            if (JSON.stringify(this.settings) === JSON.stringify(settings))
                return;
            this.stop();
            this.settings = settings;
            this.connect(settings, settings.retries);
        }
        catch {
            logger.error(loggerPluginName + "TS3 配置读取失败或连接参数无效");
        }
    };
    stop() {
        clearTimeout(this.retryTimer);
        const connection = this.connection;
        this.connection = undefined;
        this.ready = false;
        if (connection) {
            try {
                connection.forceQuit();
            }
            catch {
                logger.error(loggerPluginName + "关闭 TS3 连接失败");
            }
        }
    }
    async connect(settings, retries, retry = false) {
        const connection = new TeamSpeak({ ...settings.server, autoConnect: false });
        this.connection = connection;
        const reconnect = (remaining) => {
            this.stop();
            if (remaining === 0)
                return;
            this.retryTimer = setTimeout(() => {
                this.connect(settings, remaining === -1 ? -1 : remaining - 1, true);
            }, 1000);
        };
        connection.on("close", () => {
            if (this.connection !== connection || !this.ready)
                return;
            logger.error(loggerPluginName + "TS3 连接断开");
            reconnect(settings.retries);
        });
        connection.on("error", (error) => {
            if (this.connection === connection && this.ready) {
                logger.error(loggerPluginName + "TS3 连接出错", error);
            }
        });
        try {
            logger.info(loggerPluginName + (retry ? "正在重连 TS3..." : "开始连接 TS3..."));
            await withTimeout(connection.connect(), 15_000, "TS3 连接超时");
        }
        catch (error) {
            if (this.connection === connection) {
                logger.error(loggerPluginName + "TS3 连接失败", error);
                reconnect(retries);
            }
            return;
        }
        if (this.connection !== connection)
            return;
        this.ready = true;
        logger.info(loggerPluginName + (retry ? "TS3 重连成功" : "TS3 连接成功"));
        const notify = (nickname, event, channel) => {
            if (this.connection !== connection || !this.ready)
                return;
            this.notify(nickname, event, channel).catch(error => {
                logger.error(loggerPluginName + "TS3 通知发送失败", error);
            });
        };
        connection.on("clientconnect", ({ client }) => notify(client.nickname, "join"));
        connection.on("clientdisconnect", ({ client }) => {
            if (client)
                notify(client.nickname, "leave");
        });
        connection.on("clientmoved", ({ client, channel }) => {
            if (client)
                notify(client.nickname, "move", channel.name);
        });
    }
    async notify(nickname, event, channel) {
        const cfg = config();
        if (event === "move" && String(cfg.ENABLE_CHANNEL_MOVE_NOTIFY) !== "true")
            return;
        if (nickname === cfg.NICKNAME || cfg.DIS_NOTIFY_NAME_LIST.includes(nickname))
            return;
        const { title, action } = notices[event];
        const message = `${nickname} ${action}${channel === undefined ? "" : ` ${channel}`}`;
        logger.info(loggerPluginName + message);
        const bots = karin.getBotAll().filter(bot => bot.account.selfId !== "console");
        if (bots.length === 0)
            return;
        const details = [`**用户**：${escapeMarkdown(nickname)}`];
        if (channel !== undefined)
            details.push(`**目标频道**：${escapeMarkdown(channel)}`);
        const markdown = `## ${title}\n\n${details.join("\n\n")}`;
        const groupIds = new Set(cfg.NOTICE_GROUP_NO.map(String));
        await Promise.all([...groupIds].map(async (groupId) => {
            const contact = karin.contact("group", groupId);
            for (const bot of bots) {
                const botId = bot.account.selfId;
                try {
                    const element = bot.adapter.protocol === "qqbot" ? segment.markdown(markdown) : segment.text(message);
                    const result = await karin.sendMsg(botId, contact, element);
                    if (result?.messageId)
                        return;
                }
                catch (error) {
                    logger.error(loggerPluginName + `Bot ${botId} 发送 TS3 通知失败`, error);
                }
            }
            logger.warn(loggerPluginName + `无法向群 ${groupId} 发送 TS3 通知`);
        }));
    }
    async getStatus() {
        const connection = this.connection;
        if (!connection || !this.ready)
            return null;
        const cfg = config();
        const excluded = new Set([cfg.NICKNAME, ...cfg.DIS_NOTIFY_NAME_LIST]);
        const [channels, clients] = await withTimeout(Promise.all([connection.channelList(), connection.clientList()]), 10_000, "TS3 在线人数查询超时");
        if (connection !== this.connection || !this.ready)
            throw new Error(unavailableMessage);
        const now = moment();
        const clientsByChannel = new Map(channels.map(channel => [channel.cid, []]));
        let count = 0;
        for (const client of clients) {
            const group = clientsByChannel.get(client.cid);
            if (!group || excluded.has(client.nickname))
                continue;
            const connected = moment.unix(client.lastconnected);
            const seconds = now.diff(connected, "second");
            group.push({
                nickName: client.nickname,
                lastconnected: connected.format("YYYY-MM-DD HH:mm:ss"),
                connectTime: `${Math.floor(seconds / 60)}:${seconds % 60}`,
            });
            count += 1;
        }
        return {
            name: cfg.SERVER_NAME || cfg.HOST,
            channels: channels.map(channel => ({
                name: channel.name,
                clients: clientsByChannel.get(channel.cid) ?? [],
            })),
            count,
        };
    }
    async getAllChannelList(markdown = false) {
        const status = await this.getStatus();
        if (!status)
            return;
        const channels = status.channels.filter(channel => channel.clients.length > 0);
        if (markdown) {
            const lines = [
                `## 🎧 ${escapeMarkdown(status.name)}`,
                "",
                status.count === 0
                    ? "⚪ 暂无在线用户"
                    : `🟢 **${status.count} 人在线** · ${channels.length} 个活跃频道`,
            ];
            for (const channel of channels) {
                lines.push("", `**🔊 ${escapeMarkdown(channel.name)}** · ${channel.clients.length} 人`, "");
                for (const client of channel.clients) {
                    const [minutes, seconds] = client.connectTime.split(":");
                    lines.push(`- ${escapeMarkdown(client.nickName)} · \`${minutes}:${seconds.padStart(2, "0")}\``);
                }
            }
            return lines.join("\n");
        }
        const lines = [
            `【${status.name}】`,
            `当前在线 ${status.count} 人（仅展示有人的频道）`,
        ];
        for (const channel of channels) {
            lines.push("", `■ ${channel.name}`);
            for (const client of channel.clients) {
                lines.push(`- ${client.nickName} (${client.connectTime})`);
            }
        }
        return lines.join("\n");
    }
}
const teamspeak3 = new Ts3();
watchConfig(teamspeak3.reload);
export const getAllUserList = async () => {
    const status = await teamspeak3.getStatus();
    if (!status)
        return null;
    const { name, channels, count } = status;
    const byName = new Map();
    for (const channel of channels) {
        const clients = byName.get(channel.name);
        if (clients) {
            for (const client of channel.clients)
                clients.push(client);
        }
        else {
            byName.set(channel.name, channel.clients);
        }
    }
    return { name, res: Object.fromEntries(byName), count };
};
const router = express.Router();
router.get("/getAllUserList", async (_req, res) => {
    try {
        const result = await getAllUserList();
        if (result) {
            res.json(result);
        }
        else {
            res.status(503).json({ error: unavailableMessage });
        }
    }
    catch (error) {
        logger.error(loggerPluginName + "查询 TS3 在线人数失败", error);
        res.status(503).json({ error: unavailableMessage });
    }
});
app.use("/api/teamspeak", router);
export default teamspeak3;
