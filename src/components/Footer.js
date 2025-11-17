// src/components/Footer.js
import React from "react";
import { Box, HStack, IconButton, Text } from "@chakra-ui/react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <Box
      bgGradient="linear(to-b, #111827, #0f172a)"
      color="white"
      py={6}
      textAlign="center"
      mt={16}
    >
      {/* ✅ Social Media Icons */}
      <HStack spacing={6} justify="center" mb={3}>
        {/* ✅ Instagram */}
        <IconButton
          as="a"
          href="https://instagram.com/YOUR_INSTAGRAM_USERNAME" // public profile link
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          icon={<FaInstagram />}
          colorScheme="pink"
          variant="ghost"
          fontSize="24px"
          _hover={{ transform: "scale(1.2)", color: "#e1306c" }}
        />

        {/* ✅ WhatsApp */}
        <IconButton
          as="a"
          href="https://wa.me/9234567" // replace with your full number
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          icon={<FaWhatsapp />}
          colorScheme="whatsapp"
          variant="ghost"
          fontSize="24px"
          _hover={{ transform: "scale(1.2)", color: "#25D366" }}
        />
      </HStack>

      {/* ✅ Footer Text */}
      <Text fontSize="sm" color="gray.400">
        © {new Date().getFullYear()} Haris — All rights reserved.
      </Text>
    </Box>
  );
};

export default Footer;
