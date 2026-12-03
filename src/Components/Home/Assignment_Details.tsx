import React from "react";
import {
  Badge,
  Box,
  Button,
  Grid,
  HStack,
  Progress,
  Stat,
  StatLabel,
  StatNumber,
  Text,
  VStack,
} from "@chakra-ui/react";
import { FiArrowRight, FiClock, FiGithub, FiLink, FiZap } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../../hooks/hook";

function AssignmentDetails() {
  const navigate = useNavigate();
  const { studentAssignments } = useAppSelector((state) => state.assignments);

  const submittedCount = studentAssignments.length;
  const approvedCount = studentAssignments.filter((assignment) => assignment.approved).length;
  const pendingCount = studentAssignments.filter((assignment) => !assignment.approved).length;
  const progressPercent = Math.min(100, Math.round((submittedCount / 6) * 100));

  return (
    <VStack align="stretch" spacing={6}>
      <Box bg="app.surface" rounded="md" p={{ base: 6, md: 8 }} shadow="sm">
        <HStack justify="space-between" align="start" mb={6} flexWrap="wrap">
          <Box>
            <Badge colorScheme="brand" mb={3} px={3} py={1} rounded="full">
              Progress overview
            </Badge>
            <Text fontSize={{ base: "2xl", md: "4xl" }} fontWeight="700">
              Keep your submission pipeline moving
            </Text>
            <Text mt={2} color="gray.500" maxW="2xl">
              Your dashboard combines status tracking, the latest tutor signals, and quick access to recent work.
            </Text>
          </Box>
          <Button rightIcon={<FiArrowRight />} colorScheme="brand" onClick={() => navigate("/submit-assignment")}>
            Submit new work
          </Button>
        </HStack>

        <Box rounded="sm" bg="app.elevated" p={5}>
          <HStack justify="space-between" mb={3}>
            <Text fontWeight="600">Course completion</Text>
            <Text color="teal.600" fontWeight="700">
              {progressPercent}%
            </Text>
          </HStack>
          <Progress value={progressPercent} colorScheme="brand" rounded="full" size="lg" />
        </Box>
      </Box>

      <Grid templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }} gap={4}>
        <Stat bg="app.surface" p={5} rounded="md" shadow="sm">
          <StatLabel>Total submissions</StatLabel>
          <StatNumber>{submittedCount}</StatNumber>
        </Stat>
        <Stat bg="app.surface" p={5} rounded="md" shadow="sm">
          <StatLabel>Approved</StatLabel>
          <StatNumber>{approvedCount}</StatNumber>
        </Stat>
        <Stat bg="app.surface" p={5} rounded="md" shadow="sm">
          <StatLabel>Pending review</StatLabel>
          <StatNumber>{pendingCount}</StatNumber>
        </Stat>
      </Grid>

      <Box bg="app.surface" rounded="md" p={6} shadow="sm">
        <HStack justify="space-between" mb={5}>
          <Box>
            <Text fontSize="xl" fontWeight="700">
              Recent submissions
            </Text>
            <Text color="gray.500">The latest work attached to your profile.</Text>
          </Box>
          <FiZap />
        </HStack>

        <VStack align="stretch" spacing={4}>
          {studentAssignments.map((assignment) => (
            <Box key={assignment._id} rounded="sm" bg="app.elevated" p={5}>
              <HStack justify="space-between" align="start" flexWrap="wrap">
                <Box>
                  <Text fontWeight="700">{assignment.title}</Text>
                  <Text color="gray.500" mt={1}>
                    {assignment.topic} • Week {assignment.week}
                  </Text>
                </Box>
                <Badge colorScheme={assignment.approved ? "green" : "orange"} px={3} py={1} rounded="full">
                  {assignment.approved ? "Approved" : "Pending"}
                </Badge>
              </HStack>

              <HStack spacing={5} mt={4} color="gray.600" flexWrap="wrap">
                <HStack>
                  <FiClock />
                  <Text>{new Date(assignment.date).toLocaleDateString()}</Text>
                </HStack>
                <HStack>
                  <FiGithub />
                  <Text>{assignment.github_link ? "Repository linked" : "Repository missing"}</Text>
                </HStack>
                <HStack>
                  <FiLink />
                  <Text>{assignment.demo_link ? "Demo linked" : "Demo missing"}</Text>
                </HStack>
              </HStack>
            </Box>
          ))}
        </VStack>
      </Box>
    </VStack>
  );
}

export default AssignmentDetails;
