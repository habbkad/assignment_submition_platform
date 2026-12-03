import React, { useState } from "react";
import {
  Badge,
  Box,
  Button,
  Center,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  Input,
  InputGroup,
  InputRightElement,
  Spinner,
  Text,
  useToast,
  VStack,
  HStack,
  Icon,
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../../services/api";
import { FiArrowRight, FiBookOpen, FiShield, FiStar } from "react-icons/fi";

export default function SignUpDetails() {
  const navigate = useNavigate();
  const toast = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await api.post("/api/v1/auth/signup", {
        email,
        password,
        role: "student",
      });

      navigate("/signup-details", { state: data });
    } catch (error) {
      toast({
        title: "Sign up failed",
        description: "Check the email or try a different account.",
        status: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box minH="100vh" bg="app.bg" py={{ base: 6, md: 8 }} px={{ base: 4, md: 8 }} display="flex" alignItems="center" justifyContent="center">
      {loading ? (
        <Center flexDir="column">
          <Spinner thickness="4px" speed="0.65s" emptyColor="gray.200" color="blue.500" size="xl" mb={4} />
          <Text color="gray.500" fontWeight="medium">
            Creating your learner account...
          </Text>
        </Center>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          style={{ width: "100%", maxWidth: "1200px" }}
        >
          <HStack align="stretch" spacing={{ base: 0, xl: 12 }} flexDir={{ base: "column", xl: "row" }}>
            <Flex
              flex="1"
              rounded="md"
              p={{ base: 8, md: 10 }}
              bg="app.rail"
              border="1px solid"
              borderColor="whiteAlpha.120"
              color="white"
              minH={{ xl: "760px" }}
              direction="column"
              justify="space-between"
            >
              <Box>
                <HStack mb={6} spacing={4}>
                  <Box bg="whiteAlpha.120" rounded="sm" p={3}>
                    <Icon as={FiShield} boxSize={6} color="accent.400" />
                  </Box>
                  <Box>
                    <Text fontSize="2xl" fontWeight="800">Academic Precision</Text>
                    <Text color="gray.400" textTransform="uppercase" letterSpacing="0.18em" fontSize="xs">
                      Student onboarding
                    </Text>
                  </Box>
                </HStack>
                <Heading className="auth-hero-copy" fontSize={{ base: "4xl", md: "6xl" }} lineHeight="0.95" maxW="560px">
                  Enter the intellectual sanctuary.
                </Heading>
                <Text mt={6} color="gray.300" fontSize={{ base: "md", md: "xl" }} maxW="560px">
                  Create your learner account, unlock modular courses, and keep your submissions, notes, and feedback in one academic workspace.
                </Text>
              </Box>

              <VStack align="stretch" spacing={4}>
                <Box className="panel-surface" rounded="md" p={5}>
                  <Badge bg="accent.500" color="surface.900" mb={3}>Research access</Badge>
                  <Text fontWeight="700" color="app.text">Join as a student</Text>
                  <Text color="app.muted" mt={2}>Credential setup takes one step here, then the student profile finishes in the next screen.</Text>
                </Box>
              </VStack>
            </Flex>

            <Box
              flex={{ base: "unset", xl: "0 0 560px" }}
              bg="app.rail"
              p={{ base: 6, md: 8 }}
              rounded="md"
              shadow="sm"
              border="1px solid"
              borderColor="whiteAlpha.120"
              color="white"
              w="full"
              maxW="560px"
              alignSelf="center"
            >
              <form onSubmit={handleSubmit}>
                <Box mb={8}>
                  <Heading fontSize={{ base: "3xl", md: "4xl" }} fontWeight="800">
                    Create your account
                  </Heading>
                  <Text mt={3} color="gray.400">
                    Welcome to the future of academic collaboration.
                  </Text>
                </Box>

                <HStack spacing={4} mb={8}>
                  <Box flex="1" p={5} rounded="md" border="1px solid" borderColor="accent.500" bg="whiteAlpha.050">
                    <Icon as={FiBookOpen} color="accent.400" boxSize={5} mb={3} />
                    <Text fontWeight="700">Join as a Student</Text>
                    <Text color="gray.500" fontSize="sm">Researcher access</Text>
                  </Box>
                  <Box flex="1" p={5} rounded="md" border="1px solid" borderColor="whiteAlpha.120" bg="whiteAlpha.030" opacity={0.76}>
                    <Icon as={FiStar} color="gray.500" boxSize={5} mb={3} />
                    <Text fontWeight="700">Tutor onboarding</Text>
                    <Text color="gray.500" fontSize="sm">Create a tutor account</Text>
                  </Box>
                </HStack>

                <FormControl mb={5} isRequired>
                  <FormLabel color="gray.400" textTransform="uppercase" letterSpacing="0.18em" fontSize="xs">Institutional email</FormLabel>
                  <Input type="email" size="lg" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@institution.edu" />
                </FormControl>

                <FormControl mb={8} isRequired>
                  <FormLabel color="gray.400" textTransform="uppercase" letterSpacing="0.18em" fontSize="xs">Password</FormLabel>
                  <InputGroup size="lg">
                    <Input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} pr="5rem" placeholder="Create a password" />
                    <InputRightElement width="5rem">
                      <Button type="button" size="sm" variant="ghost" color="accent.300" onClick={() => setShowPassword((value) => !value)}>
                        {showPassword ? "Hide" : "Show"}
                      </Button>
                    </InputRightElement>
                  </InputGroup>
                </FormControl>

                <Button type="submit" w="full" size="lg" rightIcon={<FiArrowRight />}>
                  Continue
                </Button>

                <Text mt={5} color="gray.400" textAlign="center" fontSize="sm">
                  Joining as a tutor?{" "}
                  <Text as="span" color="accent.400" fontWeight="700" cursor="pointer" _hover={{ textDecoration: "underline" }} onClick={() => navigate("/signup-admin")}>
                    Create a tutor account
                  </Text>
                </Text>

                <Text mt={6} color="gray.400" textAlign="center" fontSize="sm">
                  Already part of the sanctuary?{" "}
                  <Text as="span" color="accent.400" fontWeight="700" cursor="pointer" _hover={{ textDecoration: "underline" }} onClick={() => navigate("/login")}>
                    Sign in
                  </Text>
                </Text>
              </form>
            </Box>
          </HStack>
        </motion.div>
      )}
    </Box>
  );
}
