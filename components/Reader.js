'use client'

import { useRef, useEffect, useState } from 'react'
import { Box, Flex, Text, Spinner, Container, VStack, IconButton } from '@chakra-ui/react'
import { FiArrowLeft, FiArrowRight, FiMaximize, FiMinimize, FiList } from 'react-icons/fi'
import { useReadingProgress } from '@/hooks/useReadingProgress'
import Link from 'next/link'

export default function Reader({ mangaId, chapterId, chapters = [], initialPages = [] }) {
  const [pages, setPages] = useState(initialPages)
  const [mode, setMode] = useState('longstrip') // longstrip | page
  const [currentPage, setCurrentPage] = useState(0)
  const [showControls, setShowControls] = useState(true)
  const [fitMode, setFitMode] = useState('width') // width | height | original
  const containerRef = useRef(null)
  const controlsTimeout = useRef(null)
  const { saveProgress } = useReadingProgress()

  // Find prev/next chapters
  const sortedChapters = [...chapters].sort((a, b) => parseFloat(a.chapter || 0) - parseFloat(b.chapter || 0))
  const currentIndex = sortedChapters.findIndex(c => c.id === chapterId)
  const prevChapter = currentIndex > 0 ? sortedChapters[currentIndex - 1] : null
  const nextChapter = currentIndex < sortedChapters.length - 1 ? sortedChapters[currentIndex + 1] : null

  // Save progress on scroll (longstrip) or page change
  useEffect(() => {
    if (mode === 'longstrip' && containerRef.current) {
      const handleScroll = () => {
        const el = containerRef.current
        if (!el) return
        const scrollPercent = el.scrollTop / (el.scrollHeight - el.clientHeight)
        const estimatedPage = Math.floor(scrollPercent * pages.length)
        saveProgress(mangaId, chapterId, estimatedPage, pages.length)
      }
      const el = containerRef.current
      el.addEventListener('scroll', handleScroll, { passive: true })
      return () => el.removeEventListener('scroll', handleScroll)
    }
  }, [mode, pages.length, mangaId, chapterId, saveProgress])

  useEffect(() => {
    if (mode === 'page') {
      saveProgress(mangaId, chapterId, currentPage, pages.length)
    }
  }, [currentPage, mode, mangaId, chapterId, pages.length, saveProgress])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKey = (e) => {
      if (mode === 'page') {
        if (e.key === 'ArrowRight' || e.key === ' ') {
          e.preventDefault()
          setCurrentPage(p => Math.min(p + 1, pages.length - 1))
        }
        if (e.key === 'ArrowLeft') {
          setCurrentPage(p => Math.max(p - 1, 0))
        }
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [mode, pages.length])

  // Auto-hide controls
  const handleMouseMove = () => {
    setShowControls(true)
    if (controlsTimeout.current) clearTimeout(controlsTimeout.current)
    controlsTimeout.current = setTimeout(() => setShowControls(false), 3000)
  }

  const getImageStyle = () => {
    switch (fitMode) {
      case 'width': return { width: '100%', maxWidth: '900px', height: 'auto' }
      case 'height': return { height: '100vh', width: 'auto', maxWidth: '100%' }
      case 'original': return { width: 'auto', height: 'auto', maxWidth: '100%' }
      default: return { width: '100%', maxWidth: '900px', height: 'auto' }
    }
  }

  if (!pages.length) {
    return (
      <Flex h="80vh" align="center" justify="center">
        <VStack gap={4}>
          <Spinner size="xl" color="#e8457e" />
          <Text color="gray.500" fontSize="sm">Loading pages... n-not because I want to!</Text>
        </VStack>
      </Flex>
    )
  }

  return (
    <Box
      position="relative"
      minH="100vh"
      bg="#0a0a0f"
      onMouseMove={handleMouseMove}
      onClick={() => setShowControls(s => !s)}
    >
      {/* Top controls */}
      <Box
        position="fixed"
        top="64px"
        left={0}
        right={0}
        zIndex={50}
        bg="rgba(10, 10, 15, 0.9)"
        backdropFilter="blur(10px)"
        borderBottom="1px solid rgba(42, 42, 62, 0.3)"
        py={2}
        px={4}
        opacity={showControls ? 1 : 0}
        transform={showControls ? 'translateY(0)' : 'translateY(-100%)'}
        transition="all 0.3s ease"
      >
        <Container maxW="1200px">
          <Flex align="center" justify="space-between">
            <Flex align="center" gap={3}>
              {prevChapter && (
                <Link href={`/manga/${mangaId}/${prevChapter.id}`}>
                  <IconButton
                    size="sm"
                    variant="ghost"
                    color="gray.400"
                    _hover={{ color: '#e8457e' }}
                    aria-label="Previous chapter"
                  >
                    <FiArrowLeft />
                  </IconButton>
                </Link>
              )}
              <Text fontSize="sm" color="gray.300" fontWeight="500">
                Ch. {sortedChapters[currentIndex]?.chapter || '?'}
              </Text>
              {nextChapter && (
                <Link href={`/manga/${mangaId}/${nextChapter.id}`}>
                  <IconButton
                    size="sm"
                    variant="ghost"
                    color="gray.400"
                    _hover={{ color: '#e8457e' }}
                    aria-label="Next chapter"
                  >
                    <FiArrowRight />
                  </IconButton>
                </Link>
              )}
            </Flex>

            <Flex gap={1}>
              <IconButton
                size="sm"
                variant={mode === 'longstrip' ? 'solid' : 'ghost'}
                bg={mode === 'longstrip' ? 'rgba(232, 69, 126, 0.2)' : undefined}
                color={mode === 'longstrip' ? '#e8457e' : 'gray.400'}
                onClick={(e) => { e.stopPropagation(); setMode('longstrip') }}
                aria-label="Long strip"
              >
                <FiList />
              </IconButton>
              <IconButton
                size="sm"
                variant={mode === 'page' ? 'solid' : 'ghost'}
                bg={mode === 'page' ? 'rgba(232, 69, 126, 0.2)' : undefined}
                color={mode === 'page' ? '#e8457e' : 'gray.400'}
                onClick={(e) => { e.stopPropagation(); setMode('page') }}
                aria-label="Page mode"
              >
                <FiMaximize />
              </IconButton>
              <IconButton
                size="sm"
                variant="ghost"
                color="gray.400"
                _hover={{ color: '#e8457e' }}
                onClick={(e) => {
                  e.stopPropagation()
                  setFitMode(f => f === 'width' ? 'height' : f === 'height' ? 'original' : 'width')
                }}
                aria-label="Fit mode"
              >
                <FiMinimize />
              </IconButton>
            </Flex>

            {mode === 'page' && (
              <Text fontSize="xs" color="gray.500">
                {currentPage + 1} / {pages.length}
              </Text>
            )}
          </Flex>
        </Container>
      </Box>

      {/* Reader content */}
      {mode === 'longstrip' ? (
        <Box
          ref={containerRef}
          pt="48px"
          display="flex"
          flexDirection="column"
          alignItems="center"
        >
          {pages.map((url, i) => (
            <Box key={i} w="100%" display="flex" justifyContent="center">
              <img
                src={url.includes('placehold.co') ? url : `/api/proxy?url=${encodeURIComponent(url)}`}
                alt={`Page ${i + 1}`}
                style={{
                  ...getImageStyle(),
                  display: 'block',
                  margin: '0 auto',
                }}
                loading={i < 3 ? 'eager' : 'lazy'}
              />
            </Box>
          ))}
        </Box>
      ) : (
        <Flex
          h="calc(100vh - 64px)"
          pt="48px"
          align="center"
          justify="center"
          position="relative"
        >
          <Box
            position="absolute"
            left={0}
            top="48px"
            bottom={0}
            w="40%"
            cursor="pointer"
            onClick={(e) => { e.stopPropagation(); setCurrentPage(p => Math.max(p - 1, 0)) }}
          />
          <img
            src={pages[currentPage].includes('placehold.co') ? pages[currentPage] : `/api/proxy?url=${encodeURIComponent(pages[currentPage])}`}
            alt={`Page ${currentPage + 1}`}
            style={{ ...getImageStyle(), maxHeight: 'calc(100vh - 120px)' }}
          />
          <Box
            position="absolute"
            right={0}
            top="48px"
            bottom={0}
            w="40%"
            cursor="pointer"
            onClick={(e) => { e.stopPropagation(); setCurrentPage(p => Math.min(p + 1, pages.length - 1)) }}
          />
        </Flex>
      )}

      {/* Bottom nav for chapter end */}
      <Box py={8} textAlign="center">
        <Text color="gray.500" fontSize="sm" mb={4}>
          Y-you finished already? ...I guess I&apos;ll load the next one.
        </Text>
        <Flex justify="center" gap={4}>
          {prevChapter && (
            <Link href={`/manga/${mangaId}/${prevChapter.id}`}>
              <Box
                px={4}
                py={2}
                borderRadius="lg"
                border="1px solid rgba(42, 42, 62, 0.8)"
                color="gray.400"
                fontSize="sm"
                _hover={{ borderColor: '#e8457e', color: '#e8457e' }}
                transition="all 0.2s"
              >
                ← Ch. {prevChapter.chapter}
              </Box>
            </Link>
          )}
          <Link href={`/manga/${mangaId}`}>
            <Box
              px={4}
              py={2}
              borderRadius="lg"
              bg="rgba(232, 69, 126, 0.15)"
              color="#e8457e"
              fontSize="sm"
              _hover={{ bg: 'rgba(232, 69, 126, 0.25)' }}
              transition="all 0.2s"
            >
              All Chapters
            </Box>
          </Link>
          {nextChapter && (
            <Link href={`/manga/${mangaId}/${nextChapter.id}`}>
              <Box
                px={4}
                py={2}
                borderRadius="lg"
                border="1px solid rgba(42, 42, 62, 0.8)"
                color="gray.400"
                fontSize="sm"
                _hover={{ borderColor: '#e8457e', color: '#e8457e' }}
                transition="all 0.2s"
              >
                Ch. {nextChapter.chapter} →
              </Box>
            </Link>
          )}
        </Flex>
      </Box>
    </Box>
  )
}
