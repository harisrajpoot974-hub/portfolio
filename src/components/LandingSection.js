import React from "react";
import { Box, Avatar, Heading, Text, Stack, Button } from "@chakra-ui/react";
import { FaDownload } from "react-icons/fa";
import avatarImg from "../assets/avatar.jpg";

const LandingSection = () => {
  return (
    <Box
      id="landing"
      minH="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      pt="80px"
      bgGradient="linear(to-b, #0f172a, #1e293b)"
      color="white"
    >
      <Stack spacing={6} align="center" textAlign="center" w="100%" px={4}>
        {/* Profile Avatar */}
        <Avatar
          src={avatarImg}
          size="2xl"
          border="4px solid #38bdf8"
          boxShadow="0 0 20px rgba(56, 189, 248, 0.5)"
        />

        {/* Name & Title */}
        <Heading
          as="h1"
          fontSize={{ base: "2xl", md: "4xl" }}
          fontWeight="bold"
          color="#38bdf8"
        >
          Haris — Front-End Developer
        </Heading>

        {/* Bio Text */}
        <Text
          maxW="700px"
          fontSize={{ base: "md", md: "lg" }}
          lineHeight="1.8"
          color="gray.300"
        >
          Passionate front-end developer in training, tech enthusiast, cricket lover, and
          experienced gamer. Always eager to learn and grow. Currently enrolled in the
          Front-End Web Development course at Arfa Karim Incubation Center under NAVTTC.
        </Text>

        {/* ✅ Download Resume Button */}
        <Button
          as="a"
          href="/haris-resume.pdf"  // ✅ File name (place this in /public folder)
          download
          rightIcon={<FaDownload />}
          bgGradient="linear(to-r, #38bdf8, #06b6d4)"
          color="white"
          borderRadius="full"
          px={8}
          py={6}
          fontWeight="bold"
          _hover={{
            bgGradient: "linear(to-r, #06b6d4, #38bdf8)",
            transform: "scale(1.05)",
            boxShadow: "0 0 20px rgba(56,189,248,0.6)",
          }}
          transition="all 0.3s ease"
        >
          Download Resume
        </Button>
      </Stack>
    </Box>
  );
};

export default LandingSection;
