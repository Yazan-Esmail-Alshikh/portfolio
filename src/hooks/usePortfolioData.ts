import { useEffect, useState, useCallback } from 'react'
import { PortfolioData } from '../types/portfolio'
import { defaultPortfolioData } from '../data/defaultPortfolioData'
import {
  subscribeToPortfolioContent,
  savePortfolioDataToFirestore,
  getLocalPortfolioData,
  saveLocalPortfolioData,
} from '../firebase'

export function usePortfolioData() {
  const [data, setData] = useState<PortfolioData>(() => getLocalPortfolioData())
  const [isLiveSynced, setIsLiveSynced] = useState<boolean>(false)
  const [isSaving, setIsSaving] = useState<boolean>(false)
  const [lastSyncTime, setLastSyncTime] = useState<string | null>(null)
  const [syncError, setSyncError] = useState<string | null>(null)

  useEffect(() => {
    const unsubscribe = subscribeToPortfolioContent(
      (newPortfolioData, isLive) => {
        setData(newPortfolioData)
        setIsLiveSynced(isLive)
        setLastSyncTime(new Date().toLocaleTimeString())
        setSyncError(null)
      },
      (err) => {
        setIsLiveSynced(false)
        setSyncError(err.message)
      }
    )

    return () => unsubscribe()
  }, [])

  const updateData = useCallback(async (newData: PortfolioData): Promise<boolean> => {
    setIsSaving(true)
    setData(newData)
    saveLocalPortfolioData(newData)
    try {
      const success = await savePortfolioDataToFirestore(newData)
      setLastSyncTime(new Date().toLocaleTimeString())
      return success
    } catch (err: any) {
      console.error('Save error:', err)
      setSyncError(err?.message || 'Failed to save to cloud')
      return false
    } finally {
      setIsSaving(false)
    }
  }, [])

  const resetToDefault = useCallback(async () => {
    await updateData(defaultPortfolioData)
  }, [updateData])

  return {
    data,
    setData,
    updateData,
    resetToDefault,
    isLiveSynced,
    isSaving,
    lastSyncTime,
    syncError,
  }
}
