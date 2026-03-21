import React, { useMemo } from "react";
import {
  Badge,
  Box,
  Button,
  Grid,
  HStack,
  Icon,
  Progress,
  SimpleGrid,
  Stack,
  Text,
  VStack,
  useColorModeValue,
} from "@chakra-ui/react";
import {
  FiArrowRight,
  FiBookOpen,
  FiCheckCircle,
  FiClipboard,
  FiCompass,
  FiClock,
  FiZap,
} from "react-icons/fi";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAppSelector, useStudent } from "../../hooks/hook";
import { normalizeResourcesState } from "../../Redux/ResourcesSlice";
import { deriveStudentHistory } from "../../utils/history";

const MotionBox = motion(Box);

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.user);
  const { student } = useAppSelector((state) => state.student);
  const { studentAssignments } = useAppSelector((state) => state.assignments);
  const rawResources = useAppSelector((state) => state.resources);
  const { courses, subscriptions } = useMemo(
    () => normalizeResourcesState(rawResources),
    [rawResources]
  );

  useStudent(user.id);

  const elevated = useColorModeValue("rgba(240,244,255,0.9)", "rgba(26,34,53,0.88)");
  const border = useColorModeValue("rgba(212,220,240,0.9)", "rgba(30,42,62,0.9)");
  const titleColor = useColorModeValue("gray.900", "white");
  const muted = useColorModeValue("gray.600", "gray.300");

  const enrolledCourses = courses.filter((course) => subscriptions.includes(course.slug));
  const pendingAssignments = studentAssignments.filter((assignment) => !assignment.approved);
  const completedAssignments = studentAssignments.filter((assignment) => assignment.approved);
  const history = deriveStudentHistory(courses, subscriptions, studentAssignments);
  const activeCourse = enrolledCourses[0] || courses[0];
  const latestAssignment = pendingAssignments[0] || studentAssignments[0];
  const completion = enrolledCourses.length
    ? Math.round(
        (completedAssignments.length /
          Math.max(
            1,
            enrolledCourses.reduce((sum, course) => sum + course.moduleCount, 0)
          )) *
          100
      )
    : 0;

  return (
    <MotionBox initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
      <Stack spacing={6}>
        <Box className="panel-surface" rounded="32px" p={{ base: 6, md: 8 }} shadow="2xl">
          <Grid templateColumns={{ base: "1fr", xl: "1.15fr 0.85fr" }} gap={6} alignItems="center">
            <Box>
              <Badge bg="accent.500" color="surface.900" mb={4} px={3} py={1}>
                Student Dashboard
              </Badge>
              <Text fontSize={{ base: "3xl", md: "5xl" }} lineHeight="1" fontWeight="800" color={titleColor}>
                Good to see you back, {student.firstName || "student"}.
              </Text>
              <Text mt={4} color={muted} maxW="2xl" fontSize={{ base: "md", md: "lg" }}>
                Continue through your enrolled courses, keep module notes close, and move assignments from draft to reviewed without losing context.
              </Text>
              <HStack mt={6} spacing={3} flexWrap="wrap">
                <Button onClick={() => navigate("/resources")} rightIcon={<FiArrowRight />}>
                  Continue learning
                </Button>
                <Button variant="outline" onClick={() => navigate("/submit-assignment")}>
                  Submit assignment
                </Button>
              </HStack>
            </Box>

            <Box
              rounded="28px"
              p={6}
              bgGradient="linear(to-br, rgba(37,99,235,0.98), rgba(10,14,26,0.98))"
              color="white"
              border="1px solid"
              borderColor="whiteAlpha.200"
            >
              <HStack justify="space-between" mb={4}>
                <Badge bg="whiteAlpha.200" color="white">
                  Next up
                </Badge>
                <Icon as={FiZap} color="accent.300" />
              </HStack>
              <Text fontSize="2xl" fontWeight="800">
                {activeCourse?.name || "Explore a course"}
              </Text>
              <Text mt={2} color="whiteAlpha.800">
                {activeCourse?.description || "Subscribe to a course to unlock modules and assignments."}
              </Text>
              <Box mt={6}>
                <HStack justify="space-between" mb={2}>
                  <Text fontSize="sm" color="whiteAlpha.800">
                    Overall progress
                  </Text>
                  <Text fontSize="sm" fontWeight="700">
                    {completion}%
                  </Text>
                </HStack>
                <Progress value={completion} colorScheme="cyan" rounded="full" size="sm" />
              </Box>
            </Box>
          </Grid>
        </Box>

        <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} spacing={4}>
          <MetricCard label="Enrolled courses" value={enrolledCourses.length} icon={FiBookOpen} />
          <MetricCard label="Modules available" value={enrolledCourses.reduce((sum, course) => sum + course.moduleCount, 0)} icon={FiCompass} />
          <MetricCard label="Pending reviews" value={pendingAssignments.length} icon={FiClock} />
          <MetricCard label="Approved work" value={completedAssignments.length} icon={FiCheckCircle} />
        </SimpleGrid>

        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
          <MetricCard label="Assignments submitted" value={history.submittedAssignments.length} icon={FiClipboard} />
          <MetricCard label="Assignments missed" value={history.missedAssignments.length} icon={FiClock} />
          <MetricCard label="Courses taken" value={history.takenCourses.length} icon={FiBookOpen} />
        </SimpleGrid>

        <Grid templateColumns={{ base: "1fr", xl: "1.08fr 0.92fr" }} gap={6}>
          <Box className="panel-surface" rounded="28px" p={6} shadow="xl">
            <HStack justify="space-between" mb={5}>
              <Box>
                <Text fontSize="2xl" fontWeight="800" color={titleColor}>
                  Continue by course
                </Text>
                <Text color={muted}>Select a course to enter its module list and attached assignments.</Text>
              </Box>
              <Button variant="outline" onClick={() => navigate("/resources")}>
                Open catalog
              </Button>
            </HStack>

            <VStack align="stretch" spacing={4}>
              {enrolledCourses.map((course) => (
                <Box
                  key={course.slug}
                  rounded="24px"
                  p={5}
                  bg={elevated}
                  border="1px solid"
                  borderColor={border}
                >
                  <HStack justify="space-between" align="start" mb={3}>
                    <Box>
                      <Badge bg={course.accentColor} color="white" mb={2}>
                        {course.level || "Course"}
                      </Badge>
                      <Text fontSize="xl" fontWeight="700" color={titleColor}>
                        {course.name}
                      </Text>
                    </Box>
                    <Text color={muted} fontSize="sm">
                      {course.moduleCount} modules
                    </Text>
                  </HStack>
                  <Text color={muted} mb={4}>
                    {course.description}
                  </Text>
                  <HStack justify="space-between" color={muted} fontSize="sm" mb={4}>
                    <Text>Weeks {course.weeks.join(", ")}</Text>
                    <Text>{course.stack || "Learning track"}</Text>
                  </HStack>
                  <Button
                    rightIcon={<FiArrowRight />}
                    onClick={() => navigate("/resources")}
                    variant="outline"
                    w={{ base: "full", md: "auto" }}
                  >
                    View modules
                  </Button>
                </Box>
              ))}
            </VStack>
          </Box>

          <VStack align="stretch" spacing={6}>
            <Box
              rounded="28px"
              p={6}
              bg="rgba(10,14,26,0.96)"
              color="white"
              border="1px solid"
              borderColor="whiteAlpha.200"
              shadow="xl"
            >
              <Badge bg="whiteAlpha.200" color="white" mb={3}>
                Due soon
              </Badge>
              <Text fontSize="2xl" fontWeight="800">
                {latestAssignment?.title || "No pending submissions"}
              </Text>
              <Text mt={2} color="whiteAlpha.800">
                {latestAssignment
                  ? `${latestAssignment.topic || "Assignment"} • Week ${latestAssignment.week}`
                  : "You are clear for now. Explore a course to find the next module task."}
              </Text>
              <Button mt={5} onClick={() => navigate("/assignments")}>
                View all assignments
              </Button>
            </Box>

            <Box className="panel-surface" rounded="28px" p={6} shadow="xl">
              <HStack justify="space-between" mb={5}>
                <Box>
                  <Text fontSize="xl" fontWeight="800" color={titleColor}>
                    Recent submissions
                  </Text>
                  <Text color={muted}>The latest work and review status across your modules.</Text>
                </Box>
                <Icon as={FiClipboard} color="accent.500" />
              </HStack>

              <VStack align="stretch" spacing={3}>
                {studentAssignments.slice(0, 4).map((assignment) => (
                  <Box key={assignment._id} rounded="22px" p={4} bg={elevated} border="1px solid" borderColor={border}>
                    <HStack justify="space-between" align="start">
                      <Box>
                        <Text fontWeight="700" color={titleColor}>
                          {assignment.title}
                        </Text>
                        <Text color={muted} fontSize="sm">
                          {assignment.topic} • Week {assignment.week}
                        </Text>
                      </Box>
                      <Badge colorScheme={assignment.approved ? "green" : "orange"}>
                        {assignment.approved ? "Reviewed" : "Pending"}
                      </Badge>
                    </HStack>
                  </Box>
                ))}
              </VStack>
            </Box>

            <Box className="panel-surface" rounded="28px" p={6} shadow="xl">
              <HStack justify="space-between" mb={5}>
                <Box>
                  <Text fontSize="xl" fontWeight="800" color={titleColor}>
                    History snapshot
                  </Text>
                  <Text color={muted}>Recent submitted and missed assignment history across your courses.</Text>
                </Box>
                <Button variant="outline" onClick={() => navigate("/profile")}>
                  Open full history
                </Button>
              </HStack>

              <VStack align="stretch" spacing={3}>
                {[...history.submittedAssignments.slice(0, 2), ...history.missedAssignments.slice(0, 2)].map((item) => (
                  <Box key={item.key} rounded="22px" p={4} bg={elevated} border="1px solid" borderColor={border}>
                    <HStack justify="space-between" align="start">
                      <Box>
                        <Text fontWeight="700" color={titleColor}>
                          {item.title}
                        </Text>
                        <Text color={muted} fontSize="sm">
                          {item.topic} • Week {item.week}
                        </Text>
                      </Box>
                      <Badge colorScheme={item.status === "reviewed" ? "green" : item.status === "submitted" ? "blue" : "red"}>
                        {item.status === "reviewed" ? "Reviewed" : item.status === "submitted" ? "Submitted" : "Missed"}
                      </Badge>
                    </HStack>
                  </Box>
                ))}
              </VStack>
            </Box>
          </VStack>
        </Grid>
      </Stack>
    </MotionBox>
  );
};

const MetricCard = ({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: any;
}) => {
  const surface = useColorModeValue("rgba(255,255,255,0.94)", "rgba(18,24,40,0.88)");
  const titleColor = useColorModeValue("gray.900", "white");
  const muted = useColorModeValue("gray.600", "gray.300");

  return (
    <Box bg={surface} rounded="24px" p={5} shadow="xl" border="1px solid" borderColor="app.border">
      <HStack justify="space-between" mb={4}>
        <Text color={muted} fontWeight="600">
          {label}
        </Text>
        <Icon as={icon} color="accent.500" />
      </HStack>
      <Text fontSize="3xl" fontWeight="800" color={titleColor}>
        {value}
      </Text>
    </Box>
  );
};

export default Home;
