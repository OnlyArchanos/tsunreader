'use client'

import { Box, Container, VStack, Text, Button } from '@chakra-ui/react'
import Link from 'next/link'
import { getTsundereMessage } from '@/lib/tsundere'

export default function NotFound() {
  return (
    <Box className="page-enter" pt={20}>
      <Container maxW="600px">
        <VStack gap={4} textAlign="center">
          <Text
            fontSize="8xl"
            fontWeight="900"
            bgGradient="to-r"
            gradientFrom="#e8457e"
            gradientTo="#ff7baa"
            bgClip="text"
            lineHeight="1"
          >
            404
          </Text>
          <Text fontSize="lg" fontWeight="600" color="gray.300">
            Page Not Found
          </Text>
          <Text fontSize="sm" color="gray.500">
            {getTsundereMessage('notFound')}
          </Text>
          <Link href="/">
            <Button
              mt={4}
              bg="#e8457e"
              color="white"
              _hover={{ bg: '#d63366' }}
              borderRadius="xl"
              px={6}
            >
              Take me home, b-baka!
            </Button>
          </Link>
        </VStack>
      </Container>
    </Box>
  )
}
