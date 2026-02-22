'use client'

import { useEffect, useState, useCallback, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import {
  Box, Container, Input, Flex, Text, VStack, HStack,
  Badge, Spinner, Button, Grid,
} from '@chakra-ui/react'
import axios from 'axios'
import MangaCard from '@/components/MangaCard'

const GENRES = [
  'Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy',
  'Horror', 'Mystery', 'Romance', 'Sci-Fi', 'Slice of Life',
  'Sports', 'Thriller', 'Isekai', 'Mecha', 'Psychological',
  'Supernatural', 'Historical', 'Martial Arts', 'School Life', 'Shounen',
]

function BrowseContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [manga, setManga] = useState([])
  const [loading, setLoading] = useState(false)
  const [total, setTotal] = useState(0)
  const [offset, setOffset] = useState(0)
  const [selectedGenre, setSelectedGenre] = useState(null)
  const [status, setStatus] = useState(null)
  const [tags, setTags] = useState([])
  const [tagsLoaded, setTagsLoaded] = useState(false)
  const limit = 24

  // Load tags once
  useEffect(() => {
    async function loadTags() {
      try {
        const { data } = await axios.get('/api/manga?action=tags')
        setTags(data || [])
        setTagsLoaded(true)
      } catch { setTagsLoaded(true) }
    }
    loadTags()
  }, [])

  const search = useCallback(async (q, off = 0, genreTag = null, statusFilter = null) => {
    setLoading(true)
    try {
      let url = `/api/manga?action=search&q=${encodeURIComponent(q || '')}&limit=${limit}&offset=${off}`
      if (genreTag) url += `&tags=${genreTag}`
      if (statusFilter) url += `&status=${statusFilter}`
      const { data } = await axios.get(url)
      if (off === 0) {
        setManga(data.manga || [])
      } else {
        setManga(prev => [...prev, ...(data.manga || [])])
      }
      setTotal(data.total || 0)
      setOffset(off)
    } catch { setManga([]) }
    setLoading(false)
  }, [])

  useEffect(() => {
    const q = searchParams.get('q') || ''
    setQuery(q)
    search(q, 0, selectedGenre, status)
  }, [searchParams, search, selectedGenre, status])

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      router.push(`/browse?q=${encodeURIComponent(query)}`)
    }
  }

  const handleGenreClick = (genreName) => {
    const tag = tags.find(t => t.name.toLowerCase() === genreName.toLowerCase())
    if (selectedGenre === tag?.id) {
      setSelectedGenre(null)
    } else {
      setSelectedGenre(tag?.id || null)
    }
    setOffset(0)
  }

  const statuses = ['ongoing', 'completed', 'hiatus', 'cancelled']

  return (
    <Box className="page-enter" pt={4}>
      <Container maxW="1400px" px={4}>
        {/* Search Header */}
        <Box mb={10} textAlign="center" pt={4}>
          <Text fontSize="4xl" fontWeight="900" color="white" letterSpacing="-0.03em" mb={2}>
            Discover Manga
          </Text>
          <Text fontSize="md" color="gray.400" mb={8}>
            Hmph, fine. I&apos;ll help you find something... but only because I&apos;m bored!
          </Text>
          <Box maxW="800px" mx="auto" position="relative">
            <Input
              placeholder="Search manga... don't keep me waiting!"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleSearch}
              bg="rgba(20, 20, 30, 0.8)"
              backdropFilter="blur(10px)"
              border="1px solid rgba(232, 69, 126, 0.3)"
              borderRadius="2xl"
              color="gray.100"
              _placeholder={{ color: 'gray.500' }}
              _focus={{ borderColor: '#e8457e', boxShadow: '0 0 20px rgba(232,69,126,0.3)' }}
              size="xl"
              px={6}
              py={7}
              fontSize="lg"
              boxShadow="0 10px 30px rgba(0,0,0,0.5)"
              transition="all 0.3s"
            />
            <Button
              position="absolute"
              right={2}
              top={2}
              bottom={2}
              bg="#e8457e"
              color="white"
              _hover={{ bg: '#ff7baa', transform: 'scale(1.05)' }}
              borderRadius="xl"
              px={8}
              onClick={() => router.push(`/browse?q=${encodeURIComponent(query)}`)}
            >
              Search
            </Button>
          </Box>
        </Box>

        {/* Filters Section */}
        <Box mb={10} bg="rgba(20, 20, 30, 0.5)" p={6} borderRadius="2xl" border="1px solid rgba(42, 42, 62, 0.5)">
          <Text fontSize="sm" fontWeight="800" textTransform="uppercase" color="gray.500" letterSpacing="widest" mb={4}>
            Genres
          </Text>
          <Flex flexWrap="wrap" gap={3}>
            {GENRES.map(genre => {
              const tag = Array.isArray(tags) ? tags.find(t => t.name?.toLowerCase() === genre.toLowerCase()) : null;
              const isActive = selectedGenre && selectedGenre === tag?.id;
              return (
                <Badge
                  key={genre}
                  px={4}
                  py={2}
                  borderRadius="xl"
                  cursor="pointer"
                  fontSize="sm"
                  fontWeight="600"
                  bg={isActive ? 'rgba(232, 69, 126, 0.15)' : 'rgba(10, 10, 15, 0.4)'}
                  color={isActive ? '#e8457e' : 'gray.400'}
                  border="1px solid"
                  borderColor={isActive ? 'rgba(232, 69, 126, 0.5)' : 'rgba(255, 255, 255, 0.05)'}
                  _hover={{ borderColor: '#e8457e', color: '#e8457e', transform: 'translateY(-2px)' }}
                  transition="all 0.2s cubic-bezier(0.4, 0, 0.2, 1)"
                  onClick={() => handleGenreClick(genre)}
                  boxShadow={isActive ? '0 4px 12px rgba(232,69,126,0.2)' : 'none'}
                >
                  {genre}
                </Badge>
              )
            })}
          </Flex>

          <Box mt={6} pt={6} borderTop="1px solid rgba(255,255,255,0.05)">
            <Text fontSize="sm" fontWeight="800" textTransform="uppercase" color="gray.500" letterSpacing="widest" mb={4}>
              Status
            </Text>
            <HStack gap={3}>
              {statuses.map(s => (
                <Badge
                  key={s}
                  px={4}
                  py={2}
                  borderRadius="xl"
                  cursor="pointer"
                  fontSize="sm"
                  fontWeight="600"
                  textTransform="capitalize"
                  bg={status === s ? 'rgba(232, 69, 126, 0.15)' : 'rgba(10, 10, 15, 0.4)'}
                  color={status === s ? '#e8457e' : 'gray.400'}
                  border="1px solid"
                  borderColor={status === s ? 'rgba(232, 69, 126, 0.5)' : 'rgba(255, 255, 255, 0.05)'}
                  _hover={{ borderColor: '#e8457e', color: '#e8457e', transform: 'translateY(-2px)' }}
                  transition="all 0.2s cubic-bezier(0.4, 0, 0.2, 1)"
                  onClick={() => setStatus(status === s ? null : s)}
                  boxShadow={status === s ? '0 4px 12px rgba(232,69,126,0.2)' : 'none'}
                >
                  {s}
                </Badge>
              ))}
            </HStack>
          </Box>
        </Box>

        {/* Results */}
        {loading && manga.length === 0 ? (
          <Flex h="40vh" align="center" justify="center">
            <VStack gap={3}>
              <Spinner size="lg" color="#e8457e" />
              <Text fontSize="sm" color="gray.500">Searching... n-not because I want to help!</Text>
            </VStack>
          </Flex>
        ) : manga.length === 0 ? (
          <Flex h="40vh" align="center" justify="center">
            <VStack gap={3}>
              <Text fontSize="3xl">😤</Text>
              <Text color="gray.400" fontSize="sm">
                Hmph, I couldn&apos;t find anything. Maybe try spelling it right?
              </Text>
            </VStack>
          </Flex>
        ) : (
          <>
            <Text fontSize="xs" color="gray.500" mb={4}>
              {total} results found... n-not that I counted for you!
            </Text>
            <Grid
              templateColumns={{
                base: 'repeat(2, 1fr)',
                sm: 'repeat(3, 1fr)',
                md: 'repeat(4, 1fr)',
                lg: 'repeat(5, 1fr)',
                xl: 'repeat(6, 1fr)',
              }}
              gap={4}
            >
              {manga.map((m, i) => (
                <MangaCard key={m.id} manga={m} index={i} />
              ))}
            </Grid>

            {/* Load more */}
            {manga.length < total && (
              <Flex justify="center" mt={8}>
                <Button
                  variant="outline"
                  borderColor="rgba(232, 69, 126, 0.4)"
                  color="#e8457e"
                  _hover={{ bg: 'rgba(232, 69, 126, 0.1)' }}
                  borderRadius="xl"
                  loading={loading}
                  onClick={() => search(query, offset + limit, selectedGenre, status)}
                >
                  {loading ? 'Loading...' : 'Show More... if you insist!'}
                </Button>
              </Flex>
            )}
          </>
        )}
      </Container>
    </Box>
  )
}

export default function BrowsePage() {
  return (
    <Suspense fallback={
      <Flex h="60vh" align="center" justify="center">
        <Spinner size="xl" color="#e8457e" />
      </Flex>
    }>
      <BrowseContent />
    </Suspense>
  )
}
