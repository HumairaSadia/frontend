import { useState, useEffect, useCallback } from 'react'
import { fetchResources } from '../services/api'

export function useResources() {
  const [resources, setResources] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchResources()
      setResources(Array.isArray(data) ? data : data.resources || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  return { resources, loading, error, refetch: load }
}
