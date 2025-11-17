// src/components/ProjectsSection.js
import React from "react";
import {
  Box,
  SimpleGrid,
  Image,
  Heading,
  Text,
  Card,
  CardBody,
  LinkBox,
  LinkOverlay,
} from "@chakra-ui/react";
import project1 from "../assets/project1.jpeg";
import project2 from "../assets/project2.jpg";
import project3 from "../assets/project3.jpg";
import project4 from "../assets/project4.jpg";
import thumbnail from "../assets/thumbnail.jpg";


const projects = [
  {
    title: "Reservation Booking App",
    desc: "A restaurant booking app built with React, featuring smooth UI, date picker, and form validation.",
    img: project1,
    url: "https://github.com/harisrajpoot974-hub/little-lemon",
  },
  {
    title: "Portfolio Website",
    desc: "An elegant portfolio built with React and Chakra UI.",
    img: project2,
    url: "https://github.com/harisrajpoot974-hub/portfolio",
  },
  {
    title: "Weather Dashboard",
    desc: "A React weather app with live API integration.",
    img: project3,
    url: "https://github.com/harisrajpoot974-hub/weather-dashboard",
  },
  {
    title: "Landing Page Design",
    desc: "A creative responsive landing page design.",
    img: project4, // You can choose project4 or project5 here
    url: "https://github.com/harisrajpoot974-hub/landing-page",
  },
];

const ProjectsSection = () => (
  <Box
    id="projects"
    py={24}
    px={4}
    bgGradient="linear(to-b, #0f172a, #1e293b, #111827)"
    color="white"
  >
    {/* Section Title */}
    <Heading
      textAlign="center"
      mb={3}
      fontWeight="bold"
      fontSize={{ base: "2xl", md: "3xl" }}
      color="#38bdf8"
      textShadow="0 0 10px rgba(56, 189, 248, 0.6)"
    >
      Featured Projects
    </Heading>
    <Text
      textAlign="center"
      color="gray.300"
      mb={10}
      fontSize={{ base: "md", md: "lg" }}
    >
      A selection of my favorite projects — blending creativity, design, and
      functionality.
    </Text>

    {/* Project Cards Grid */}
    <SimpleGrid
      columns={{ base: 1, sm: 2, lg: 2 }}
      spacing={8}
      maxW="1200px"
      mx="auto"
    >
      {projects.map((p, i) => (
        <LinkBox key={i}>
          <Card
            bg="rgba(255,255,255,0.05)"
            borderRadius="2xl"
            shadow="2xl"
            border="1px solid rgba(255,255,255,0.1)"
            overflow="hidden"
            transition="all 0.3s ease"
            _hover={{
              transform: "translateY(-6px) scale(1.02)",
              shadow: "0px 0px 20px rgba(56,189,248,0.3)",
            }}
          >
            {/* Clickable Project Image */}
            <Image
              src={p.img}
              alt={p.title}
              objectFit="cover"
              h="220px"
              w="100%"
              borderTopRadius="2xl"
              cursor="pointer"
              transition="all 0.3s ease"
              _hover={{
                transform: "scale(1.03)",
                filter: "brightness(1.1)",
              }}
            />

            <CardBody>
              <Heading size="md" mb={2} color="#38bdf8">
                <LinkOverlay href={p.url} target="_blank" rel="noopener noreferrer">
                  {p.title}
                </LinkOverlay>
              </Heading>
              <Text mb={4} color="gray.300" fontSize="sm">
                {p.desc}
              </Text>
            </CardBody>
          </Card>
        </LinkBox>
      ))}
    </SimpleGrid>
  </Box>
);

export default ProjectsSection;
