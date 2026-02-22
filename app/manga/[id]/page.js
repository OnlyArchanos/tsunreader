'use client'

import { useEffect, useState, useRef, use } from 'react'
import {
  Box, Container, Flex, Text, VStack, HStack, Badge,
  Spinner, Button, Image, Grid,
} from '@chakra-ui/react'
import Link from 'next/link'
import axios from 'axios'
import anime from 'animejs/lib/anime.es.js'
import { FiBookmark, FiBookOpen, FiClock, FiUser, FiStar, FiCheck } from 'react-icons/fi'
import { useBookmarks } from '@/hooks/useBookmarks'
import { useReadingProgress } from '@/hooks/useReadingProgress'
import { toaster } from '@/components/ui/toaster'
import { getTsundereMessage } from '@/lib/tsundere'

export default function MangaDetailPage({ params }) {
  const { id } = use(params)
  const [manga, setManga] = useState(null)
  const [chapters, setChapters] = useState([])
  const [chaptersTotal, setChaptersTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [chaptersLoading, setChaptersLoading] = useState(false)
  const [chaptersOffset, setChaptersOffset] = useState(0)
  const [sortOrder, setSortOrder] = useState('desc')
  const { addBookmark, removeBookmark, isBookmarked } = useBookmarks()
  const { isChapterRead } = useReadingProgress()
  const coverRef = useRef(null)
  const detailRef = useRef(null)

  useEffect(() => {
    async function load() {
      try {
        const { data } = await axios.get(`/api/manga/${id}`)
        setManga(data)
      } catch (err) {
        console.error(err)
      }
      setLoading(false)
    }
    load()
  }, [id])

  useEffect(() => {
    loadChapters(0)
  }, [id, sortOrder])

  async function loadChapters(offset) {
    setChaptersLoading(true)
    try {
      const { data } = await axios.get(`/api/manga/${id}/chapters?limit=96&offset=${offset}&order=${sortOrder}`)
      if (offset === 0) {
        setChapters(data.chapters || [])
      } else {
        setChapters(prev => [...prev, ...(data.chapters || [])])
      }
      setChaptersTotal(data.total || 0)
      setChaptersOffset(offset)
    } catch { }
    setChaptersLoading(false)
  }

  useEffect(() => {
    if (manga && coverRef.current) {
      anime({
        targets: coverRef.current,
        opacity: [0, 1],
        scale: [0.95, 1],
        duration: 600,
        easing: 'easeOutCubic',
      })
    }
    if (manga && detailRef.current) {
      anime({
        targets: detailRef.current.children,
        opacity: [0, 1],
        translateY: [20, 0],
        delay: anime.stagger(80),
        duration: 500,
        easing: 'easeOutCubic',
      })
    }
  }, [manga])

  const handleBookmark = () => {
    if (isBookmarked(id)) {
      removeBookmark(id)
      toaster.create({
        title: getTsundereMessage('bookmarkRemoved'),
        type: 'info',
        duration: 3000,
      })
    } else {
      addBookmark(manga)
      toaster.create({
        title: getTsundereMessage('bookmarkAdded'),
        type: 'success',
        duration: 3000,
      })
    }
  }

  if (loading) {
    return (
      <Flex h="60vh" align="center" justify="center">
        <VStack gap={4}>
          <Spinner size="xl" color="#e8457e" borderWidth="3px" />
          <Text color="gray.500" fontSize="sm">{getTsundereMessage('loading')}</Text>
        </VStack>
      </Flex>
    )
  }

  if (!manga) {
    return (
      <Flex h="60vh" align="center" justify="center">
        <VStack gap={3}>
          <Text fontSize="3xl">😤</Text>
          <Text color="gray.400">{getTsundereMessage('notFound')}</Text>
        </VStack>
      </Flex>
    )
  }

  const statusColor = {
    ongoing: 'green',
    completed: 'blue',
    hiatus: 'yellow',
    cancelled: 'red',
  }

  return (
    <Box className="page-enter">
      {/* Banner */}
      <Box position="relative" h={{ base: '200px', md: '280px' }} overflow="hidden">
        <Image
          src={manga.coverFull || manga.cover || 'https://placehold.co/400x600/1e1e2e/e8457e.png?text=No+Cover'}
          alt=""
          w="100%"
          h="100%"
          objectFit="cover"
          filter="blur(25px) brightness(0.3)"
          transform="scale(1.3)"
        />
        <Box position="absolute" inset={0} bgGradient="to-t" gradientFrom="#0a0a0f" gradientTo="rgba(10,10,15,0.3)" />
      </Box>

      <Container maxW="1200px" px={4} mt={{ base: '-100px', md: '-140px' }} position="relative" zIndex={1}>
        <Flex direction={{ base: 'column', md: 'row' }} gap={6} align={{ base: 'center', md: 'flex-start' }}>
          {/* Cover */}
          <Box
            ref={coverRef}
            opacity={0}
            w={{ base: '180px', md: '220px' }}
            flexShrink={0}
            borderRadius="xl"
            overflow="hidden"
            border="2px solid rgba(42, 42, 62, 0.5)"
            boxShadow="0 8px 32px rgba(0,0,0,0.5)"
          >
            <Image
              src={manga.coverFull || manga.cover || 'https://placehold.co/400x600/1e1e2e/e8457e.png?text=No+Cover'}
              alt={manga.title}
              w="100%"
              objectFit="cover"
            />
          </Box>

          {/* Details */}
          <Box ref={detailRef} flex={1} pt={{ base: 0, md: 12 }}>
            <Text opacity={0} fontSize={{ base: 'xl', md: '2xl' }} fontWeight="800" color="white" mb={1}>
              {manga.title}
            </Text>

            <HStack opacity={0} gap={2} mb={3} flexWrap="wrap">
              {manga.author && (
                <HStack gap={1} color="gray.400" fontSize="sm">
                  <FiUser size={14} />
                  <Text>{manga.author}</Text>
                </HStack>
              )}
              {manga.year && (
                <HStack gap={1} color="gray.400" fontSize="sm">
                  <FiClock size={14} />
                  <Text>{manga.year}</Text>
                </HStack>
              )}
              {manga.status && (
                <Badge
                  colorPalette={statusColor[manga.status] || 'gray'}
                  variant="subtle"
                  textTransform="capitalize"
                  size="sm"
                >
                  {manga.status}
                </Badge>
              )}
            </HStack>

            {/* Tags */}
            <Flex opacity={0} flexWrap="wrap" gap={1.5} mb={4}>
              {manga.tags?.slice(0, 12).map(tag => (
                <Badge
                  key={tag.id}
                  size="xs"
                  px={2}
                  py={1}
                  borderRadius="md"
                  bg="rgba(30, 30, 46, 0.6)"
                  color="gray.400"
                  fontSize="10px"
                  fontWeight="500"
                >
                  {tag.name}
                </Badge>
              ))}
            </Flex>

            {/* Actions */}
            <HStack opacity={0} gap={3} mb={4}>
              {chapters.length > 0 && (
                <Link href={`/manga/${id}/${chapters[chapters.length - 1]?.id || chapters[0]?.id}`}>
                  <Button
                    bg="#e8457e"
                    color="white"
                    _hover={{ bg: '#d63366' }}
                    borderRadius="xl"
                    size="sm"
                    fontWeight="600"
                  >
                    <FiBookOpen style={{ marginRight: 6 }} /> Start Reading
                  </Button>
                </Link>
              )}
              <Button
                variant="outline"
                borderColor={isBookmarked(id) ? '#e8457e' : 'rgba(42, 42, 62, 0.8)'}
                color={isBookmarked(id) ? '#e8457e' : 'gray.400'}
                _hover={{ borderColor: '#e8457e', color: '#e8457e' }}
                borderRadius="xl"
                size="sm"
                onClick={handleBookmark}
              >
                {isBookmarked(id) ? <FiCheck style={{ marginRight: 6 }} /> : <FiBookmark style={{ marginRight: 6 }} />}
                {isBookmarked(id) ? 'Bookmarked' : 'Bookmark'}
              </Button>
            </HStack>

            {/* Synopsis */}
            <Box opacity={0}>
              <Text fontSize="sm" color="gray.500" fontWeight="600" mb={2}>Synopsis</Text>
              <Text fontSize="sm" color="gray.300" lineHeight="1.8" maxW="700px">
                {manga.description || 'No description available... h-how mysterious!'}
              </Text>
            </Box>
          </Box>
        </Flex>

        {/* Chapter List */}
        <Box mt={10}>
          <Flex justify="space-between" align="center" mb={4}>
            <Text fontSize="lg" fontWeight="700" color="gray.100">
              Chapters ({chaptersTotal})
            </Text>
            <HStack gap={2}>
              <Badge
                px={3} py={1} borderRadius="full" cursor="pointer" fontSize="xs"
                bg={sortOrder === 'desc' ? 'rgba(232, 69, 126, 0.2)' : 'rgba(30, 30, 46, 0.4)'}
                color={sortOrder === 'desc' ? '#e8457e' : 'gray.500'}
                onClick={() => setSortOrder('desc')}
              >
                Newest
              </Badge>
              <Badge
                px={3} py={1} borderRadius="full" cursor="pointer" fontSize="xs"
                bg={sortOrder === 'asc' ? 'rgba(232, 69, 126, 0.2)' : 'rgba(30, 30, 46, 0.4)'}
                color={sortOrder === 'asc' ? '#e8457e' : 'gray.500'}
                onClick={() => setSortOrder('asc')}
              >
                Oldest
              </Badge>
            </HStack>
          </Flex>

          {chapters.length === 0 && !chaptersLoading ? (
            <Box textAlign="center" py={10}>
              <Text color="gray.500" fontSize="sm">
                No chapters available... d-don&apos;t look so disappointed!
              </Text>
            </Box>
          ) : (
            <VStack gap={1} align="stretch">
              {chapters.map(ch => {
                const read = isChapterRead(id, ch.id)
                return (
                  <Link key={ch.id} href={`/manga/${id}/${ch.id}`}>
                    <Flex
                      align="center"
                      justify="space-between"
                      p={3}
                      borderRadius="lg"
                      bg={read ? 'rgba(30, 30, 46, 0.2)' : 'rgba(30, 30, 46, 0.4)'}
                      border="1px solid rgba(42, 42, 62, 0.2)"
                      transition="all 0.15s"
                      _hover={{ bg: 'rgba(232, 69, 126, 0.06)', borderColor: 'rgba(232, 69, 126, 0.2)' }}
                      cursor="pointer"
                      opacity={read ? 0.6 : 1}
                    >
                      <HStack gap={3}>
                        <Text fontSize="sm" fontWeight="600" color={read ? 'gray.500' : 'gray.200'} minW="60px">
                          Ch. {ch.chapter || '?'}
                        </Text>
                        {ch.title && (
                          <Text fontSize="sm" color="gray.400" truncate maxW="300px">
                            {ch.title}
                          </Text>
                        )}
                      </HStack>
                      <HStack gap={3}>
                        <Text fontSize="xs" color="gray.600" display={{ base: 'none', md: 'block' }}>
                          {ch.group}
                        </Text>
                        <Text fontSize="xs" color="gray.600">
                          {ch.pages}p
                        </Text>
                        <Text fontSize="xs" color="gray.600" display={{ base: 'none', sm: 'block' }}>
                          {new Date(ch.publishAt).toLocaleDateString()}
                        </Text>
                      </HStack>
                    </Flex>
                  </Link>
                )
              })}
            </VStack>
          )}

          {chapters.length < chaptersTotal && (
            <Flex justify="center" mt={4}>
              <Button
                variant="outline"
                borderColor="rgba(42, 42, 62, 0.8)"
                color="gray.400"
                _hover={{ borderColor: '#e8457e', color: '#e8457e' }}
                borderRadius="xl"
                size="sm"
                loading={chaptersLoading}
                onClick={() => loadChapters(chaptersOffset + 96)}
              >
                Load More Chapters
              </Button>
            </Flex>
          )}
        </Box>
      </Container>
    </Box>
  )
}
