'use client'

import { useRef, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Box, Flex, Text, IconButton, Input, InputGroup, Button,
  Container, HStack, Badge, VStack, Image,
} from '@chakra-ui/react'
import { FiSearch, FiX, FiBookOpen, FiCompass, FiShuffle, FiLayers, FiMenu } from 'react-icons/fi'
import anime from 'animejs/lib/anime.es.js'
import axios from 'axios'

export default function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [searching, setSearching] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const logoRef = useRef(null)
  const searchRef = useRef(null)
  const router = useRouter()

  useEffect(() => {
    if (logoRef.current) {
      anime({
        targets: logoRef.current,
        translateY: [-20, 0],
        opacity: [0, 1],
        duration: 800,
        easing: 'easeOutExpo',
      })
    }
  }, [])

  useEffect(() => {
    if (!query.trim()) { setResults([]); return }
    const timeout = setTimeout(async () => {
      setSearching(true)
      try {
        const { data } = await axios.get(`/api/manga?action=search&q=${encodeURIComponent(query)}&limit=6`)
        setResults(data.manga || [])
      } catch { setResults([]) }
      setSearching(false)
    }, 400)
    return () => clearTimeout(timeout)
  }, [query])

  useEffect(() => {
    if (searchOpen && searchRef.current) {
      anime({
        targets: searchRef.current,
        opacity: [0, 1],
        translateY: [-10, 0],
        duration: 300,
        easing: 'easeOutCubic',
      })
      const input = searchRef.current?.querySelector('input')
      input?.focus()
    }
  }, [searchOpen])

  const closeSearch = () => {
    setSearchOpen(false)
    setQuery('')
    setResults([])
  }

  const handleResultClick = (id) => {
    closeSearch()
    router.push(`/manga/${id}`)
  }

  const navLinks = [
    { href: '/', label: 'Home', icon: <FiLayers /> },
    { href: '/browse', label: 'Browse', icon: <FiCompass /> },
    { href: '/library', label: 'Library', icon: <FiBookOpen /> },
    { href: '/random', label: 'Random', icon: <FiShuffle /> },
  ]

  return (
    <>
      <Box
        as="nav"
        position="fixed"
        top={0}
        left={0}
        right={0}
        zIndex={100}
        bg="rgba(10, 10, 15, 0.85)"
        backdropFilter="blur(20px)"
        borderBottom="1px solid rgba(42, 42, 62, 0.5)"
      >
        <Container maxW="1400px" px={4}>
          <Flex h="64px" align="center" justify="space-between">
            {/* Logo */}
            <Link href="/">
              <HStack gap={2} ref={logoRef} cursor="pointer" opacity={0}>
                <Text
                  fontSize="xl"
                  fontWeight="800"
                  bgGradient="to-r"
                  gradientFrom="#e8457e"
                  gradientTo="#ff7baa"
                  bgClip="text"
                  letterSpacing="-0.02em"
                >
                  ツン
                </Text>
                <Text fontSize="lg" fontWeight="600" color="gray.100" letterSpacing="-0.01em">
                  Reader
                </Text>
              </HStack>
            </Link>

            {/* Desktop Nav Links */}
            <HStack display={{ base: 'none', md: 'flex' }} gap={1}>
              {navLinks.map(link => (
                <Link key={link.href} href={link.href}>
                  <HStack
                    px={3}
                    py={2}
                    borderRadius="lg"
                    gap={2}
                    transition="all 0.2s"
                    _hover={{ bg: 'rgba(232, 69, 126, 0.1)', color: '#e8457e' }}
                    color="gray.400"
                  >
                    {link.icon}
                    <Text fontSize="sm" fontWeight="500">{link.label}</Text>
                  </HStack>
                </Link>
              ))}
            </HStack>

              {/* Right side */}
            <HStack gap={3}>
              <IconButton
                aria-label="Search"
                variant="ghost"
                color="gray.400"
                _hover={{ color: '#e8457e', bg: 'rgba(232, 69, 126, 0.1)' }}
                onClick={() => setSearchOpen(!searchOpen)}
                size="sm"
                borderRadius="lg"
              >
                {searchOpen ? <FiX size={18} /> : <FiSearch size={18} />}
              </IconButton>
              
              <Button
                variant="solid"
                size="sm"
                bg="#e8457e"
                color="white"
                _hover={{ bg: '#ff7baa', transform: 'translateY(-2px)' }}
                transition="all 0.2s"
                borderRadius="full"
                display={{ base: 'none', md: 'flex' }}
                px={5}
                fontWeight="bold"
                boxShadow="0 4px 14px 0 rgba(232,69,126,0.39)"
                onClick={() => {
                  import('@/components/ui/toaster').then(({ toaster }) => {
                    toaster.create({
                      title: "L-login?",
                      description: "Baka! I haven't even built the database for that yet! Just read anonymously for now...",
                      type: 'warning',
                      duration: 4000,
                    })
                  })
                }}
              >
                Login
              </Button>

              <IconButton
                display={{ base: 'flex', md: 'none' }}
                aria-label="Menu"
                variant="ghost"
                color="gray.400"
                _hover={{ color: '#e8457e' }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                size="sm"
                borderRadius="lg"
              >
                <FiMenu size={18} />
              </IconButton>
            </HStack>
          </Flex>
        </Container>

        {/* Search Dropdown Modal */}
        {searchOpen && (
          <Flex
            position="fixed"
            top="80px"
            left={0}
            right={0}
            justify="center"
            px={4}
            zIndex={90}
            pointerEvents="none"
          >
            <Box
              ref={searchRef}
              bg="rgba(16, 16, 32, 0.98)"
              border="1px solid rgba(232, 69, 126, 0.3)"
              py={6}
              px={6}
              borderRadius="2xl"
              boxShadow="0 25px 50px rgba(0,0,0,0.8), 0 0 40px rgba(232, 69, 126, 0.15)"
              pointerEvents="auto"
              w="100%"
              maxW="600px"
              backdropFilter="blur(20px)"
            >
              <InputGroup width="100%">
                <Input
                  placeholder="Type something already... b-baka!"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  bg="rgba(30, 30, 46, 0.8)"
                  border="1px solid rgba(42, 42, 62, 0.8)"
                  borderRadius="xl"
                  color="gray.100"
                  _placeholder={{ color: 'gray.500' }}
                  _focus={{ borderColor: '#e8457e', boxShadow: '0 0 0 1px #e8457e' }}
                  size="lg"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && query.trim()) {
                      closeSearch()
                      router.push(`/browse?q=${encodeURIComponent(query)}`)
                    }
                    if (e.key === 'Escape') closeSearch()
                  }}
                />
              </InputGroup>

              {/* Results */}
              {results.length > 0 && (
                <Box mt={6}>
                  <Text fontSize="sm" color="gray.400" mb={3} fontWeight="bold" textTransform="uppercase" letterSpacing="wider">
                    Quick Results
                  </Text>
                  <VStack align="stretch" gap={3}>
                    {results.slice(0, 4).map(manga => (
                      <Flex
                        key={manga.id}
                        p={3}
                        borderRadius="xl"
                        cursor="pointer"
                        transition="all 0.2s"
                        bg="rgba(42, 42, 62, 0.3)"
                        border="1px solid rgba(255,255,255,0.02)"
                        _hover={{ bg: 'rgba(232, 69, 126, 0.1)', borderColor: 'rgba(232, 69, 126, 0.3)', transform: 'translateY(-2px)' }}
                        onClick={() => handleResultClick(manga.id)}
                        align="center"
                        gap={4}
                      >
                        <Image
                          src={manga.image || manga.cover || 'https://placehold.co/400x600/1e1e2e/e8457e.png?text=No+Cover'}
                          alt={manga.title}
                          w="44px"
                          h="62px"
                          borderRadius="md"
                          objectFit="cover"
                          bg="gray.800"
                          boxShadow="md"
                        />
                        <Box flex={1} minW={0}>
                          <Text fontSize="sm" fontWeight="600" color="gray.100" truncate>
                            {manga.title}
                          </Text>
                          <HStack gap={2} mt={1}>
                            <Badge size="xs" colorPalette="pink" variant="subtle" fontSize="10px">
                              {manga.status || 'Unknown'}
                            </Badge>
                          </HStack>
                          {manga.genres?.length > 0 && (
                            <Text fontSize="10px" color="gray.500" mt={1} truncate>
                              {manga.genres.slice(0, 3).join(', ')}
                            </Text>
                          )}
                        </Box>
                      </Flex>
                    ))}
                  </VStack>
                  <Box
                    textAlign="center"
                    mt={5}
                    py={3}
                    cursor="pointer"
                    borderRadius="lg"
                    bg="rgba(232, 69, 126, 0.05)"
                    onClick={() => {
                      closeSearch()
                      router.push(`/browse?q=${encodeURIComponent(query)}`)
                    }}
                    color="#e8457e"
                    fontSize="sm"
                    fontWeight="600"
                    transition="all 0.2s"
                    _hover={{ bg: 'rgba(232, 69, 126, 0.15)' }}
                  >
                    See all results →
                  </Box>
                </Box>
              )}

              {searching && (
                <Text mt={3} textAlign="center" fontSize="sm" color="gray.500">
                  Searching... n-not because I want to help!
                </Text>
              )}
            </Box>
          </Flex>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <Box
            display={{ base: 'block', md: 'none' }}
            bg="rgba(16, 16, 32, 0.98)"
            borderBottom="1px solid rgba(42, 42, 62, 0.5)"
            py={2}
          >
            <Container maxW="1400px">
              <VStack align="stretch" gap={0}>
                {navLinks.map(link => (
                  <Link key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)}>
                    <HStack
                      px={4}
                      py={3}
                      gap={3}
                      color="gray.300"
                      _hover={{ bg: 'rgba(232, 69, 126, 0.1)', color: '#e8457e' }}
                      borderRadius="lg"
                    >
                      {link.icon}
                      <Text fontSize="sm" fontWeight="500">{link.label}</Text>
                    </HStack>
                  </Link>
                ))}
              </VStack>
            </Container>
          </Box>
        )}
      </Box>

      {/* Spacer */}
      <Box h="64px" />
    </>
  )
}
