'use client'

import { useRef, useEffect } from 'react'
import Link from 'next/link'
import { Box, Text, Flex, Container, Button, Image } from '@chakra-ui/react'
import anime from 'animejs/lib/anime.es.js'
import { FiArrowRight } from 'react-icons/fi'

export default function HeroSection({ featured = [] }) {
  const heroRef = useRef(null)
  const titleRef = useRef(null)

  useEffect(() => {
    if (titleRef.current) {
      anime({
        targets: titleRef.current.children,
        opacity: [0, 1],
        translateY: [40, 0],
        delay: anime.stagger(120),
        duration: 900,
        easing: 'easeOutExpo',
      })
    }
  }, [])

  const hero = featured[0]

  return (
    <Box
      ref={heroRef}
      position="relative"
      minH={{ base: '400px', md: '500px' }}
      overflow="hidden"
      mb={10}
    >
      {/* Background image */}
      {hero?.cover && (
        <Image
          src={hero.coverFull || hero.cover}
          alt=""
          position="absolute"
          top={0}
          left={0}
          w="100%"
          h="100%"
          objectFit="cover"
          filter="blur(30px) brightness(0.25)"
          transform="scale(1.2)"
        />
      )}

      {/* Gradient overlays */}
      <Box
        position="absolute"
        inset={0}
        bgGradient="to-r"
        gradientFrom="rgba(10, 10, 15, 0.95)"
        gradientTo="rgba(10, 10, 15, 0.4)"
      />
      <Box
        position="absolute"
        bottom={0}
        left={0}
        right={0}
        h="150px"
        bgGradient="to-t"
        gradientFrom="#0a0a0f"
        gradientTo="transparent"
      />

      <Container maxW="1400px" px={4} position="relative" zIndex={1}>
        <Flex
          minH={{ base: '400px', md: '500px' }}
          align="center"
          gap={8}
          direction={{ base: 'column', md: 'row' }}
          py={8}
        >
          {/* Text side */}
          <Box flex={1} ref={titleRef}>
            <Text
              opacity={0}
              fontSize="xs"
              fontWeight="600"
              textTransform="uppercase"
              letterSpacing="0.15em"
              color="#e8457e"
              mb={3}
            >
              W-welcome back... it&apos;s not like I was waiting!
            </Text>
            <Text
              opacity={0}
              fontSize={{ base: '3xl', md: '4xl', lg: '5xl' }}
              fontWeight="800"
              lineHeight="1.1"
              color="white"
              mb={3}
            >
              Discover Your Next{' '}
              <Box as="span" bgGradient="to-r" gradientFrom="#e8457e" gradientTo="#ff7baa" bgClip="text">
                Obsession
              </Box>
            </Text>
            <Text
              opacity={0}
              fontSize={{ base: 'sm', md: 'md' }}
              color="gray.400"
              maxW="500px"
              lineHeight="1.7"
              mb={6}
            >
              {hero?.description
                ? hero.description.slice(0, 180) + (hero.description.length > 180 ? '...' : '')
                : "It's not like I curated thousands of manga just for you... b-baka!"}
            </Text>
            <Flex opacity={0} gap={3}>
              {hero && (
                <Link href={`/manga/${hero.id}`}>
                  <Button
                    bg="#e8457e"
                    color="white"
                    _hover={{ bg: '#d63366', transform: 'translateY(-2px)' }}
                    transition="all 0.2s"
                    borderRadius="xl"
                    px={6}
                    size="lg"
                    fontWeight="600"
                  >
                    Read Now <Box as={FiArrowRight} ml={2} />
                  </Button>
                </Link>
              )}
              <Link href="/browse">
                <Button
                  variant="outline"
                  borderColor="rgba(232, 69, 126, 0.4)"
                  color="gray.300"
                  _hover={{ bg: 'rgba(232, 69, 126, 0.1)', borderColor: '#e8457e' }}
                  borderRadius="xl"
                  px={6}
                  size="lg"
                  fontWeight="500"
                >
                  Browse All
                </Button>
              </Link>
            </Flex>
          </Box>

          {/* Featured cards */}
          <Flex
            display={{ base: 'none', lg: 'flex' }}
            gap={4}
            transform="perspective(1000px) rotateY(-5deg)"
          >
            {featured.slice(0, 3).map((manga, i) => (
              <Link key={manga.id} href={`/manga/${manga.id}`}>
                <Box
                  w="160px"
                  h="240px"
                  borderRadius="xl"
                  overflow="hidden"
                  border="1px solid rgba(232, 69, 126, 0.2)"
                  transition="all 0.3s"
                  _hover={{ transform: 'translateY(-8px)', borderColor: '#e8457e' }}
                  transform={`translateY(${i * 20}px)`}
                  className="manga-card-glow"
                >
                  <Image
                    src={manga.cover || 'https://placehold.co/400x600/1e1e2e/e8457e.png?text=No+Cover'}
                    alt={manga.title}
                    w="100%"
                    h="100%"
                    objectFit="cover"
                  />
                </Box>
              </Link>
            ))}
          </Flex>
        </Flex>
      </Container>
    </Box>
  )
}
