'use client'

import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'tsun-reader-progress'

function getStored() {
  if (typeof window === 'undefined') return {}
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
  } catch { return {} }
}

export function useReadingProgress() {
  const [progress, setProgress] = useState({})

  useEffect(() => {
    setProgress(getStored())
  }, [])

  const save = useCallback((data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    setProgress(data)
  }, [])

  const saveProgress = useCallback((mangaId, chapterId, pageIndex, totalPages) => {
    const current = getStored()
    if (!current[mangaId]) current[mangaId] = {}
    current[mangaId][chapterId] = {
      page: pageIndex,
      total: totalPages,
      timestamp: Date.now(),
    }
    current[mangaId]._lastChapter = chapterId
    save(current)
  }, [save])

  const getProgress = useCallback((mangaId, chapterId) => {
    return progress[mangaId]?.[chapterId] || null
  }, [progress])

  const getLastChapter = useCallback((mangaId) => {
    return progress[mangaId]?._lastChapter || null
  }, [progress])

  const isChapterRead = useCallback((mangaId, chapterId) => {
    const p = progress[mangaId]?.[chapterId]
    return p ? p.page >= p.total - 1 : false
  }, [progress])

  return { progress, saveProgress, getProgress, getLastChapter, isChapterRead }
}
