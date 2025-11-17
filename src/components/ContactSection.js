// src/components/ContactSection.js
import React, { useState } from "react";
import {
  Box,
  Heading,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Button,
  FormErrorMessage,
  useToast,
  Stack,
  Text,
  Card,
  CardBody,
} from "@chakra-ui/react";

const ContactSection = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const toast = useToast();

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Invalid email";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const eObj = validate();
    setErrors(eObj);
    if (Object.keys(eObj).length > 0) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast({
        title: "Message sent successfully!",
        description: "Thank you for reaching out, Haris will get back to you soon.",
        status: "success",
        duration: 4000,
        isClosable: true,
      });
      console.log("Form submitted:", form);
    }, 1000);
  };

  return (
    <Box
      id="contact"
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
        Contact Me
      </Heading>
      <Text
        textAlign="center"
        color="gray.300"
        mb={10}
        fontSize={{ base: "md", md: "lg" }}
      >
        Feel free to reach out! I’d love to discuss new opportunities, collaborations, or ideas.
      </Text>

      {/* Contact Card */}
      <Card
        maxW="700px"
        mx="auto"
        bg="rgba(255, 255, 255, 0.05)"
        backdropFilter="blur(10px)"
        shadow="2xl"
        borderRadius="2xl"
        border="1px solid rgba(255,255,255,0.1)"
        _hover={{ transform: "translateY(-4px)", transition: "all 0.3s ease-in-out" }}
      >
        <CardBody>
          <form onSubmit={handleSubmit}>
            <Stack spacing={6}>
              <FormControl isInvalid={errors.name}>
                <FormLabel fontWeight="semibold" color="gray.200">
                  Full Name
                </FormLabel>
                <Input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  borderColor="gray.600"
                  focusBorderColor="#38bdf8"
                  bg="rgba(255,255,255,0.08)"
                  color="white"
                  _placeholder={{ color: "gray.400" }}
                />
                <FormErrorMessage>{errors.name}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={errors.email}>
                <FormLabel fontWeight="semibold" color="gray.200">
                  Email Address
                </FormLabel>
                <Input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  borderColor="gray.600"
                  focusBorderColor="#38bdf8"
                  bg="rgba(255,255,255,0.08)"
                  color="white"
                  _placeholder={{ color: "gray.400" }}
                />
                <FormErrorMessage>{errors.email}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={errors.message}>
                <FormLabel fontWeight="semibold" color="gray.200">
                  Your Message
                </FormLabel>
                <Textarea
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Type your message here..."
                  borderColor="gray.600"
                  focusBorderColor="#38bdf8"
                  bg="rgba(255,255,255,0.08)"
                  color="white"
                  _placeholder={{ color: "gray.400" }}
                />
                <FormErrorMessage>{errors.message}</FormErrorMessage>
              </FormControl>

              <Button
                type="submit"
                size="lg"
                isLoading={submitting}
                borderRadius="full"
                alignSelf="center"
                w="fit-content"
                px={10}
                bgGradient="linear(to-r, #38bdf8, #06b6d4)"
                color="white"
                _hover={{
                  bgGradient: "linear(to-r, #06b6d4, #38bdf8)",
                  transform: "scale(1.05)",
                }}
                transition="all 0.3s ease"
              >
                Send Message
              </Button>
            </Stack>
          </form>
        </CardBody>
      </Card>
    </Box>
  );
};

export default ContactSection;
