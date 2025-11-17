// src/components/Header.js
import React, { useEffect, useState } from "react";
import { HStack, Box, Link, IconButton, Flex, Text } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

const Header = () => {
  const [hidden, setHidden] = useState(false);
  const [lastY, setLastY] = useState(window.scrollY);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setHidden(currentY > lastY && currentY > 100);
      setLastY(currentY);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [lastY]);

  return (
    <Box
      as="header"
      position="fixed"
      top={hidden ? "-80px" : "0"}
      left="0"
      right="0"
      transition="top 0.3s ease-in-out"
      bg="linear-gradient(90deg, #0b1120 0%, #1f2937 100%)"
      color="white"
      zIndex="1000"
      boxShadow="md"
    >
      <Flex
        maxW="1200px"
        mx="auto"
        align="center"
        justify="space-between"
        p={3}
      >
        {/* ✅ Portfolio Name (Left Side) */}
        <Text
          fontSize={{ base: "lg", md: "xl" }}
          fontWeight="bold"
          color="#38bdf8"
          textShadow="0 0 10px rgba(56, 189, 248, 0.6)"
        >
          Haris Portfolio
        </Text>

        {/* ✅ GitHub Icon (Center) */}
        <HStack spacing={5}>
          <Link
            href="https://github.com/harisrajpoot974-hub"
            isExternal
            aria-label="GitHub"
          >
            <IconButton
              aria-label="GitHub"
              variant="ghost"
              color="#ffffff"
              icon={<FontAwesomeIcon icon={faGithub} />}
              _hover={{ color: "#c9510c" }}
            />
          </Link>
        </HStack>

        {/* ✅ Nav Links (Right Side) */}
        <HStack as="nav" spacing={4}>
          <Link href="#landing" _hover={{ color: "#63b3ed" }}>
            Home
          </Link>
          <Link href="#projects" _hover={{ color: "#63b3ed" }}>
            Projects
          </Link>
          <Link href="#contact" _hover={{ color: "#63b3ed" }}>
            Contact
          </Link>
        </HStack>
      </Flex>
    </Box>
  );
};

export default Header;
