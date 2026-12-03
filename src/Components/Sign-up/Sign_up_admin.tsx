import React, { useState } from "react";
import {
  Badge,
  Box,
  Button,
  Center,
  Flex,
  FormControl,
  FormHelperText,
  FormLabel,
  Heading,
  Input,
  InputGroup,
  InputRightElement,
  Spinner,
  Text,
  useToast,
  HStack,
  Icon,
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../../services/api";
import { FiArrowRight, FiBookOpen, FiShield, FiUsers } from "react-icons/fi";

const SignUpAdmin = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [staffId, setStaffId] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/api/v1/auth/signup", {
        email,
        password,
        role: "tutor",
        firstName,
        lastName,
        staffId: Number(staffId),
        phone,
      });

      toast({
        title: "Tutor account created",
        description: "The tutor can now sign in and manage topic modules.",
        status: "success",
      });
      navigate("/login");
    } catch (error) {
      toast({
        title: "Tutor signup failed",
        description: "Check the email and try again.",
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
            Creating tutor account...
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
                    <Text fontSize="2xl" fontWeight="800">Curator Portal</Text>
                    <Text color="gray.400" textTransform="uppercase" letterSpacing="0.18em" fontSize="xs">
                      Tutor onboarding
                    </Text>
                  </Box>
                </HStack>
                <Heading className="auth-hero-copy" fontSize={{ base: "4xl", md: "6xl" }} lineHeight="0.95" maxW="560px">
                  Create the curator workspace.
                </Heading>
                <Text mt={6} color="gray.300" fontSize={{ base: "md", md: "xl" }} maxW="560px">
                  Add tutors who publish modular courses, review submissions, and guide academic quality with AI as support rather than replacement.
                </Text>
              </Box>

              <Box className="panel-surface" rounded="md" p={5}>
                <Badge bg="accent.500" color="surface.900" mb={3}>Curator access</Badge>
                <Text fontWeight="700" color="app.text">Tutor credentials</Text>
                <Text color="app.muted" mt={2}>This creates backend access for publishing course modules and completing review work.</Text>
              </Box>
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
                    Register as a tutor
                  </Heading>
                  <Text mt={3} color="gray.400">
                    Curator access for course management and review operations.
                  </Text>
                </Box>

                <HStack spacing={4} mb={8}>
                  <Box flex="1" p={5} rounded="md" border="1px solid" borderColor="accent.500" bg="whiteAlpha.050">
                    <Icon as={FiUsers} color="accent.400" boxSize={5} mb={3} />
                    <Text fontWeight="700">Register as a Tutor</Text>
                    <Text color="gray.500" fontSize="sm">Curator access</Text>
                  </Box>
                  <Box flex="1" p={5} rounded="md" border="1px solid" borderColor="whiteAlpha.120" bg="whiteAlpha.030" opacity={0.76}>
                    <Icon as={FiBookOpen} color="gray.500" boxSize={5} mb={3} />
                    <Text fontWeight="700">Student access</Text>
                    <Text color="gray.500" fontSize="sm">Separate onboarding</Text>
                  </Box>
                </HStack>

                <HStack spacing={4} mb={5}>
                  <FormControl isRequired>
                    <FormLabel color="gray.400" textTransform="uppercase" letterSpacing="0.18em" fontSize="xs">First name</FormLabel>
                    <Input value={firstName} onChange={(event) => setFirstName(event.target.value)} placeholder="First name" />
                  </FormControl>
                  <FormControl isRequired>
                    <FormLabel color="gray.400" textTransform="uppercase" letterSpacing="0.18em" fontSize="xs">Last name</FormLabel>
                    <Input value={lastName} onChange={(event) => setLastName(event.target.value)} placeholder="Last name" />
                  </FormControl>
                </HStack>

                <HStack spacing={4} mb={5}>
                  <FormControl isRequired>
                    <FormLabel color="gray.400" textTransform="uppercase" letterSpacing="0.18em" fontSize="xs">Staff ID</FormLabel>
                    <Input type="number" value={staffId} onChange={(event) => setStaffId(event.target.value)} placeholder="Staff ID" />
                  </FormControl>
                  <FormControl>
                    <FormLabel color="gray.400" textTransform="uppercase" letterSpacing="0.18em" fontSize="xs">Phone</FormLabel>
                    <Input type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Phone number" />
                  </FormControl>
                </HStack>

                <FormControl mb={5} isRequired>
                  <FormLabel color="gray.400" textTransform="uppercase" letterSpacing="0.18em" fontSize="xs">Institutional email</FormLabel>
                  <Input type="email" size="lg" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@institution.edu" />
                  <FormHelperText color="gray.500">We will use this address for tutor access.</FormHelperText>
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
                  Create tutor account
                </Button>

                <Text mt={6} color="gray.400" textAlign="center" fontSize="sm">
                  Back to{" "}
                  <Text as="span" color="accent.400" fontWeight="700" cursor="pointer" _hover={{ textDecoration: "underline" }} onClick={() => navigate("/login")}>
                    login
                  </Text>
                </Text>
              </form>
            </Box>
          </HStack>
        </motion.div>
      )}
    </Box>
  );
};

export default SignUpAdmin;
