import React, { useState } from "react";
import {
  Box,
  Button,
  Center,
  FormControl,
  FormLabel,
  Heading,
  Input,
  InputGroup,
  InputRightElement,
  Spinner,
  Text,
  useColorModeValue,
  useToast,
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../../services/api";

export default function SignUpDetails() {
  const navigate = useNavigate();
  const toast = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const bg = useColorModeValue("gray.50", "gray.900");
  const cardBg = useColorModeValue("rgba(255, 255, 255, 0.9)", "rgba(15, 23, 42, 0.88)");
  const borderColor = useColorModeValue("gray.200", "whiteAlpha.200");
  const inputBg = useColorModeValue("white", "gray.800");
  const headerColor = useColorModeValue("gray.900", "white");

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
    <Box minH="100vh" bg={bg} py={12} px={4} display="flex" alignItems="center" justifyContent="center">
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
          style={{ width: "100%", maxWidth: "460px" }}
        >
          <Box
            bg={cardBg}
            p={{ base: 6, md: 8 }}
            rounded="3xl"
            shadow="2xl"
            border="1px solid"
            borderColor={borderColor}
            backdropFilter="blur(14px)"
          >
            <form onSubmit={handleSubmit}>
              <Box textAlign="center" mb={8}>
                <Heading fontSize={{ base: "2xl", md: "3xl" }} fontWeight="800" color={headerColor}>
                  Create student credentials
                </Heading>
                <Text mt={2} color="gray.500">
                  Start with your login details, then complete the student profile.
                </Text>
              </Box>

              <FormControl mb={5} isRequired>
                <FormLabel>Email address</FormLabel>
                <Input
                  type="email"
                  size="lg"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  bg={inputBg}
                  placeholder="student@example.com"
                />
              </FormControl>

              <FormControl mb={8} isRequired>
                <FormLabel>Password</FormLabel>
                <InputGroup size="lg">
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    bg={inputBg}
                    pr="5rem"
                    placeholder="Create a password"
                  />
                  <InputRightElement width="5rem">
                    <Button type="button" size="sm" variant="ghost" onClick={() => setShowPassword((value) => !value)}>
                      {showPassword ? "Hide" : "Show"}
                    </Button>
                  </InputRightElement>
                </InputGroup>
              </FormControl>

              <Button type="submit" w="full" size="lg" bg="brand.600" color="white" _hover={{ bg: "brand.700" }}>
                Continue
              </Button>

              <Text mt={6} color="gray.500" textAlign="center" fontSize="sm">
                Already have an account?{" "}
                <Text
                  as="span"
                  color="blue.500"
                  fontWeight="600"
                  cursor="pointer"
                  _hover={{ textDecoration: "underline" }}
                  onClick={() => navigate("/login")}
                >
                  Sign in
                </Text>
              </Text>
            </form>
          </Box>
        </motion.div>
      )}
    </Box>
  );
}
