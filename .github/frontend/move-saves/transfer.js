// Installed only on the paired origins. The sender is the old Netlify address.
'use strict';
(async function move({id, old, next, keys, planStore}) {
  if (window.top !== window || ![old, next].includes(location.origin)) return
  const original = location.origin === old
  const message = document.querySelector('#message')
  const action = document.querySelector('#action')
  const link = document.querySelector('#continue')
  const target = new URL(next)
  const pattern = new RegExp('^(?:' + keys + ')$')
  const validKey = key => typeof key === 'string' && key.length <= 256 && pattern.test(key)
  const validPlan = plan => plan && typeof plan.id === 'string' && plan.id === 'plan:' + plan.targetId &&
    typeof plan.targetId === 'string' && Array.isArray(plan.items) && typeof plan.releaseId === 'string' && typeof plan.updatedAt === 'string'
  const openPlans = create => new Promise((resolve, reject) => {
    const request = indexedDB.open('intellectual-atlas-personal', 10)
    request.onblocked = () => reject(Error('database busy'))
    request.onerror = () => reject(request.error)
    request.onupgradeneeded = event => {
      if (!create || event.oldVersion !== 0) {
        request.transaction.abort()
        if (!create && event.oldVersion === 0) resolve(null)
        return
      }
      const plans = request.result.createObjectStore('plans', {keyPath:'id'})
      plans.createIndex('targetId', 'targetId')
      plans.createIndex('updatedAt', 'updatedAt')
    }
    request.onsuccess = () => resolve(request.result)
  })
  const transact = async rows => {
    const db = await openPlans(!!rows)
    if (!db) return []
    try {
      return await new Promise((resolve,reject) => {
        const tx = db.transaction('plans',rows ? 'readwrite':'readonly')
        const table = tx.objectStore('plans')
        const scan = table.getAll()
        let result = []
        scan.onsuccess = () => {
          result = scan.result
          if (!rows) return
          const existing = new Set(result.map(row => row.id))
          for (const row of rows) if (!existing.has(row.id)) table.add(row)
        }
        tx.onabort = () => reject(Error('transfer aborted'))
        tx.oncomplete = () => resolve(result)
      })
    } finally { db.close() }
  }
  function validate(rows) {
    if (!Array.isArray(rows) || rows.length > 5000 || JSON.stringify(rows).length > 12000000 ||
        !rows.every(row => planStore ? validPlan(row) :
          Array.isArray(row) && row.length === 2 && validKey(row[0]) && typeof row[1] === 'string')) throw Error('invalid browser data')
  }
  const read = async () => {
    const rows = planStore ? await transact(null) :
      Object.keys(localStorage).filter(validKey).map(key => [key,localStorage.getItem(key)])
    validate(rows)
    return rows
  }
  async function restore(rows) {
    validate(rows)
    if (planStore) {
      const before = await transact(rows)
      return rows.filter(r => before.some(b => b.id === r.id)).length
    }
    const written = []
    let kept = 0
    try {
      for (const [key,value] of rows) {
        if (localStorage.getItem(key) !== null) { kept++; continue }
        localStorage.setItem(key,value)
        written.push([key,value])
        if (localStorage.getItem(key) !== value) throw Error('storage write failed')
      }
    } catch (error) {
      for (const [key,value] of written) if (localStorage.getItem(key) === value) localStorage.removeItem(key)
      throw error
    }
    return kept
  }
  if (original) {
    target.pathname = location.pathname
    target.search = location.search
    target.hash = location.hash
    link.href = target.href
    let rows
    try { rows = await read() } catch {
      message.textContent = 'This browser could not open your saved data. Keep the original site data and try again here after enabling storage.'
      return
    }
    if (!rows.length) { location.replace(target.href); return }
    message.textContent = 'Saved progress is available in this browser. Copy it to the new address in a separate tab. Your originals will stay here.'
    action.hidden = false
    let child
    action.addEventListener('click', () => {
      child = window.open(next + '/move-saves/', '_blank')
      message.textContent = child ? 'Confirm the copy in the new tab. Then return here to continue with your original link.' : 'Allow the new tab to open, then try again.'
    })
    window.addEventListener('message', event => {
      if (!child || event.origin !== next || event.source !== child || event.data?.id !== id) return
      if (event.data.type === 'ready') child.postMessage({id, type:'offer', rows},next)
      if (event.data.type === 'copied') {
        message.textContent = 'Transfer complete. Existing progress at the new address was preserved. You can continue with your original link.'
        child = null
      }
    })
  } else {
    link.href = next + '/'
    if (!opener) { message.textContent = 'Start the transfer in the browser where you used the old address.'; return }
    const sender = opener
    let offered = false
    window.addEventListener('message', event => {
      if (offered || event.origin !== old || event.source !== sender || event.data?.id !== id || event.data.type !== 'offer') return
      const rows = event.data.rows
      try { validate(rows) } catch { message.textContent = 'The saved data could not be verified. Nothing was imported.'; return }
      offered = true
      message.textContent = 'Copy saved data from ' + new URL(old).hostname + '? Existing entries here will be kept.'
      action.hidden = false
      action.addEventListener('click', async () => {
        action.disabled = true
        try {
          const kept = await restore(rows)
          message.textContent = 'Copied ' + (rows.length-kept) + ' entries. Kept ' + kept + ' existing entries. Return to the original tab to follow your link.'
          sender.postMessage({id,type:'copied'},old)
        } catch {
          message.textContent = 'Unable to finish the copy. Your originals are safe. Check available browser storage before trying again.'
          action.disabled = false
        }
      })
    })
    sender.postMessage({id,type:'ready'},old)
  }
})({"id":"drew-site-design-library","old":"https://drew-site-design-library.netlify.app","next":"https://designs.drewwalsh.com","keys":"design-library:(?:03:saved|06:saved|11:shipments|12:notes|13:scenes|15:events|21:basket|22:bag|23:bag|26:packed|26:saved|30:saved|33:machine|35:notes|35:saved|39:guestbook|42:pages|76:itinerary|78:favourites|79:sequence|82:section|83:path|88:cabinet|89:show|91:patches|93:constellation|94:arrangement|99:edition)","planStore":false})
