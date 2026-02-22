'use client'

import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'tsun-reader-bookmarks'

function getStored() {
  if (typeof window === 'undefined') return {}
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
  } catch { return {} }
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState({})

  useEffect(() => {
    setBookmarks(getStored())
  }, [])

  const save = useCallback((data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    setBookmarks(data)
  }, [])

  const addBookmark = useCallback((manga, category = 'reading') => {
    const current = getStored()
    current[manga.id] = {
      ...manga,
      category,
      addedAt: Date.now(),
      lastReadChapter: current[manga.id]?.lastReadChapter || null,
      lastReadAt: current[manga.id]?.lastReadAt || null,
    }
    save(current)
  }, [save])

  const removeBookmark = useCallback((mangaId) => {
    const current = getStored()
    delete current[mangaId]
    save(current)
  }, [save])

  const isBookmarked = useCallback((mangaId) => {
    return !!bookmarks[mangaId]
  }, [bookmarks])

  const updateCategory = useCallback((mangaId, category) => {
    const current = getStored()
    if (current[mangaId]) {
      current[mangaId].category = category
      save(current)
    }
  }, [save])

  const updateReadProgress = useCallback((mangaId, chapterId, chapterNum) => {
    const current = getStored()
    if (current[mangaId]) {
      current[mangaId].lastReadChapter = { id: chapterId, chapter: chapterNum }
      current[mangaId].lastReadAt = Date.now()
      save(current)
    }
  }, [save])

  const getByCategory = useCallback((category) => {
    return Object.values(bookmarks)
      .filter(b => b.category === category)
      .sort((a, b) => b.addedAt - a.addedAt)
  }, [bookmarks])

  const getAllBookmarks = useCallback(() => {
    return Object.values(bookmarks).sort((a, b) => (b.lastReadAt || b.addedAt) - (a.lastReadAt || a.addedAt))
  }, [bookmarks])

  return {
    bookmarks,
    addBookmark,
    removeBookmark,
    isBookmarked,
    updateCategory,
    updateReadProgress,
    getByCategory,
    getAllBookmarks,
  }
}
