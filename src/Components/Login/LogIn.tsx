import React, { useState } from "react";
import {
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
  useColorModeValue,
  Heading,
} from "@chakra-ui/react";
import { useAppDispatch } from "../../hooks/hook";
import { addUser } from "../../Redux/UserSlice";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../../services/api";

interface Props {}

const LogIn = (props: Props) => {
  const baseURL = "/api/v1/auth/login";

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const toast = useToast();
  const [loading, setLoading] = React.useState(false);
  const [show, setShow] = React.useState(false);
  const handleClick = () => setShow(!show);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const bg = useColorModeValue("gray.50", "gray.900");
  const cardBg = useColorModeValue(
    "rgba(255, 255, 255, 0.85)",
    "rgba(26, 32, 44, 0.85)",
  );
  const borderColor = useColorModeValue("gray.200", "gray.700");
  const inputBg = useColorModeValue("white", "gray.800");
  const headerColor = useColorModeValue("gray.800", "white");

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post(
        baseURL,
        {
          email,
          password,
        },
      );

      window.localStorage.removeItem("demo_role");
      dispatch(addUser(data));
      setLoading(false);
      navigate("/");
    } catch (err) {
      console.log(err);
      setLoading(false);
      toast({
        title: "Login failed",
        description: "Check your email and password and try again.",
        status: "error",
      });
    }
  };

  return (
    <Box
      minH="100vh"
      bg={bg}
      py={12}
      px={4}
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
          style={{ width: "100%", maxWidth: "450px" }}
        >
          <Box
            bg={cardBg}
            p={8}
            rounded="2xl"
            shadow="2xl"
            border="1px solid"
            borderColor={borderColor}
            backdropFilter="blur(12px)"
          >
            <form onSubmit={handleSubmit}>
              <Box textAlign="center" mb={8}>
                <Heading fontSize="3xl" fontWeight="bold" color={headerColor}>
                  Welcome Back
                </Heading>
                <Text mt={2} color="gray.500">
                  Sign in to your account
                </Text>
              </Box>

              <FormControl mt={6}>
                <FormLabel fontWeight="medium">Email address</FormLabel>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  size="lg"
                  variant="filled"
                  rounded="lg"
                  _focus={{ borderColor: "blue.500", bg: inputBg }}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </FormControl>

              <FormControl mt={6}>
                <FormLabel fontWeight="medium">Password</FormLabel>
                <InputGroup size="lg">
                  <Input
                    pr="4.5rem"
                    type={show ? "text" : "password"}
                    placeholder="Enter your password"
                    variant="filled"
                    rounded="lg"
                    _focus={{ borderColor: "blue.500", bg: inputBg }}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <InputRightElement width="4.5rem">
                    <Button
                      type="button"
                      h="1.75rem"
                      size="sm"
                      onClick={handleClick}
                      variant="ghost"
                      colorScheme="blue"
                    >
                      {show ? "Hide" : "Show"}
                    </Button>
                  </InputRightElement>
                </InputGroup>
              </FormControl>

              <Button
                mt={10}
                w="full"
                size="lg"
                colorScheme="blue"
                type="submit"
                rounded="lg"
                boxShadow="0 4px 14px 0 rgba(49, 130, 206, 0.39)"
                _hover={{
                  transform: "translateY(-2px)",
                  boxShadow: "0 6px 20px 0 rgba(49, 130, 206, 0.39)",
                }}
                transition="all 0.2s"
              >
                Sign In
              </Button>

              <Flex mt={6} justify="center" align="center">
                <Text color="gray.500" fontSize="sm">
                  Don't have an account?{" "}
                  <Text
                    as="span"
                    color="blue.500"
                    fontWeight="semibold"
                    cursor="pointer"
                    _hover={{ textDecoration: "underline" }}
                    onClick={() => navigate("/signup")}
                  >
                    Sign up
                  </Text>
                </Text>
              </Flex>
            </form>
          </Box>
        </motion.div>
      )}
    </Box>
  );
};

export default LogIn;
