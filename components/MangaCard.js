'use client'

import { useRef, useEffect } from 'react'
import Link from 'next/link'
import { Box, Text, Badge, Image } from '@chakra-ui/react'
import anime from 'animejs/lib/anime.es.js'

export default function MangaCard({ manga, index = 0 }) {
  const cardRef = useRef(null)

  useEffect(() => {
    if (cardRef.current) {
      anime({
        targets: cardRef.current,
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 600,
        delay: index * 60,
        easing: 'easeOutCubic',
      })
    }
  }, [index])

  if (!manga) return null

  const statusColor = {
    ongoing: 'green',
    completed: 'blue',
    hiatus: 'yellow',
    cancelled: 'red',
  }

  return (
    <Link href={`/manga/${manga.id}`}>
      <Box
        ref={cardRef}
        opacity={0}
        position="relative"
        borderRadius="xl"
        overflow="hidden"
        cursor="pointer"
        className="manga-card-glow"
        bg="rgba(30, 30, 46, 0.6)"
        border="1px solid rgba(42, 42, 62, 0.5)"
        transition="all 0.3s ease"
        role="group"
      >
        {/* Cover */}
        <Box position="relative" paddingTop="140%" overflow="hidden">
          <Image
            src={manga.cover || 'https://placehold.co/400x600/1e1e2e/e8457e.png?text=No+Cover'}
            alt={manga.title}
            position="absolute"
            top={0}
            left={0}
            w="100%"
            h="100%"
            objectFit="cover"
            transition="transform 0.4s ease"
            _groupHover={{ transform: 'scale(1.08)' }}
          />
          {/* Gradient overlay */}
          <Box
            position="absolute"
            bottom={0}
            left={0}
            right={0}
            h="60%"
            bgGradient="to-t"
            gradientFrom="rgba(10, 10, 15, 0.95)"
            gradientVia="rgba(10, 10, 15, 0.5)"
            gradientTo="transparent"
          />

          {/* Status badge */}
          {manga.status && (
            <Badge
              position="absolute"
              top={2}
              right={2}
              colorPalette={statusColor[manga.status] || 'gray'}
              variant="solid"
              size="xs"
              fontSize="9px"
              textTransform="capitalize"
              borderRadius="md"
            >
              {manga.status}
            </Badge>
          )}

          {/* Title overlay */}
          <Box position="absolute" bottom={0} left={0} right={0} p={3}>
            <Text
              fontSize="sm"
              fontWeight="600"
              color="white"
              lineClamp={2}
              lineHeight="1.3"
            >
              {manga.title}
            </Text>
            {manga.author && manga.author !== 'Unknown' && (
              <Text fontSize="xs" color="gray.400" mt={1} truncate>
                {manga.author}
              </Text>
            )}
          </Box>
        </Box>
      </Box>
    </Link>
  )
}
