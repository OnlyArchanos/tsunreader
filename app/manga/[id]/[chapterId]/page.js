'use client'

import { useEffect, useState, use } from 'react'
import { Box, Flex, VStack, Text, Spinner } from '@chakra-ui/react'
import axios from 'axios'
import Reader from '@/components/Reader'
import { useBookmarks } from '@/hooks/useBookmarks'

export default function ReaderPage({ params }) {
  const { id: mangaId, chapterId } = use(params)
  const [pages, setPages] = useState([])
  const [chapters, setChapters] = useState([])
  const [loading, setLoading] = useState(true)
  const { updateReadProgress, isBookmarked } = useBookmarks()

  useEffect(() => {
    async function load() {
      try {
        const [pagesRes, chaptersRes] = await Promise.all([
          axios.get(`/api/chapter/${chapterId}`),
          axios.get(`/api/manga/${mangaId}/chapters?limit=500&order=asc`),
        ])

        // Consumet Anilist chapter payload maps
        setPages(pagesRes.data.data?.map(p => p.img) || [])
        setChapters(chaptersRes.data.data || [])

        // Update bookmark reading progress
        if (isBookmarked(mangaId)) {
          const ch = chaptersRes.data.chapters?.find(c => c.id === chapterId)
          if (ch) updateReadProgress(mangaId, chapterId, ch.chapter)
        }
      } catch (err) {
        console.error('Failed to load reader:', err)
      }
      setLoading(false)
    }
    load()
  }, [mangaId, chapterId])

  if (loading) {
    return (
      <Flex h="80vh" align="center" justify="center">
        <VStack gap={4}>
          <Spinner size="xl" color="#e8457e" borderWidth="3px" />
          <Text color="gray.500" fontSize="sm">
            Loading chapter... b-be patient!
          </Text>
        </VStack>
      </Flex>
    )
  }

  return (
    <Box>
      <Reader
        mangaId={mangaId}
        chapterId={chapterId}
        chapters={chapters}
        initialPages={pages}
      />
    </Box>
  )
}
