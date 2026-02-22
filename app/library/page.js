'use client'

import { useState, useEffect, useRef } from 'react'
import {
  Box, Container, Text, Flex, VStack, HStack, Badge, Image,
  Grid,
} from '@chakra-ui/react'
import Link from 'next/link'
import anime from 'animejs/lib/anime.es.js'
import { FiBookOpen, FiClock, FiTrash2 } from 'react-icons/fi'
import { useBookmarks } from '@/hooks/useBookmarks'
import { getTsundereMessage } from '@/lib/tsundere'

const CATEGORIES = [
  { key: 'reading', label: 'Reading', color: 'green' },
  { key: 'plan', label: 'Plan to Read', color: 'blue' },
  { key: 'completed', label: 'Completed', color: 'purple' },
  { key: 'dropped', label: 'Dropped', color: 'red' },
]

export default function LibraryPage() {
  const { getAllBookmarks, getByCategory, removeBookmark, updateCategory } = useBookmarks()
  const [activeCategory, setActiveCategory] = useState('all')
  const [mounted, setMounted] = useState(false)
  const gridRef = useRef(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && gridRef.current) {
      anime({
        targets: gridRef.current.querySelectorAll('.library-item'),
        opacity: [0, 1],
        translateY: [20, 0],
        delay: anime.stagger(50),
        duration: 400,
        easing: 'easeOutCubic',
      })
    }
  }, [mounted, activeCategory])

  if (!mounted) return null

  const items = activeCategory === 'all'
    ? getAllBookmarks()
    : getByCategory(activeCategory)

  return (
    <Box className="page-enter" pt={4}>
      <Container maxW="1400px" px={4}>
        <Text fontSize="2xl" fontWeight="700" color="gray.100" mb={1}>
          Your Library
        </Text>
        <Text fontSize="sm" color="gray.500" mb={6}>
          I-I organized these for you! Don&apos;t you dare say I&apos;m being nice!
        </Text>

        {/* Category tabs */}
        <HStack gap={2} mb={6} flexWrap="wrap">
          <Badge
            px={3} py={1.5} borderRadius="full" cursor="pointer" fontSize="xs" fontWeight="500"
            bg={activeCategory === 'all' ? 'rgba(232, 69, 126, 0.2)' : 'rgba(30, 30, 46, 0.6)'}
            color={activeCategory === 'all' ? '#e8457e' : 'gray.400'}
            border="1px solid"
            borderColor={activeCategory === 'all' ? 'rgba(232, 69, 126, 0.4)' : 'transparent'}
            onClick={() => setActiveCategory('all')}
          >
            All ({getAllBookmarks().length})
          </Badge>
          {CATEGORIES.map(cat => (
            <Badge
              key={cat.key}
              px={3} py={1.5} borderRadius="full" cursor="pointer" fontSize="xs" fontWeight="500"
              bg={activeCategory === cat.key ? 'rgba(232, 69, 126, 0.2)' : 'rgba(30, 30, 46, 0.6)'}
              color={activeCategory === cat.key ? '#e8457e' : 'gray.400'}
              border="1px solid"
              borderColor={activeCategory === cat.key ? 'rgba(232, 69, 126, 0.4)' : 'transparent'}
              onClick={() => setActiveCategory(cat.key)}
            >
              {cat.label} ({getByCategory(cat.key).length})
            </Badge>
          ))}
        </HStack>

        {items.length === 0 ? (
          <Flex h="40vh" align="center" justify="center">
            <VStack gap={3}>
              <Text fontSize="3xl">📚</Text>
              <Text color="gray.400" fontSize="sm" textAlign="center">
                {getTsundereMessage('emptyLibrary')}
              </Text>
              <Link href="/browse">
                <Text color="#e8457e" fontSize="sm" _hover={{ textDecoration: 'underline' }}>
                  Go find some manga, baka! →
                </Text>
              </Link>
            </VStack>
          </Flex>
        ) : (
          <Grid
            ref={gridRef}
            templateColumns={{
              base: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
              lg: 'repeat(4, 1fr)',
            }}
            gap={3}
          >
            {items.map(manga => (
              <Box
                key={manga.id}
                className="library-item"
                opacity={0}
                bg="rgba(30, 30, 46, 0.4)"
                border="1px solid rgba(42, 42, 62, 0.3)"
                borderRadius="xl"
                overflow="hidden"
                transition="all 0.2s"
                _hover={{ borderColor: 'rgba(232, 69, 126, 0.3)', bg: 'rgba(30, 30, 46, 0.6)' }}
              >
                <Flex p={3} gap={3}>
                  <Link href={`/manga/${manga.id}`}>
                    <Image
                      src={manga.cover || 'https://placehold.co/400x600/1e1e2e/e8457e.png?text=No+Cover'}
                      alt={manga.title}
                      w="70px"
                      h="100px"
                      borderRadius="lg"
                      objectFit="cover"
                      bg="gray.800"
                      flexShrink={0}
                      cursor="pointer"
                    />
                  </Link>
                  <Box flex={1} minW={0}>
                    <Link href={`/manga/${manga.id}`}>
                      <Text fontSize="sm" fontWeight="600" color="gray.100" lineClamp={2} cursor="pointer"
                        _hover={{ color: '#e8457e' }} transition="color 0.2s"
                      >
                        {manga.title}
                      </Text>
                    </Link>

                    {manga.lastReadChapter && (
                      <HStack gap={1} mt={1}>
                        <FiBookOpen size={12} color="#e8457e" />
                        <Text fontSize="xs" color="gray.400">
                          Ch. {manga.lastReadChapter.chapter}
                        </Text>
                      </HStack>
                    )}

                    {manga.lastReadAt && (
                      <HStack gap={1} mt={0.5}>
                        <FiClock size={11} color="gray" />
                        <Text fontSize="10px" color="gray.600">
                          {new Date(manga.lastReadAt).toLocaleDateString()}
                        </Text>
                      </HStack>
                    )}

                    {/* Category selector */}
                    <Flex mt={2} gap={1} flexWrap="wrap">
                      {CATEGORIES.map(cat => (
                        <Badge
                          key={cat.key}
                          size="xs"
                          px={1.5}
                          py={0.5}
                          borderRadius="sm"
                          cursor="pointer"
                          fontSize="9px"
                          bg={manga.category === cat.key ? `rgba(232, 69, 126, 0.2)` : 'rgba(30, 30, 46, 0.8)'}
                          color={manga.category === cat.key ? '#e8457e' : 'gray.500'}
                          onClick={() => updateCategory(manga.id, cat.key)}
                          _hover={{ color: '#e8457e' }}
                          transition="all 0.15s"
                        >
                          {cat.label}
                        </Badge>
                      ))}
                    </Flex>
                  </Box>
                  <Box
                    as="button"
                    p={1}
                    color="gray.600"
                    _hover={{ color: 'red.400' }}
                    transition="color 0.2s"
                    onClick={() => removeBookmark(manga.id)}
                    alignSelf="flex-start"
                  >
                    <FiTrash2 size={14} />
                  </Box>
                </Flex>
              </Box>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  )
}
