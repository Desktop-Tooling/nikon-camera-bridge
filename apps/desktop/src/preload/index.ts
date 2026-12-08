import { contextBridge, ipcRenderer } from 'electron'

type BridgeState = {
  exclusiveAcquired: boolean
  virtualCameraActive: boolean
  lastMessage: string
}

const bridgeApi = {
  getState: (): Promise<BridgeState> => ipcRenderer.invoke('bridge:getState'),
  setExclusive: (acquire: boolean): Promise<BridgeState> =>
    ipcRenderer.invoke('bridge:setExclusive', acquire),
  setVirtualCamera: (active: boolean): Promise<BridgeState> =>
    ipcRenderer.invoke('bridge:setVirtualCamera', active)
}

contextBridge.exposeInMainWorld('bridgeApi', bridgeApi)

contextBridge.exposeInMainWorld('appEssentials', {
  getSnapshot: () => ipcRenderer.invoke('app-essentials:get-snapshot'),
  checkForUpdates: () => ipcRenderer.invoke('app-essentials:check-for-updates'),
  installUpdate: () => ipcRenderer.invoke('app-essentials:install-update'),
  setAutoCheck: (enabled: boolean) => ipcRenderer.invoke('app-essentials:set-auto-check', enabled),
  setVerboseLogging: (enabled: boolean) => ipcRenderer.invoke('app-essentials:set-verbose-logging', enabled),
  copyDebugInfo: () => ipcRenderer.invoke('app-essentials:copy-debug-info'),
  exportDebugDump: (dest?: string) => ipcRenderer.invoke('app-essentials:export-debug-dump', dest),
  openLogFile: () => ipcRenderer.invoke('app-essentials:open-log-file'),
  openLogsFolder: () => ipcRenderer.invoke('app-essentials:open-logs-folder'),
  openExternal: (url: string) => ipcRenderer.invoke('app-essentials:open-external', url),
  readLogTail: (maxLines?: number) => ipcRenderer.invoke('app-essentials:read-log-tail', maxLines),
  logEvent: (level: string, message: string) => ipcRenderer.invoke('app-essentials:log-event', level, message),
})
