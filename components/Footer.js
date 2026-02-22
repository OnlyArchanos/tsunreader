'use client'

import { Box, Container, Flex, Text, HStack } from '@chakra-ui/react'
import Link from 'next/link'
import { FiHeart } from 'react-icons/fi'

export default function Footer() {
  return (
    <Box
      as="footer"
      borderTop="1px solid rgba(42, 42, 62, 0.4)"
      py={8}
      mt={16}
    >
      <Container maxW="1400px" px={4}>
        <Flex
          direction={{ base: 'column', md: 'row' }}
          justify="space-between"
          align="center"
          gap={4}
        >
          <Box textAlign={{ base: 'center', md: 'left' }}>
            <HStack gap={2} justify={{ base: 'center', md: 'flex-start' }}>
              <Text
                fontSize="lg"
                fontWeight="800"
                bgGradient="to-r"
                gradientFrom="#e8457e"
                gradientTo="#ff7baa"
                bgClip="text"
              >
                ツン
              </Text>
              <Text fontSize="md" fontWeight="600" color="gray.300">
                Reader
              </Text>
            </HStack>
            <Text fontSize="xs" color="gray.600" mt={1}>
              It&apos;s not like I want you to read manga here or anything!
            </Text>
          </Box>

          <HStack gap={6} fontSize="xs" color="gray.500">
            <Link href="/browse">
              <Text _hover={{ color: '#e8457e' }} transition="color 0.2s">Browse</Text>
            </Link>
            <Link href="/library">
              <Text _hover={{ color: '#e8457e' }} transition="color 0.2s">Library</Text>
            </Link>
            <Link href="/random">
              <Text _hover={{ color: '#e8457e' }} transition="color 0.2s">Random</Text>
            </Link>
          </HStack>

          <Box textAlign={{ base: 'center', md: 'right' }}>
            <HStack fontSize="xs" color="gray.600" justify={{ base: 'center', md: 'flex-end' }}>
              <Text>Made with reluctant</Text>
              <FiHeart color="#e8457e" size={12} />
              <Text>B-baka!</Text>
            </HStack>
            <Text fontSize="10px" color="gray.700" mt={1}>
              Data from MangaDex & Jikan • Not affiliated with any manga publishers
            </Text>
          </Box>
        </Flex>
      </Container>
    </Box>
  )
}
