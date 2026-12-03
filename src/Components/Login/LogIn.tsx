import React, { useState } from "react";
import {
  Badge,
  FormControl,
  FormLabel,
  Input,
  Button,
  InputRightElement,
  InputGroup,
  Box,
  Flex,
  Center,
  Text,
  Spinner,
  useToast,
  Heading,
  VStack,
  HStack,
  Icon,
} from "@chakra-ui/react";
import { useAppDispatch } from "../../hooks/hook";
import { addUser } from "../../Redux/UserSlice";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../../services/api";
import { FiArrowRight, FiMail, FiShield, FiZap } from "react-icons/fi";
const LogIn = () => {
  const baseURL = "/api/v1/auth/login";

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const toast = useToast();
  const [loading, setLoading] = React.useState(false);
  const [show, setShow] = React.useState(false);
  const handleClick = () => setShow(!show);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginRole, setLoginRole] = useState<"student" | "tutor">("student");

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post(
        baseURL,
        {
          email: email.trim().toLowerCase(),
          password,
          role: loginRole,
        },
      );

      window.localStorage.removeItem("demo_role");
      dispatch(addUser(data));
      setLoading(false);
      navigate("/");
    } catch (err) {
      setLoading(false);
      toast({
        title: "Login failed",
        description: (err as any)?.response?.data?.message || "Check your email and password and try again.",
        status: "error",
      });
    }
  };

  return (
    <Box
      minH="100vh"
      bg="app.bg"
      px={{ base: 4, md: 8, xl: 12 }}
      py={{ base: 6, md: 8 }}
      display="flex"
      alignItems="center"
      justifyContent="center"
    >
      {loading ? (
        <Center flexDir="column">
          <Spinner
            thickness="4px"
            speed="0.65s"
            emptyColor="gray.200"
            color="blue.500"
            size="xl"
            mb={4}
          />
          <Text color="gray.500" fontWeight="medium">
            Authenticating...
          </Text>
        </Center>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          style={{ width: "100%", maxWidth: "1200px" }}
        >
          <Flex gap={{ base: 6, xl: 12 }} align="stretch" direction={{ base: "column", xl: "row" }}>
            <Flex
              flex="1"
              rounded="md"
              p={{ base: 8, md: 10 }}
              bg="app.rail"
              border="1px solid"
              borderColor="whiteAlpha.120"
              color="white"
              minH={{ xl: "760px" }}
              justify="space-between"
              direction="column"
            >
              <Box>
                <HStack mb={6} spacing={4}>
                  <Box bg="whiteAlpha.120" rounded="sm" p={3}>
                    <Icon as={FiShield} boxSize={6} color="accent.400" />
                  </Box>
                  <Box>
                    <Text fontSize="2xl" fontWeight="800">Academic Precision</Text>
                    <Text color="gray.400" textTransform="uppercase" letterSpacing="0.18em" fontSize="xs">
                      Curated Learning Workspace
                    </Text>
                  </Box>
                </HStack>
                <Heading className="auth-hero-copy" fontSize={{ base: "4xl", md: "6xl" }} lineHeight="0.95" maxW="560px">
                  Enter the academic sanctuary.
                </Heading>
                <Text mt={6} color="gray.300" fontSize={{ base: "md", md: "xl" }} maxW="560px">
                  Move through courses, modules, assignments, and AI study support in one disciplined workspace.
                </Text>
              </Box>

              <VStack align="stretch" spacing={4}>
                <Box className="panel-surface" rounded="md" p={5}>
                  <Badge bg="accent.500" color="surface.900" mb={3}>System operational</Badge>
                  <Text fontWeight="700" color="app.text">Secure student and tutor access</Text>
                  <Text color="app.muted" mt={2}>Use your seeded accounts or your own registered account to enter the workspace.</Text>
                </Box>
                <HStack spacing={8} color="gray.400" fontSize="sm" letterSpacing="0.16em" textTransform="uppercase">
                  <Text>Institutional Integrity</Text>
                  <Text>AI Insights</Text>
                </HStack>
              </VStack>
            </Flex>

            <Box
              flex={{ base: "unset", xl: "0 0 460px" }}
              bg="app.rail"
              p={{ base: 6, md: 8 }}
              rounded="md"
              shadow="sm"
              border="1px solid"
              borderColor="whiteAlpha.120"
              color="white"
              alignSelf="center"
              w="full"
              maxW="460px"
            >
              <form onSubmit={handleSubmit}>
                <Box textAlign="center" mb={8}>
                  <Box bg="whiteAlpha.100" rounded="sm" p={3} w="fit-content" mx="auto" mb={4}>
                    <Icon as={FiZap} color="accent.400" boxSize={5} />
                  </Box>
                  <Heading fontSize="4xl" fontWeight="800">
                    Sign in
                  </Heading>
                  <Text mt={2} color="gray.400">
                    Choose your account type, then enter your credentials.
                  </Text>
                </Box>

                <HStack bg="whiteAlpha.100" p={1} rounded="md" mb={6}>
                  {(["student", "tutor"] as const).map((role) => (
                    <Button
                      key={role}
                      type="button"
                      flex={1}
                      variant={loginRole === role ? "solid" : "ghost"}
                      bg={loginRole === role ? "brand.600" : "transparent"}
                      color="white"
                      _hover={{ bg: loginRole === role ? "brand.700" : "whiteAlpha.200" }}
                      onClick={() => setLoginRole(role)}
                      aria-pressed={loginRole === role}
                    >
                      {role === "student" ? "Student login" : "Tutor login"}
                    </Button>
                  ))}
                </HStack>

                <FormControl mt={6}>
                  <FormLabel color="gray.400" textTransform="uppercase" letterSpacing="0.18em" fontSize="xs">
                    Institutional email
                  </FormLabel>
                  <InputGroup size="lg">
                    <InputRightElement pointerEvents="none">
                      <Icon as={FiMail} color="gray.500" />
                    </InputRightElement>
                    <Input
                      type="email"
                      placeholder="name@institution.edu"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </InputGroup>
                </FormControl>

                <FormControl mt={6}>
                  <Flex justify="space-between" align="center" mb={2}>
                    <FormLabel m={0} color="gray.400" textTransform="uppercase" letterSpacing="0.18em" fontSize="xs">
                      Password
                    </FormLabel>
                  </Flex>
                  <InputGroup size="lg">
                    <InputRightElement width="5rem">
                      <Button
                        type="button"
                        h="1.75rem"
                        size="sm"
                        onClick={handleClick}
                        variant="ghost"
                        color="accent.300"
                      >
                        {show ? "Hide" : "Show"}
                      </Button>
                    </InputRightElement>
                    <Input
                      pr="5rem"
                      type={show ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </InputGroup>
                </FormControl>

                <Button mt={10} w="full" size="lg" type="submit" rightIcon={<FiArrowRight />}>
                  Sign In
                </Button>

                <Text mt={8} color="gray.400" textAlign="center" fontSize="sm">
                  New to the platform?{" "}
                  <Text
                    as="span"
                    color="accent.400"
                    fontWeight="700"
                    cursor="pointer"
                    _hover={{ textDecoration: "underline" }}
                    onClick={() => navigate("/signup")}
                  >
                    Request enrollment
                  </Text>
                </Text>
              </form>
            </Box>
          </Flex>
        </motion.div>
      )}
    </Box>
  );
};

export default LogIn;
