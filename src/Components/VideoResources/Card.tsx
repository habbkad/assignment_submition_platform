import {
  Box,
  Button,
  Heading,
  HStack,
  ListItem,
  Text,
  Stack,
  UnorderedList,
  useColorModeValue,
  Badge,
  Icon,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FiArrowRight, FiEdit3, FiVideo } from "react-icons/fi";
import { ModuleAssignment } from "../../utils/moduleAssignments";

interface Props {
  name: string;
  submitted: boolean;
  assignment: ModuleAssignment;
  courseName?: string;
  week?: number;
  moduleName?: string;
  accentColor?: string;
  onOpenModule: () => void;
  onSubmitAssignment: () => void;
}

export default function Card(props: Props) {
  const bgCard = useColorModeValue("rgba(255, 255, 255, 0.92)", "rgba(15, 23, 42, 0.88)");
  const borderColor = useColorModeValue("rgba(148, 163, 184, 0.2)", "rgba(255,255,255,0.12)");
  const muted = useColorModeValue("gray.500", "gray.300");
  const heading = useColorModeValue("gray.900", "white");
  const accent = props.accentColor || "#06b6d4";

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Box
        maxW={"300px"}
        w={"full"}
        bg={bgCard}
        backdropFilter="blur(12px)"
        border="1px solid"
        borderColor={borderColor}
        boxShadow={"md"}
        rounded={"2xl"}
        p={6}
        overflow={"hidden"}
        cursor="pointer"
        _hover={{ shadow: "2xl", borderColor: accent }}
        transition="all 0.3s"
      >
        <Box
          h={"62px"}
          bgGradient={`linear(to-r, ${accent}, brand.500)`}
          mt={-6}
          mx={-6}
          mb={6}
          pos={"relative"}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Icon as={FiVideo} color="white" boxSize={6} />
        </Box>
        <Stack spacing={3}>
          <HStack spacing={2} flexWrap="wrap">
            <Badge bg="blackAlpha.800" color="white" w="fit-content" rounded="full" px={3} py={1}>
              {props.courseName || "Course"}
            </Badge>
            {props.week ? (
              <Badge colorScheme="blue" variant="subtle" rounded="full" px={3} py={1}>
                Week {props.week}
              </Badge>
            ) : null}
            {props.submitted ? (
              <Badge colorScheme="green" variant="subtle" rounded="full" px={3} py={1}>
                Resource linked
              </Badge>
            ) : null}
          </HStack>
          <Heading
            color={heading}
            fontSize={"xl"}
            fontWeight="bold"
            noOfLines={2}
          >
            {props.name}
          </Heading>
          <Text color={muted} fontSize="sm">
            {props.moduleName || "Module"} lesson with an attached assignment and notes.
          </Text>
          <Box pt={2}>
            <Text fontSize="sm" fontWeight="700" color={heading}>
              Attached assignment
            </Text>
            <Text color={muted} fontSize="sm" mt={1}>
              {props.assignment.title}
            </Text>
            <UnorderedList mt={2} ml={4} color={muted} fontSize="xs" spacing={1}>
              {props.assignment.deliverables.slice(0, 2).map((deliverable) => (
                <ListItem key={deliverable}>{deliverable}</ListItem>
              ))}
            </UnorderedList>
          </Box>
        </Stack>
        <Stack mt={6} direction={"row"} spacing={4} align={"center"}>
          <Stack direction={"column"} spacing={1} fontSize={"sm"}>
            <Text color={muted} fontSize="xs" fontWeight="medium">
              Structured module
            </Text>
            <Text color={muted} fontSize="xs" fontWeight="medium">
              Includes notes, lesson, and submission path
            </Text>
          </Stack>
        </Stack>
        <HStack mt={5} spacing={3}>
          <Button size="sm" leftIcon={<FiArrowRight />} onClick={props.onOpenModule} flex={1}>
            Open module
          </Button>
          <Button
            size="sm"
            leftIcon={<FiEdit3 />}
            colorScheme="blue"
            onClick={props.onSubmitAssignment}
            flex={1}
          >
            Submit
          </Button>
        </HStack>
      </Box>
    </motion.div>
  );
}
