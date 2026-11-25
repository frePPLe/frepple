export const OP_MOUNT = 'operationplan:mount-request'
export const OP_MOUNTED = 'operationplan:mounted'
export const OP_UNMOUNT = 'operationplan:unmount-request'
export const OP_UNMOUNTED = 'operationplan:unmounted'

export function requestWidget(type, replyType, payload = {}, timeout = 8000) {
  return new Promise((resolve, reject) => {
    const requestId = `${Date.now()}-${Math.random().toString(36).slice(2)}`
    let timer = null
    function onReply(e) {
      const d = e && e.detail ? e.detail : {}
      if (d.requestId !== requestId) return
      if (timer) clearTimeout(timer)
      document.removeEventListener(replyType, onReply)
      if (d.ok) resolve(d)
      else reject(new Error(d.error || `operationplan widget ${type} failed`))
    }
    document.addEventListener(replyType, onReply)
    timer = setTimeout(() => {
      document.removeEventListener(replyType, onReply)
      reject(new Error(`operationplan widget ${type} timed out`))
    }, timeout)
    document.dispatchEvent(new CustomEvent(type, { detail: { ...payload, requestId } }))
  })
}