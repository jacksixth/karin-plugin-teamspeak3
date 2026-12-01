import { randomUUID } from "node:crypto"
import { readFileSync, renameSync, rmSync, writeFileSync } from "node:fs"
import { resolve } from "node:path"
import { dirPath, basename } from "./dir.js"
import chokidar from "node-karin/chokidar"
import {
  logger,
  basePath,
  copyConfigSync,
  requireFileSync,
  clearRequireFile,
} from "node-karin"
import type { Config } from "../../config/config/config.d"
export const dir = `${basePath}/${basename}`
export const dirConfig = `${dir}/config`
const configFile = `${dirConfig}/config.json`
let onConfigChange: (() => void) | undefined

const defDir = `${dirPath}/config`
const defConfig = `${defDir}/config`

/**
 * @description 初始化配置文件
 */
copyConfigSync(defConfig, dirConfig, [".json"])

/**
 * @description 配置文件
 */
export const config = (): Config => {
  const cfg = requireFileSync(configFile) as Partial<Config>
  const def = requireFileSync(`${defConfig}/config.json`) as Config
  return { ...def, ...cfg }
}

type ReadConfigResult =
  | { ok: true; config: Partial<Config> }
  | { ok: false; error: unknown }

/**
 * @description 读取原始配置文件 绕过require缓存
 * 解析失败时不能返回空对象 否则写回会丢失用户已有配置
 */
const readConfigFile = (): ReadConfigResult => {
  try {
    const config = JSON.parse(readFileSync(configFile, "utf-8")) as unknown
    if (!config || typeof config !== "object" || Array.isArray(config)) {
      return { ok: false, error: new Error("配置文件内容不是对象") }
    }
    return { ok: true, config: config as Partial<Config> }
  } catch (error) {
    return { ok: false, error }
  }
}

/**
 * @description 写回配置文件并清理缓存
 */
export const writeConfigFile = (cfg: Partial<Config>): boolean => {
  const tempFile = `${configFile}.${randomUUID()}.tmp`
  try {
    writeFileSync(tempFile, `${JSON.stringify(cfg, null, 2)}\n`, { mode: 0o600 })
    renameSync(tempFile, configFile)
  } catch (error) {
    logger.error("ts3 配置文件写入失败:", error)
    try {
      rmSync(tempFile, { force: true })
    } catch (cleanupError) {
      logger.error("ts3 临时配置文件清理失败:", cleanupError)
    }
    return false
  }
  clearRequireFile(configFile)
  onConfigChange?.()
  return true
}

export type NoticeGroupResult =
  | "added"
  | "removed"
  | "exists"
  | "missing"
  | "read-error"
  | "write-error"

/**
 * @description 开启/关闭某个群的ts通知
 * @param groupId 群号 QQBot适配器下为群openid
 * @param enable true开启 false关闭
 */
export const setNoticeGroup = (
  groupId: string,
  enable: boolean,
): NoticeGroupResult => {
  if (!groupId) return "missing"
  const read = readConfigFile()
  if (!read.ok) {
    logger.error("ts3 配置文件读取失败:", read.error)
    return "read-error"
  }
  const cfg = read.config
  const defaultConfig = requireFileSync(`${defConfig}/config.json`) as Config
  const storedGroups = cfg.NOTICE_GROUP_NO ?? defaultConfig.NOTICE_GROUP_NO
  if (!Array.isArray(storedGroups)) return "read-error"
  const groups = [...new Set(storedGroups.map(String))]
  if (enable) {
    if (groups.includes(groupId)) return "exists"
    groups.push(groupId)
  } else {
    const index = groups.indexOf(groupId)
    if (index === -1) return "missing"
    groups.splice(index, 1)
  }
  cfg.NOTICE_GROUP_NO = groups
  if (!writeConfigFile(cfg)) return "write-error"
  return enable ? "added" : "removed"
}

/**
 * @description package.json
 */
export const pkg = () => requireFileSync(`${dirPath}/package.json`)

export const watchConfig = (onChange: () => void) => {
  onConfigChange = onChange
  const watchedFile = resolve(configFile)
  const reload = () => {
    clearRequireFile(configFile)
    onChange()
  }
  const reloadConfigFile = (file: string) => {
    if (resolve(file) === watchedFile) reload()
  }
  // Watch the directory so atomic replacement does not detach the watcher.
  chokidar.watch(dirConfig, {
    depth: 0,
    ignoreInitial: true,
    awaitWriteFinish: { stabilityThreshold: 150, pollInterval: 50 },
  })
    .on("change", reloadConfigFile)
    .on("add", reloadConfigFile)
    .on("ready", reload)
    .on("error", () => logger.error("ts3 配置文件监听失败"))
}
