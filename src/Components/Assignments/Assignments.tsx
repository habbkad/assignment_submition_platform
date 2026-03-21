import React from "react";
import {
  Badge,
  Box,
  Button,
  Flex,
  HStack,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  Table,
  TableContainer,
  Tbody,
  Text,
  Th,
  Thead,
  Tr,
  useColorModeValue,
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { useAppSelector, useStudentAssignments } from "../../hooks/hook";
import TableRow from "./TableRow";
import { normalizeResourcesState } from "../../Redux/ResourcesSlice";
import { deriveStudentHistory } from "../../utils/history";

const Assignments = () => {
  const navigate = useNavigate();
  const { student } = useAppSelector((state) => state.student);
  const { studentAssignments } = useAppSelector((state) => state.assignments);
  const rawResources = useAppSelector((state) => state.resources);
  const { courses, subscriptions } = normalizeResourcesState(rawResources);
  const surface = useColorModeValue("rgba(255,255,255,0.94)", "rgba(18,24,40,0.88)");
  const elevated = useColorModeValue("rgba(240,244,255,0.9)", "rgba(26,34,53,0.88)");
  const border = useColorModeValue("rgba(212,220,240,0.9)", "rgba(30,42,62,0.9)");
  const titleColor = useColorModeValue("gray.900", "white");
  const muted = useColorModeValue("gray.600", "gray.300");

  useStudentAssignments(student._id);
  const history = deriveStudentHistory(courses, subscriptions, studentAssignments);

  return (
    <Box>
      <Flex
        justify="space-between"
        align={{ base: "start", md: "center" }}
        direction={{ base: "column", md: "row" }}
        gap={4}
        mb={6}
      >
        <Box>
          <Badge colorScheme="blue" mb={3} px={3} py={1} rounded="full">
            Learning Progress
          </Badge>
          <Text fontSize={{ base: "2xl", md: "4xl" }} fontWeight="700" color={titleColor}>
            Assignments built for review, not chaos
          </Text>
          <Text mt={2} color={muted} maxW="2xl">
            Track approvals, open the latest submission context, and move back into the upload flow without losing where you are.
          </Text>
        </Box>
        <Button
          rightIcon={<FiArrowRight />}
          bg="brand.600"
          color="white"
          _hover={{ bg: "brand.700" }}
          onClick={() => navigate("/submit-assignment")}
        >
          Submit another assignment
        </Button>
      </Flex>

      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4} mb={6}>
        <Stat bg={surface} p={5} rounded="3xl" shadow="lg" border="1px solid" borderColor={border}>
          <StatLabel>Total submissions</StatLabel>
          <StatNumber>{studentAssignments.length}</StatNumber>
        </Stat>
        <Stat bg={surface} p={5} rounded="3xl" shadow="lg" border="1px solid" borderColor={border}>
          <StatLabel>Approved</StatLabel>
          <StatNumber>{studentAssignments.filter((item) => item.approved).length}</StatNumber>
        </Stat>
        <Stat bg={surface} p={5} rounded="3xl" shadow="lg" border="1px solid" borderColor={border}>
          <StatLabel>Pending</StatLabel>
          <StatNumber>{studentAssignments.filter((item) => !item.approved).length}</StatNumber>
        </Stat>
      </SimpleGrid>

      <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6} mb={6}>
        <Box bg={surface} rounded="3xl" shadow="xl" border="1px solid" borderColor={border} p={6}>
          <HStack justify="space-between" mb={5}>
            <Box>
              <Text fontSize="xl" fontWeight="700" color={titleColor}>
                Submitted history
              </Text>
              <Text color={muted}>Assignments already submitted across your courses.</Text>
            </Box>
            <Badge bg="accent.500" color="surface.900">
              {history.submittedAssignments.length}
            </Badge>
          </HStack>

          {history.submittedAssignments.length ? (
            history.submittedAssignments.slice(0, 5).map((item) => (
              <Box key={item.key} bg={elevated} rounded="2xl" p={4} border="1px solid" borderColor={border} mb={3}>
                <HStack justify="space-between" mb={1}>
                  <Text fontWeight="700" color={titleColor}>
                    {item.title}
                  </Text>
                  <Badge colorScheme={item.status === "reviewed" ? "green" : "blue"}>
                    {item.status === "reviewed" ? "Reviewed" : "Submitted"}
                  </Badge>
                </HStack>
                <Text color={muted} fontSize="sm">
                  {item.topic} • Week {item.week}
                </Text>
              </Box>
            ))
          ) : (
            <Text color={muted}>No assignment submissions yet.</Text>
          )}
        </Box>

        <Box bg={surface} rounded="3xl" shadow="xl" border="1px solid" borderColor={border} p={6}>
          <HStack justify="space-between" mb={5}>
            <Box>
              <Text fontSize="xl" fontWeight="700" color={titleColor}>
                Missed history
              </Text>
              <Text color={muted}>Course-module assignments that still have no submission recorded.</Text>
            </Box>
            <Badge colorScheme="red">
              {history.missedAssignments.length}
            </Badge>
          </HStack>

          {history.missedAssignments.length ? (
            history.missedAssignments.slice(0, 5).map((item) => (
              <Box key={item.key} bg={elevated} rounded="2xl" p={4} border="1px solid" borderColor={border} mb={3}>
                <HStack justify="space-between" mb={1}>
                  <Text fontWeight="700" color={titleColor}>
                    {item.title}
                  </Text>
                  <Badge colorScheme="red">Missed</Badge>
                </HStack>
                <Text color={muted} fontSize="sm">
                  {item.topic} • Week {item.week}
                </Text>
              </Box>
            ))
          ) : (
            <Text color={muted}>No missed assignments detected for your current courses.</Text>
          )}
        </Box>
      </SimpleGrid>

      <Box bg={surface} rounded="3xl" shadow="xl" overflow="hidden" border="1px solid" borderColor={border}>
        <TableContainer>
          <Table variant="simple">
            <Thead bg={elevated}>
              <Tr>
                <Th>Topic</Th>
                <Th>Week</Th>
                <Th>Submitted</Th>
                <Th>Status</Th>
              </Tr>
            </Thead>
            <Tbody>
              {studentAssignments.length ? (
                studentAssignments.map((item: any) => <TableRow key={item._id} item={item} />)
              ) : (
                <Tr>
                  <Th colSpan={4}>
                    <HStack justify="center" py={10}>
                      <Text color={muted}>No submissions yet.</Text>
                    </HStack>
                  </Th>
                </Tr>
              )}
            </Tbody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
};

export default Assignments;
