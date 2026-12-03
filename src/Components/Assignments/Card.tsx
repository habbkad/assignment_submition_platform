import {
  Box,
  Heading,
  Text,
  Stack,
  useColorModeValue,
  Icon,
  Badge,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FiFileText } from "react-icons/fi";

interface Props {
  name: string;
  submitted: boolean;
}

export default function Card(props: Props) {
  const bgCard = useColorModeValue("app.surface", "app.surface");
  const borderColor = useColorModeValue("app.border", "app.border");
  
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Box
        maxW={"300px"}
        w={"full"}
        bg={bgCard}
        border="1px solid"
        borderColor={borderColor}
        boxShadow={"md"}
        rounded={"2xl"}
        p={6}
        overflow={"hidden"}
        cursor="pointer"
        _hover={{ shadow: "xl" }}
        transition="all 0.3s"
      >
        <Box
          h={"50px"}
          bg="brand.600"
          mt={-6}
          mx={-6}
          mb={6}
          pos={"relative"}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Icon as={FiFileText} color="white" boxSize={6} />
        </Box>
        <Stack spacing={3}>
          <Badge colorScheme="brand" w="fit-content" rounded="md" px={2} py={0.5}>
            Assignment
          </Badge>
          <Heading
            color={useColorModeValue("gray.800", "white")}
            fontSize={"xl"}
            fontWeight="bold"
            noOfLines={2}
          >
            {props.name}
          </Heading>
          <Text color={"gray.500"} fontSize="sm">
            Complete the assigned tasks...
          </Text>
        </Stack>
        <Stack mt={6} direction={"row"} spacing={4} align={"center"}>
          <Stack direction={"column"} spacing={1} fontSize={"sm"}>
            {props.submitted ? (
              <Badge colorScheme="green" variant="subtle" rounded="md" px={2}>
                Submitted
              </Badge>
            ) : (
              <Badge colorScheme="orange" variant="subtle" rounded="md" px={2}>
                Pending
              </Badge>
            )}
            <Text color={"gray.400"} fontSize="xs" fontWeight="medium">
              Due: Mar 24, 2026
            </Text>
          </Stack>
        </Stack>
      </Box>
    </motion.div>
  );
}
