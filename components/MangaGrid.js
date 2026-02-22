'use client'

import { Box, Grid, Text, HStack } from '@chakra-ui/react'
import MangaCard from './MangaCard'

export default function MangaGrid({ manga = [], title, subtitle, columns, showMore, onShowMore }) {
  if (!manga.length) return null

  return (
    <Box mb={10}>
      {title && (
        <HStack justify="space-between" align="center" mb={5}>
          <Box>
            <Text fontSize="xl" fontWeight="700" color="gray.100">
              {title}
            </Text>
            {subtitle && (
              <Text fontSize="sm" color="gray.500" mt={0.5}>
                {subtitle}
              </Text>
            )}
          </Box>
          {showMore && (
            <Text
              fontSize="sm"
              color="#e8457e"
              cursor="pointer"
              fontWeight="500"
              onClick={onShowMore}
              _hover={{ textDecoration: 'underline' }}
            >
              See more →
            </Text>
          )}
        </HStack>
      )}

      <Grid
        templateColumns={columns || {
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
    </Box>
  )
}
