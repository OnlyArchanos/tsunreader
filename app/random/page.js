'use client'

import { useState, useRef, useEffect } from 'react'
import {
  Box, Container, Flex, Text, VStack, HStack, Badge,
  Spinner, Button, Image,
} from '@chakra-ui/react'
import Link from 'next/link'
import axios from 'axios'
import anime from 'animejs/lib/anime.es.js'
import { FiShuffle, FiBookOpen, FiUser, FiClock } from 'react-icons/fi'
import { getTsundereMessage } from '@/lib/tsundere'

export default function RandomPage() {
  const [manga, setManga] = useState(null)
  const [loading, setLoading] = useState(true)
  const cardRef = useRef(null)

  async function fetchRandom() {
    setLoading(true)
    setManga(null)
    try {
      const { data } = await axios.get('/api/manga/random')
      setManga(data)
    } catch (err) {
      console.error(err)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchRandom()
  }, [])

  useEffect(() => {
    if (manga && cardRef.current) {
      anime({
        targets: cardRef.current,
        opacity: [0, 1],
        rotateY: [90, 0],
        duration: 800,
        easing: 'easeOutExpo',
      })
    }
  }, [manga])

  return (
    <Box className="page-enter" pt={8}>
      <Container maxW="800px" px={4}>
        <VStack gap={2} mb={8} textAlign="center">
          <Text fontSize="2xl" fontWeight="700" color="gray.100">
            Random Manga
          </Text>
          <Text fontSize="sm" color="gray.500">
            {getTsundereMessage('randomManga')}
          </Text>
        </VStack>

        {loading && (
          <Flex h="50vh" align="center" justify="center">
            <VStack gap={4}>
              <Spinner size="xl" color="#e8457e" borderWidth="3px" />
              <Text color="gray.500" fontSize="sm">{getTsundereMessage('loading')}</Text>
            </VStack>
          </Flex>
        )}

        {!loading && !manga && (
          <Flex h="40vh" align="center" justify="center">
            <VStack gap={3}>
              <Text fontSize="3xl">😤</Text>
              <Text color="gray.400" fontSize="sm">{getTsundereMessage('error')}</Text>
              <Button
                variant="outline"
                borderColor="#e8457e"
                color="#e8457e"
                size="sm"
                borderRadius="xl"
                onClick={fetchRandom}
              >
                Try Again
              </Button>
            </VStack>
          </Flex>
        )}

        {!loading && manga && (
          <Flex justify="center" align="center" minH="50vh">
            <Box
            ref={cardRef}
            opacity={0}
            w="100%"
            maxW="800px"
            position="relative"
            bg="rgba(20, 20, 30, 0.85)"
            backdropFilter="blur(20px)"
            border="1px solid rgba(232, 69, 126, 0.15)"
            borderRadius="3xl"
            overflow="hidden"
            boxShadow="0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 40px rgba(232, 69, 126, 0.15)"
            style={{ perspective: '1200px' }}
          >
            {/* Background Glow */}
            <Box position="absolute" top="-20%" right="-10%" w="60%" h="60%" bg="rgba(232, 69, 126, 0.15)" filter="blur(100px)" zIndex={0} pointerEvents="none" />
            
            <Flex direction={{ base: 'column', md: 'row' }} gap={0} position="relative" zIndex={1}>
              {/* Cover */}
              <Box w={{ base: '100%', md: '300px' }} flexShrink={0} p={6}>
                <Image
                  src={manga.coverFull || manga.cover || manga.image || 'https://placehold.co/400x600/1e1e2e/e8457e.png?text=No+Cover'}
                  alt={manga.title}
                  w="100%"
                  h={{ base: '350px', md: '420px' }}
                  objectFit="cover"
                  borderRadius="2xl"
                  boxShadow="0 10px 30px rgba(0,0,0,0.4)"
                  transition="transform 0.3s"
                  _hover={{ transform: 'scale(1.02)' }}
                />
              </Box>

              {/* Details */}
              <VStack align="stretch" p={8} pt={{ base: 0, md: 8 }} gap={4} flex={1}>
                <Text fontSize="3xl" fontWeight="800" color="white" lineHeight="1.2" letterSpacing="-0.02em">
                  {manga.title}
                </Text>

                <HStack gap={4} flexWrap="wrap">
                  {manga.status && (
                    <Badge
                      colorPalette={manga.status === 'ongoing' ? 'green' : manga.status === 'completed' ? 'blue' : 'pink'}
                      variant="solid"
                      textTransform="uppercase"
                      px={3} py={1}
                      borderRadius="full"
                      fontSize="xs"
                      fontWeight="bold"
                    >
                      {manga.status}
                    </Badge>
                  )}
                  {manga.rating && (
                     <HStack gap={1} color="pink.400" fontSize="sm" fontWeight="bold">
                       <Text>★ {manga.rating}</Text>
                     </HStack>
                  )}
                </HStack>

                <Flex flexWrap="wrap" gap={2}>
                  {manga.genres?.slice(0, 8).map((tag, i) => (
                    <Badge
                      key={tag.id || i}
                      size="sm"
                      px={3}
                      py={1}
                      borderRadius="full"
                      bg="rgba(10, 10, 15, 0.5)"
                      border="1px solid rgba(255, 255, 255, 0.05)"
                      color="gray.300"
                      fontSize="xs"
                      fontWeight="600"
                    >
                      {tag.name || tag}
                    </Badge>
                  ))}
                </Flex>

                <Box flex={1} mt={2}>
                  <Text fontSize="sm" color="gray.400" lineHeight="1.8" lineClamp={6}>
                    {manga.description?.replace(/<[^>]*>?/gm, '') || 'No description... how mysterious!'}
                  </Text>
                </Box>

                <HStack gap={4} mt={6}>
                  <Link href={`/manga/${manga.id}`} style={{ flex: 1 }}>
                    <Button
                      w="100%"
                      size="lg"
                      bg="linear-gradient(135deg, #e8457e 0%, #ff7baa 100%)"
                      color="white"
                      _hover={{ transform: 'translateY(-2px)', boxShadow: '0 8px 20px rgba(232, 69, 126, 0.3)' }}
                      _active={{ transform: 'translateY(0)' }}
                      transition="all 0.2s"
                      borderRadius="xl"
                      px={8}
                      fontWeight="bold"
                    >
                      <FiBookOpen style={{ marginRight: 8 }} /> Read Now
                    </Button>
                  </Link>
                  <Button
                    flex={1}
                    size="lg"
                    variant="outline"
                    borderColor="rgba(232, 69, 126, 0.5)"
                    color="#e8457e"
                    bg="rgba(232, 69, 126, 0.05)"
                    _hover={{ bg: 'rgba(232, 69, 126, 0.15)', transform: 'translateY(-2px)' }}
                    _active={{ transform: 'translateY(0)' }}
                    transition="all 0.2s"
                    borderRadius="xl"
                    px={8}
                    fontWeight="bold"
                    onClick={fetchRandom}
                  >
                     Reroll <FiShuffle style={{ marginLeft: 8 }} />
                  </Button>
                </HStack>
              </VStack>
            </Flex>
          </Box>
          </Flex>
        )}
      </Container>
    </Box>
  )
}
