import { useEffect, useState } from 'react'

export function useStoredState(key, initial, sanitize = value => value) {
  const [value, setValue] = useState(() => {
    try {
      return sanitize(JSON.parse(localStorage.getItem(key)) ?? initial)
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // The current session continues when browser storage is disabled.
    }
  }, [key, value])
  return [value, setValue]
}

export function useRequest(load, key) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null)
  useEffect(() => {
    const controller = new AbortController()
    load(controller.signal).then(data => {
      if (!controller.signal.aborted) setResult({ key, attempt, data })
    }).catch(() => {
      if (!controller.signal.aborted) setResult({ key, attempt, error: true })
    })
    return () => controller.abort()
  }, [load, key, attempt])
  const current = result?.key === key && result?.attempt === attempt ? result : null
  return { ...current, loading: !current, retry: () => setAttempt(value => value + 1) }
}
