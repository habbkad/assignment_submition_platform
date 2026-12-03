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
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useAppSelector, useStudent } from "../../hooks/hook";
import { normalizeResourcesState } from "../../Redux/ResourcesSlice";
import { deriveStudentHistory } from "../../utils/history";

const Home = () => {
  const reviewSurface = useColorModeValue("accent.100", "accent.900");
  const reviewLabel = useColorModeValue("accent.800", "accent.200");
  const sectionLabel = useColorModeValue("brand.700", "brand.200");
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

  const enrolledCourses = courses.filter((course) => subscriptions.includes(course.slug));
  const pendingAssignments = studentAssignments.filter((assignment) => !assignment.approved);
  const completedAssignments = studentAssignments.filter((assignment) => assignment.approved);
  const history = deriveStudentHistory(courses, subscriptions, studentAssignments);
  const activeCourse = enrolledCourses[0] || courses[0];
  const latestAssignment = pendingAssignments[0];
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
  const historyItems = [
    ...history.submittedAssignments.slice(0, 2),
    ...history.missedAssignments.slice(0, 2),
  ];

  return (
    <Box>
      <Stack spacing={{ base: 4, lg: 5 }}>
        <Box className="panel-surface" rounded="md" p={{ base: 5, md: 7 }}>
          <Grid templateColumns={{ base: "1fr", xl: "1.2fr 0.8fr" }} gap={{ base: 6, xl: 10 }} alignItems="center">
            <Box>
              <Text color={sectionLabel} fontSize="sm" fontWeight="600" mb={3}>
                Your study desk
              </Text>
              <Text as="h1" fontSize={{ base: "3xl", md: "4xl" }} lineHeight="1.08" fontWeight="700" letterSpacing="-0.045em" color="app.text">
                Good to see you, {student.firstName || "student"}.
              </Text>
              <Text mt={3} color="app.muted" maxW="2xl" fontSize={{ base: "md", md: "lg" }}>
                Pick up a course or check on work waiting for tutor feedback.
              </Text>
              <HStack mt={6} spacing={3} flexWrap="wrap">
                <Button onClick={() => navigate("/resources")} rightIcon={<FiArrowRight />}>
                  Browse courses
                </Button>
                <Button variant="outline" onClick={() => navigate("/submit-assignment")}>
                  Submit work
                </Button>
              </HStack>
            </Box>

            <Box
              rounded="md"
              p={{ base: 5, md: 6 }}
              bg="app.elevated"
              borderLeft="3px solid"
              borderColor="accent.500"
            >
              <HStack justify="space-between" mb={3}>
                <Text fontSize="sm" fontWeight="600" color="app.muted">
                  {latestAssignment ? "Awaiting tutor review" : "Your current course"}
                </Text>
                <Icon as={latestAssignment ? FiClock : FiBookOpen} color="brand.600" />
              </HStack>
              <Text fontSize="xl" fontWeight="700" color="app.text">
                {latestAssignment?.title || activeCourse?.name || "Choose a course"}
              </Text>
              <Text mt={2} color="app.muted">
                {latestAssignment
                  ? `${latestAssignment.topic || "Assignment"} · Week ${latestAssignment.week}`
                  : activeCourse?.description || "Browse the catalog to find your next module."}
              </Text>
              <Box mt={5}>
                <HStack justify="space-between" mb={2}>
                  <Text fontSize="sm" color="app.muted">Course completion</Text>
                  <Text fontSize="sm" fontWeight="700" color="app.text">{completion}%</Text>
                </HStack>
                <Progress value={completion} colorScheme="green" bg="app.border" rounded="sm" size="sm" />
              </Box>
            </Box>
          </Grid>
        </Box>

        <SimpleGrid columns={{ base: 2, md: 4 }} spacing={{ base: 2, md: 4 }}>
          <MetricCard label="Enrolled courses" value={enrolledCourses.length} icon={FiBookOpen} />
          <MetricCard
            label="Modules available"
            value={enrolledCourses.reduce((sum, course) => sum + course.moduleCount, 0)}
            icon={FiCompass}
          />
          <MetricCard label="Awaiting review" value={pendingAssignments.length} icon={FiClock} />
          <MetricCard label="Approved work" value={completedAssignments.length} icon={FiCheckCircle} />
        </SimpleGrid>

        <Grid templateColumns={{ base: "1fr", xl: "1.08fr 0.92fr" }} gap={{ base: 4, lg: 5 }} alignItems="start">
          <Box className="panel-surface" rounded="md" p={{ base: 5, md: 6 }}>
            <HStack justify="space-between" mb={4} align="start" flexWrap="wrap" gap={3}>
              <Box>
                <Text as="h2" fontSize="2xl" fontWeight="700" letterSpacing="-0.035em" color="app.text">
                  Your courses
                </Text>
                <Text color="app.muted">Open a course to continue with its modules and assignments.</Text>
              </Box>
              <Button variant="outline" onClick={() => navigate("/resources")}>
                Course catalog
              </Button>
            </HStack>

            <VStack align="stretch" spacing={0}>
              {enrolledCourses.length ? enrolledCourses.map((course) => (
                <Box key={course.slug} py={4} borderTop="1px solid" borderColor="app.border">
                  <HStack justify="space-between" align="start" mb={3} gap={3}>
                    <Box>
                      <Badge bg="brand.100" color="brand.800" mb={2}>
                        {course.level || "Course"}
                      </Badge>
                      <Text fontSize="xl" fontWeight="700" color="app.text">
                        {course.name}
                      </Text>
                    </Box>
                    <Text color="app.muted" fontSize="sm" flexShrink={0}>
                      {course.moduleCount} modules
                    </Text>
                  </HStack>
                  <Text color="app.muted" mb={3}>
                    {course.description}
                  </Text>
                  <HStack justify="space-between" color="app.muted" fontSize="sm" mb={3} flexWrap="wrap" gap={2}>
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
              )) : (
                <Text py={5} color="app.muted">No courses yet. Browse the catalog to find a place to start.</Text>
              )}
            </VStack>
          </Box>

          <VStack align="stretch" spacing={4}>
            <Box
              rounded="md"
              p={{ base: 5, md: 6 }}
              bg={reviewSurface}
              color="app.text"
              borderLeft="3px solid"
              borderColor="accent.500"
            >
              <Text fontSize="sm" fontWeight="600" color={reviewLabel} mb={2}>
                Review queue
              </Text>
              <Text fontSize="xl" fontWeight="700" color="app.text">
                {latestAssignment?.title || "Nothing waiting for review"}
              </Text>
              <Text mt={2} color="app.muted">
                {latestAssignment
                  ? "Your tutor has your latest submission. Check back here for feedback."
                  : "When you submit work, its review status will appear here."}
              </Text>
              <Button mt={4} variant="outline" onClick={() => navigate("/assignments")}>
                View submissions
              </Button>
            </Box>

            <Box className="panel-surface" rounded="md" p={{ base: 5, md: 6 }}>
              <HStack justify="space-between" mb={3}>
                <Box>
                  <Text as="h2" fontSize="xl" fontWeight="700" letterSpacing="-0.025em" color="app.text">
                    Recent submissions
                  </Text>
                  <Text color="app.muted">The latest work and review status across your modules.</Text>
                </Box>
                <Icon as={FiClipboard} color="brand.600" />
              </HStack>

              <VStack align="stretch" spacing={0}>
                {studentAssignments.length ? studentAssignments.slice(0, 4).map((assignment, index) => (
                  <Box
                    key={assignment._id}
                    py={3}
                    borderTop={index === 0 ? "1px solid" : "0"}
                    borderBottom="1px solid"
                    borderColor="app.border"
                  >
                    <HStack justify="space-between" align="start" gap={3}>
                      <Box>
                        <Text fontWeight="600" color="app.text">{assignment.title}</Text>
                        <Text color="app.muted" fontSize="sm">
                          {assignment.topic} · Week {assignment.week}
                        </Text>
                      </Box>
                      <Badge colorScheme={assignment.approved ? "green" : "orange"}>
                        {assignment.approved ? "Reviewed" : "Pending"}
                      </Badge>
                    </HStack>
                  </Box>
                )) : (
                  <Text py={4} color="app.muted">
                    Your submissions will appear here after you send in your first assignment.
                  </Text>
                )}
              </VStack>
            </Box>

            <Box className="panel-surface" rounded="md" p={{ base: 5, md: 6 }}>
              <HStack justify="space-between" mb={3} flexWrap="wrap" gap={3}>
                <Box>
                  <Text as="h2" fontSize="xl" fontWeight="700" letterSpacing="-0.025em" color="app.text">
                    Study history
                  </Text>
                  <Text color="app.muted">Recent submitted and missed work from your courses.</Text>
                </Box>
                <Button variant="outline" onClick={() => navigate("/profile")}>
                  Full history
                </Button>
              </HStack>

              <VStack align="stretch" spacing={0}>
                {historyItems.length ? historyItems.map((item, index) => (
                  <Box
                    key={item.key}
                    py={3}
                    borderTop={index === 0 ? "1px solid" : "0"}
                    borderBottom="1px solid"
                    borderColor="app.border"
                  >
                    <HStack justify="space-between" align="start" gap={3}>
                      <Box>
                        <Text fontWeight="600" color="app.text">{item.title}</Text>
                        <Text color="app.muted" fontSize="sm">
                          {item.topic} · Week {item.week}
                        </Text>
                      </Box>
                      <Badge colorScheme={item.status === "reviewed" ? "green" : item.status === "submitted" ? "blue" : "orange"}>
                        {item.status === "reviewed" ? "Reviewed" : item.status === "submitted" ? "Submitted" : "Missed"}
                      </Badge>
                    </HStack>
                  </Box>
                )) : (
                  <Text py={4} color="app.muted">Course and submission history will build as you work.</Text>
                )}
              </VStack>
            </Box>
          </VStack>
        </Grid>
      </Stack>
    </Box>
  );
};

const MetricCard = ({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: React.ElementType;
}) => (
  <Box bg="app.surface" borderTop="2px solid" borderColor="brand.500" px={{ base: 3, md: 4 }} py={4}>
    <HStack justify="space-between" mb={3} align="start">
      <Text color="app.muted" fontWeight="500" fontSize={{ base: "xs", md: "sm" }}>
        {label}
      </Text>
      <Icon as={icon} color="brand.600" />
    </HStack>
    <Text fontSize={{ base: "2xl", md: "3xl" }} fontWeight="700" color="app.text">
      {value}
    </Text>
  </Box>
);

export default Home;
