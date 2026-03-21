import React, { useState } from "react";
import {
  Box,
  Button,
  Center,
  FormControl,
  FormHelperText,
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

const SignUpAdmin = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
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
      await api.post("/api/v1/auth/signup", {
        email,
        password,
        role: "tutor",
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
    <Box minH="100vh" bg={bg} py={12} px={4} display="flex" alignItems="center" justifyContent="center">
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
                  Create tutor credentials
                </Heading>
                <Text mt={2} color="gray.500">
                  Add a tutor account for publishing topic modules and reviewing assignments.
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
                  placeholder="tutor@example.com"
                />
                <FormHelperText>We will use this address for tutor access.</FormHelperText>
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
                Create tutor account
              </Button>

              <Text mt={6} color="gray.500" textAlign="center" fontSize="sm">
                Back to{" "}
                <Text
                  as="span"
                  color="blue.500"
                  fontWeight="600"
                  cursor="pointer"
                  _hover={{ textDecoration: "underline" }}
                  onClick={() => navigate("/login")}
                >
                  login
                </Text>
              </Text>
            </form>
          </Box>
        </motion.div>
      )}
    </Box>
  );
};

export default SignUpAdmin;
