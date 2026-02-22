'use client'

import { useEffect, useState, useRef } from 'react'
import { Box, Container, Flex, Text, Spinner, VStack, HStack, Badge, Image } from '@chakra-ui/react'
import Link from 'next/link'
import axios from 'axios'
import anime from 'animejs/lib/anime.es.js'
import HeroSection from '@/components/HeroSection'
import MangaGrid from '@/components/MangaGrid'
import { useRouter } from 'next/navigation'

export default function Home() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const latestRef = useRef(null)
  const router = useRouter()

  useEffect(() => {
    async function fetchData() {
      try {
        const { data: result } = await axios.get('/api/trending?section=all')
        setData(result)
      } catch (err) {
        console.error('Failed to load homepage:', err)
      }
      setLoading(false)
    }
    fetchData()
  }, [])

  useEffect(() => {
    if (data && latestRef.current) {
      anime({
        targets: latestRef.current.querySelectorAll('.latest-item'),
        opacity: [0, 1],
        translateY: [40, 0],
        scale: [0.95, 1],
        delay: anime.stagger(60),
        duration: 800,
        easing: 'easeOutElastic(1, .8)',
      })
    }
  }, [data])

  if (loading) {
    return (
      <Flex h="60vh" align="center" justify="center">
        <VStack gap={4}>
          <Spinner size="xl" color="#e8457e" borderWidth="3px" />
          <Text color="gray.500" fontSize="sm">
            Hold on, I&apos;m getting it for you... n-not because I want to!
          </Text>
        </VStack>
      </Flex>
    )
  }

  return (
    <Box className="page-enter">
      {/* Hero */}
      <HeroSection featured={data?.popular?.slice(0, 5) || []} />

      <Container maxW="1400px" px={4}>
        {/* Latest Updates */}
        {data?.latest?.length > 0 && (
          <Box mb={10}>
            <HStack justify="space-between" align="center" mb={5}>
              <Box>
                <Text fontSize="xl" fontWeight="700" color="gray.100">
                  Latest Updates
                </Text>
                <Text fontSize="sm" color="gray.500" mt={0.5}>
                  Fresh chapters, hot off the press!
                </Text>
              </Box>
            </HStack>
            <Box 
              ref={latestRef}
              display="grid"
              gridTemplateColumns={{ base: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', md: 'repeat(4, 1fr)', lg: 'repeat(6, 1fr)' }}
              gap={5}
            >
              {data.latest.map((manga) => (
                <Link key={manga.id} href={`/manga/${manga.id}`}>
                  <Box
                    className="latest-item"
                    opacity={0}
                    position="relative"
                    borderRadius="2xl"
                    overflow="hidden"
                    cursor="pointer"
                    role="group"
                    boxShadow="0 10px 30px rgba(0,0,0,0.5)"
                    transition="transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s"
                    _hover={{ 
                      transform: 'translateY(-8px) scale(1.02)',
                      boxShadow: '0 20px 40px rgba(232, 69, 126, 0.3)' 
                    }}
                  >
                    <Box position="relative" w="100%" paddingTop="130%">
                      <Image
                        src={manga.image || 'https://placehold.co/400x600/1e1e2e/e8457e.png?text=No+Cover'}
                        alt={manga.title}
                        position="absolute"
                        top={0}
                        left={0}
                        w="100%"
                        h="100%"
                        objectFit="cover"
                        transition="transform 0.5s"
                        _groupHover={{ transform: 'scale(1.1)' }}
                        bg="gray.800"
                      />
                      <Box
                        position="absolute"
                        bottom={0}
                        left={0}
                        right={0}
                        bg="linear-gradient(to top, rgba(10,10,15,0.95) 0%, rgba(10,10,15,0.8) 50%, transparent 100%)"
                        p={4}
                        pt={12}
                        transition="all 0.3s"
                      >
                        <Text fontSize="md" fontWeight="800" color="white" noOfLines={2} lineHeight="1.2" mb={2}>
                          {manga.title}
                        </Text>
                        <HStack justify="space-between">
                          <Badge colorPalette="pink" variant="solid" size="sm" borderRadius="full" px={2}>
                            {manga.chapter === 'New' ? 'New' : `Ch. ${manga.chapter?.replace(/[^0-9.]/g, '') || '?'}`}
                          </Badge>
                          <Text fontSize="xs" fontWeight="bold" color="#ff7baa" opacity={0} transform="translateX(-10px)" transition="all 0.3s" _groupHover={{ opacity: 1, transform: 'translateX(0)' }}>
                            READ ➔
                          </Text>
                        </HStack>
                      </Box>
                    </Box>
                  </Box>
                </Link>
              ))}
            </Box>
          </Box>
        )}
      </Container>
    </Box>
  )
}
