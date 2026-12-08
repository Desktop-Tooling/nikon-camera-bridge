import './style.css'
import { mountUpdatesDiagnosticsPanel } from '@dev-centr/configui-web/dom'

const statusEl = document.querySelector<HTMLParagraphElement>('#status')!
const exclusiveBtn = document.querySelector<HTMLButtonElement>('#exclusive')!
const virtualBtn = document.querySelector<HTMLButtonElement>('#virtual')!

async function refresh(): Promise<void> {
  const s = await window.bridgeApi.getState()
  statusEl.textContent = s.lastMessage
  exclusiveBtn.textContent = s.exclusiveAcquired ? 'Release exclusive (stub)' : 'Acquire exclusive (stub)'
  virtualBtn.textContent = s.virtualCameraActive ? 'Stop virtual camera (stub)' : 'Start virtual camera (stub)'
}

exclusiveBtn.addEventListener('click', async () => {
  const s = await window.bridgeApi.getState()
  await window.bridgeApi.setExclusive(!s.exclusiveAcquired)
  await refresh()
})

virtualBtn.addEventListener('click', async () => {
  const s = await window.bridgeApi.getState()
  await window.bridgeApi.setVirtualCamera(!s.virtualCameraActive)
  await refresh()
})

void refresh()

const updatesHost = document.querySelector<HTMLElement>('#updates-diagnostics-host')
const essentialsBridge = (
  window as unknown as {
    appEssentials?: Parameters<typeof mountUpdatesDiagnosticsPanel>[1]['bridge']
  }
).appEssentials
if (updatesHost && essentialsBridge) {
  mountUpdatesDiagnosticsPanel(updatesHost, {
    bridge: essentialsBridge,
    onOpenExternal: (url) => {
      void essentialsBridge.openExternal?.(url)
    },
  })
}
