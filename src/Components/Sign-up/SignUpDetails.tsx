import React, { useState } from "react";
import {
  FormControl,
  FormLabel,
  Input,
  FormHelperText,
  Button,
  ButtonGroup,
  InputRightElement,
  InputGroup,
  Box,
  Center,
  Image,
  Text,
  Spinner,
  Flex,
  NumberInput,
  NumberInputField,
  NumberDecrementStepper,
  NumberIncrementStepper,
  NumberInputStepper,
  InputLeftElement,
} from "@chakra-ui/react";
import { useAppDispatch } from "../../hooks/hook";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { addUser } from "../../Redux/UserSlice";
import { PhoneIcon } from "@chakra-ui/icons";
type Props = {};

export default function SignUpDetails({}: Props) {
  const baseURL = "/api/v1/auth/signup";
  const userBaseURL = "/api/v1/students";
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [show, setShow] = React.useState(false);
  const handleClick = () => setShow(!show);
  const [loading, setLoading] = React.useState(false);

  const [input, setInput] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) =>
    setInput(event.target.value);

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        baseURL,
        {
          email,
          password,
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json;charset=UTF-8",
          },
        },
        { withCredentials: true }
      );
      console.log(data);
      // dispatch(addUser(data));
      navigate("/signup-details", { state: data });
    } catch (err) {
      console.log(err);
    }
  };

  const isError = input === "";
  return (
    <Box>
      {loading ? (
        <Center height={["100vh"]}>
          <Spinner
            thickness="4px"
            speed="0.65s"
            emptyColor="gray.200"
            color="blue.500"
            size="xl"
          />
        </Center>
      ) : (
        <div className="con">
          <Center height={["100vh"]}>
            <form onSubmit={handleSubmit}>
              <Box>
                <Center>
                  <Box>
                    <Image />
                    <Text fontSize={"3xl"}>Sign up</Text>
                  </Box>
                </Center>
                <Box></Box>

                <Box>
                  <Box>
                    <Text fontSize={["md"]}>Email</Text>
                    <Input
                      type="email"
                      placeholder="medium size"
                      size="md"
                      width={[300]}
                      variant="filled"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                      }}
                    />
                  </Box>

                  <Box>
                    {" "}
                    <Text fontSize={["md"]}>Password</Text>
                    <InputGroup size="md" width={[300]}>
                      <Input
                        pr="4.5rem"
                        type={show ? "text" : "password"}
                        placeholder="Enter password"
                        variant="filled"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                        }}
                      />
                      <InputRightElement width="4.5rem">
                        <Button h="1.75rem" size="sm" onClick={handleClick}>
                          {show ? "Hide" : "Show"}
                        </Button>
                      </InputRightElement>
                    </InputGroup>
                  </Box>
                </Box>
                <Box marginTop={5}>
                  <ButtonGroup variant="outline" spacing="6">
                    <Button
                      colorScheme="blue"
                      color={"white"}
                      width={200}
                      type="submit"
                      backgroundColor={"blue.400"}
                    >
                      submit
                    </Button>
                  </ButtonGroup>
                </Box>
              </Box>
            </form>
          </Center>
        </div>
      )}
    </Box>
  );
}
