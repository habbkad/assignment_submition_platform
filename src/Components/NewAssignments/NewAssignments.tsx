import React from "react";
import {
  Badge,
  Box,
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
} from "@chakra-ui/react";
import { useAppSelector } from "../../hooks/hook";
import AssignmentItem from "./AssignmentItem";

const NewAssignments = () => {
  const data = useAppSelector((state) => state.assignments.unapprovedAssignments);

  return (
    <Box>
      <Badge colorScheme="orange" mb={3} px={3} py={1} rounded="full">
        Review Queue
      </Badge>
      <Text fontSize={{ base: "2xl", md: "4xl" }} fontWeight="700">
        Unapproved assignments
      </Text>
      <Text mt={2} color="gray.500" maxW="2xl">
        Review the backlog with AI-assisted prioritization and open the items that still need a final tutor decision.
      </Text>

      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4} mt={6} mb={6}>
        <Stat bg="app.surface" p={5} rounded="md" shadow="sm">
          <StatLabel>Pending</StatLabel>
          <StatNumber>{data.length}</StatNumber>
        </Stat>
        <Stat bg="app.surface" p={5} rounded="md" shadow="sm">
          <StatLabel>With repo links</StatLabel>
          <StatNumber>{data.filter((item) => item.github_link).length}</StatNumber>
        </Stat>
        <Stat bg="app.surface" p={5} rounded="md" shadow="sm">
          <StatLabel>Missing demos</StatLabel>
          <StatNumber>{data.filter((item) => !item.demo_link).length}</StatNumber>
        </Stat>
      </SimpleGrid>

      <Box bg="app.surface" rounded="md" shadow="sm" overflow="hidden">
        <TableContainer>
          <Table variant="simple">
            <Thead bg="app.elevated">
              <Tr>
                <Th>Topic</Th>
                <Th>Gen</Th>
                <Th>Submitted</Th>
                <Th>Readiness</Th>
                <Th>Action</Th>
              </Tr>
            </Thead>
            <Tbody>
              {data.map((item) => (
                <AssignmentItem key={item._id} item={item} />
              ))}
            </Tbody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
};

export default NewAssignments;
