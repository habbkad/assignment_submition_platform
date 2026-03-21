import React, { useState } from "react";
import "./Sign_up.css";
import {
  Box,
  Button,
  Center,
  Flex,
  FormControl,
  FormLabel,
  Input,
  InputGroup,
  InputLeftElement,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Spinner,
  Text,
  useColorModeValue,
  useToast,
} from "@chakra-ui/react";
import { PhoneIcon } from "@chakra-ui/icons";
import { useAppDispatch } from "../../hooks/hook";
import { addUser } from "../../Redux/UserSlice";
import { useNavigate, useLocation } from "react-router-dom";
import api, { buildAuthHeaders } from "../../services/api";
import { motion } from "framer-motion";

type SignupState = {
  email: string;
  token: string;
  id: string;
  role: string;
};

function SignUp() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const signupState = location.state as SignupState | undefined;

  const [loading, setLoading] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [indexNumber, setIndexNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [gen, setGen] = useState("");
  const [gender, setGender] = useState("");
  const [guardianEmail, setGuardianEmail] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [email, setEmail] = useState(signupState?.email || "");

  const bg = useColorModeValue("gray.50", "gray.900");
  const cardBg = useColorModeValue("rgba(255, 255, 255, 0.88)", "rgba(15, 23, 42, 0.88)");
  const borderColor = useColorModeValue("gray.200", "whiteAlpha.200");
  const inputBg = useColorModeValue("white", "gray.800");
  const headerColor = useColorModeValue("gray.900", "white");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!signupState?.token) {
      toast({
        title: "Signup session missing",
        description: "Start from the signup page so your account credentials are created first.",
        status: "warning",
      });
      navigate("/signup");
      return;
    }

    setLoading(true);
    try {
      await api.post(
        "/api/v1/students",
        {
          firstName,
          middleName,
          lastName,
          indexNumber: Number(indexNumber),
          gen: Number(gen),
          gender,
          dayOfBirth: dateOfBirth,
          gardianEmail: guardianEmail,
          phone,
          email,
        },
        {
          headers: buildAuthHeaders(signupState.token),
        }
      );

      dispatch(addUser(signupState));
      navigate("/");
    } catch (error) {
      toast({
        title: "Profile setup failed",
        description: "Check the student details and try again.",
        status: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!signupState?.email) {
    return (
      <Box minH="100vh" bg={bg} display="flex" alignItems="center" justifyContent="center" px={4}>
        <Box
          bg={cardBg}
          p={8}
          rounded="3xl"
          border="1px solid"
          borderColor={borderColor}
          shadow="xl"
          maxW="lg"
          textAlign="center"
        >
          <Text fontSize="2xl" fontWeight="800" color={headerColor}>
            Start with account credentials
          </Text>
          <Text mt={3} color="gray.500">
            This page completes the student profile after the first signup step.
          </Text>
          <Button mt={6} bg="brand.600" color="white" _hover={{ bg: "brand.700" }} onClick={() => navigate("/signup")}>
            Go to signup
          </Button>
        </Box>
      </Box>
    );
  }

  return (
    <Box minH="100vh" bg={bg} py={12} px={4} display="flex" alignItems="center" justifyContent="center">
      {loading ? (
        <Center flexDir="column">
          <Spinner thickness="4px" speed="0.65s" emptyColor="gray.200" color="blue.500" size="xl" mb={4} />
          <Text color="gray.500" fontWeight="medium">
            Completing your student profile...
          </Text>
        </Center>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          style={{ width: "100%", maxWidth: "860px" }}
        >
          <Box
            bg={cardBg}
            p={{ base: 6, md: 10 }}
            rounded="3xl"
            shadow="2xl"
            border="1px solid"
            borderColor={borderColor}
            backdropFilter="blur(12px)"
          >
            <form onSubmit={handleSubmit}>
              <Box textAlign="center" mb={10}>
                <Text fontSize={{ base: "2xl", md: "3xl" }} fontWeight="800" color={headerColor}>
                  Complete your student profile
                </Text>
                <Text mt={2} color="gray.500">
                  Add the learner details needed to attach subscriptions, assignments, and course progress.
                </Text>
              </Box>

              <Flex direction={{ base: "column", md: "row" }} gap={5} mb={5}>
                <FormControl flex={1} isRequired>
                  <FormLabel>First Name</FormLabel>
                  <Input value={firstName} onChange={(e) => setFirstName(e.target.value)} bg={inputBg} size="lg" />
                </FormControl>
                <FormControl flex={1}>
                  <FormLabel>Middle Name</FormLabel>
                  <Input value={middleName} onChange={(e) => setMiddleName(e.target.value)} bg={inputBg} size="lg" />
                </FormControl>
                <FormControl flex={1} isRequired>
                  <FormLabel>Last Name</FormLabel>
                  <Input value={lastName} onChange={(e) => setLastName(e.target.value)} bg={inputBg} size="lg" />
                </FormControl>
              </Flex>

              <Flex direction={{ base: "column", md: "row" }} gap={5} mb={5}>
                <FormControl flex={1}>
                  <FormLabel>Gender</FormLabel>
                  <Input value={gender} onChange={(e) => setGender(e.target.value)} bg={inputBg} size="lg" />
                </FormControl>
                <FormControl flex={1}>
                  <FormLabel>Date of Birth</FormLabel>
                  <Input type="date" value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} bg={inputBg} size="lg" />
                </FormControl>
              </Flex>

              <Flex direction={{ base: "column", md: "row" }} gap={5} mb={5}>
                <FormControl flex={1} isRequired>
                  <FormLabel>Index Number</FormLabel>
                  <NumberInput value={indexNumber} onChange={(value) => setIndexNumber(value)} min={1}>
                    <NumberInputField bg={inputBg} h="3rem" />
                  </NumberInput>
                </FormControl>
                <FormControl flex={1}>
                  <FormLabel>Generation</FormLabel>
                  <NumberInput value={gen} onChange={(value) => setGen(value)} min={0}>
                    <NumberInputField bg={inputBg} h="3rem" />
                    <NumberInputStepper>
                      <NumberIncrementStepper />
                      <NumberDecrementStepper />
                    </NumberInputStepper>
                  </NumberInput>
                </FormControl>
                <FormControl flex={1} isRequired>
                  <FormLabel>Phone Number</FormLabel>
                  <InputGroup size="lg">
                    <InputLeftElement pointerEvents="none">
                      <PhoneIcon color="gray.400" />
                    </InputLeftElement>
                    <Input value={phone} onChange={(e) => setPhone(e.target.value)} bg={inputBg} type="tel" />
                  </InputGroup>
                </FormControl>
              </Flex>

              <Flex direction={{ base: "column", md: "row" }} gap={5} mb={10}>
                <FormControl flex={1} isRequired>
                  <FormLabel>Email address</FormLabel>
                  <Input value={email} onChange={(e) => setEmail(e.target.value)} bg={inputBg} type="email" />
                </FormControl>
                <FormControl flex={1}>
                  <FormLabel>Guardian Email</FormLabel>
                  <Input value={guardianEmail} onChange={(e) => setGuardianEmail(e.target.value)} bg={inputBg} type="email" />
                </FormControl>
              </Flex>

              <Button
                w="full"
                size="lg"
                bg="brand.600"
                color="white"
                type="submit"
                _hover={{ bg: "brand.700", transform: "translateY(-1px)" }}
              >
                Finish setup
              </Button>

              <Flex mt={6} justify="center" align="center">
                <Text color="gray.500" fontSize="sm">
                  Already have an account?{" "}
                  <Text
                    as="span"
                    color="blue.500"
                    fontWeight="semibold"
                    cursor="pointer"
                    _hover={{ textDecoration: "underline" }}
                    onClick={() => navigate("/login")}
                  >
                    Log in
                  </Text>
                </Text>
              </Flex>
            </form>
          </Box>
        </motion.div>
      )}
    </Box>
  );
}

export default SignUp;
