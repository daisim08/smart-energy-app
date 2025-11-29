export const getData = (key, fallback = []) => {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch {
    return fallback
  }
}

export const setData = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch (e) { console.error(e) }
}

export const clearData = (key) => {
  try { localStorage.removeItem(key) } catch (e) { console.error(e) }
}

export const addItem = (key, item) => {
  const arr = getData(key, [])
  arr.push(item)
  setData(key, arr)
}

export const deleteItemById = (key, id) => {
  const arr = getData(key, []).filter(i => i.id !== id)
  setData(key, arr)
}

export const exportCSV = (key, filename = `${key}.csv`) => {
  const data = getData(key, [])
  if (!data.length) return alert('No data to export')
  const headers = Object.keys(data[0])
  const rows = data.map(r => headers.map(h => (r[h] ?? '').toString().replaceAll(',', ' ')).join(','))
  const csv = [headers.join(','), ...rows].join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
