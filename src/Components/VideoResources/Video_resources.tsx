import React, { useEffect, useMemo, useState } from "react";
import {
  Badge,
  Box,
  Button,
  Flex,
  Grid,
  HStack,
  Icon,
  Progress,
  Select,
  SimpleGrid,
  Stack,
  Text,
  VStack,
  useColorModeValue,
  useToast,
} from "@chakra-ui/react";
import { FiBook, FiGrid, FiPlus, FiTrendingUp } from "react-icons/fi";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Card from "./Card";
import { getModuleAssignment } from "../../utils/moduleAssignments";
import {
  subscribeToTopic,
  unsubscribeFromTopic,
  useAppDispatch,
  useAppSelector,
} from "../../hooks/hook";
import { normalizeResourcesState, setSubscriptions } from "../../Redux/ResourcesSlice";
import type { Course } from "../../Redux/ResourcesSlice";
import { setStudentCourses } from "../../Redux/StudentSlice";

const MotionBox = motion(Box);

const VideoResources = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.user);
  const rawResources = useAppSelector((state) => state.resources);
  const { courses, subscriptions } = useMemo(
    () => normalizeResourcesState(rawResources),
    [rawResources]
  );
  const { token } = useAppSelector((state) => state.user.user);
  const [subscriptionLoading, setSubscriptionLoading] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");

  const shellBg = useColorModeValue("#fbfcfb", "#1b3036");
  const elevatedBg = useColorModeValue("#f1f5f4", "#244047");
  const border = useColorModeValue("#cbd8d6", "rgba(255,255,255,0.12)");
  const muted = useColorModeValue("gray.500", "gray.300");
  const titleColor = useColorModeValue("gray.900", "white");
  const secondaryTitle = useColorModeValue("gray.700", "gray.100");

  useEffect(() => {
    if (!selectedCourse && courses.length) {
      setSelectedCourse(subscriptions[0] || courses[0].slug);
    }
  }, [selectedCourse, subscriptions, courses]);

  const sortedCourses = useMemo(
    () =>
      [...courses].sort((left, right) => {
        const leftSubscribed = subscriptions.includes(left.slug) ? 0 : 1;
        const rightSubscribed = subscriptions.includes(right.slug) ? 0 : 1;
        return leftSubscribed - rightSubscribed || left.name.localeCompare(right.name);
      }),
    [courses, subscriptions]
  );

  const activeCourse =
    courses.find((course) => course.slug === selectedCourse) || sortedCourses[0];
  const subscribedCourses = useMemo(
    () => courses.filter((course) => subscriptions.includes(course.slug)),
    [courses, subscriptions]
  );
  const availableCourses = useMemo(
    () => sortedCourses.filter((course) => !subscriptions.includes(course.slug)),
    [sortedCourses, subscriptions]
  );
  const totalModules = useMemo(
    () => courses.reduce((sum, course) => sum + course.moduleCount, 0),
    [courses]
  );
  const subscriptionCoverage = courses.length
    ? Math.round((subscriptions.length / courses.length) * 100)
    : 0;

  const setLocalSubscriptions = (nextSubscriptions: string[]) => {
    dispatch(setSubscriptions(nextSubscriptions));
    dispatch(setStudentCourses(nextSubscriptions));
  };

  const handleSubscription = async (courseSlug: string, subscribed: boolean) => {
    setSubscriptionLoading(courseSlug);

    try {
      if (!token) {
        const nextSubscriptions = subscribed
          ? subscriptions.filter((item) => item !== courseSlug)
          : Array.from(new Set([...subscriptions, courseSlug]));
        setLocalSubscriptions(nextSubscriptions);
      } else if (subscribed) {
        const nextSubscriptions = await unsubscribeFromTopic(courseSlug, token, dispatch);
        dispatch(setStudentCourses(nextSubscriptions));
      } else {
        const nextSubscriptions = await subscribeToTopic(courseSlug, token, dispatch);
        dispatch(setStudentCourses(nextSubscriptions));
      }

      if (selectedCourse === courseSlug && subscribed && subscriptions.length === 1) {
        setSelectedCourse(courses.find((course) => course.slug !== courseSlug)?.slug || courseSlug);
      } else if (!selectedCourse) {
        setSelectedCourse(courseSlug);
      }
    } catch (error) {
      toast({ title: "Could not update course subscription", status: "error" });
    } finally {
      setSubscriptionLoading("");
    }
  };

  return (
    <Box minH="100vh">
      <MotionBox initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
        <Flex
          justify="space-between"
          align={{ base: "start", lg: "center" }}
          direction={{ base: "column", lg: "row" }}
          gap={5}
          mb={8}
        >
          <Box maxW="3xl">
            <Badge bg="accent.500" color="white" mb={3} px={3} py={1} rounded="full">
              Course Catalog
            </Badge>
            <Text fontSize={{ base: "2xl", md: "4xl" }} fontWeight="800" color={titleColor} lineHeight="1.05">
              Your courses and learning resources
            </Text>
            <Text mt={3} color={muted} maxW="2xl" fontSize={{ base: "md", md: "lg" }}>
              Keep track of your subscribed courses, discover new subjects, and open lessons and assignments from one place.
            </Text>
          </Box>
          {user.role === "tutor" ? (
            <Button
              leftIcon={<FiPlus />}
              bg="brand.600"
              color="white"
              _hover={{ bg: "brand.700" }}
              onClick={() => navigate("/upload-resources")}
            >
              Add course or module
            </Button>
          ) : null}
        </Flex>

        <Grid templateColumns="1fr" gap={6}>
          <VStack align="stretch" spacing={6}>
            <Box bg={shellBg} rounded="md" p={{ base: 5, md: 6 }} shadow="sm" border="1px solid" borderColor={border}>
              <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
                <MetricCard icon={FiBook} label="Courses available" value={courses.length} text="Published backend courses" />
                <MetricCard icon={FiGrid} label="Modules loaded" value={totalModules} text="Lessons grouped under courses" />
                <Box bg={elevatedBg} rounded="sm" p={4} border="1px solid" borderColor={border}>
                  <HStack color="green.400" mb={3}>
                    <Icon as={FiTrendingUp} />
                    <Text fontWeight="700" color={secondaryTitle}>
                      Subscription progress
                    </Text>
                  </HStack>
                  <Text fontSize="3xl" fontWeight="800" color={titleColor}>
                    {subscriptionCoverage}%
                  </Text>
                  <Progress value={subscriptionCoverage} colorScheme="brand" rounded="full" mt={3} />
                </Box>
              </SimpleGrid>
            </Box>

            {user.role === "student" || !user.role ? (
              <Box bg={shellBg} rounded="md" p={{ base: 5, md: 6 }} shadow="sm" border="1px solid" borderColor={border}>
                <Flex justify="space-between" align="center" gap={3} mb={5}>
                  <Box>
                    <Text fontSize="xl" fontWeight="800" color={titleColor}>Your subscribed courses</Text>
                    <Text color={muted}>Courses you have added to your learning plan.</Text>
                  </Box>
                  <Badge colorScheme="green" px={3} py={1} rounded="full">{subscribedCourses.length} active</Badge>
                </Flex>
                {subscribedCourses.length ? (
                  <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={4}>
                    {subscribedCourses.map((course) => (
                      <CourseSubscriptionCard
                        key={course.slug}
                        course={course}
                        border={border}
                        muted={muted}
                        onOpen={() => setSelectedCourse(course.slug)}
                        onUnsubscribe={() => handleSubscription(course.slug, true)}
                        isLoading={subscriptionLoading === course.slug}
                      />
                    ))}
                  </SimpleGrid>
                ) : (
                  <EmptyState text="You have not subscribed to a course yet. Choose a subject below to get started." muted={muted} />
                )}
              </Box>
            ) : null}

            <Box bg={shellBg} rounded="md" p={{ base: 5, md: 6 }} shadow="sm" border="1px solid" borderColor={border}>
              <Flex justify="space-between" align="center" gap={3} mb={5}>
                <Box>
                  <Text fontSize="xl" fontWeight="800" color={titleColor}>
                    {user.role === "tutor" ? "Course library" : "Subjects to subscribe to"}
                  </Text>
                  <Text color={muted}>
                    {user.role === "tutor" ? "Browse published courses and their learning modules." : "Explore available subjects and add a course to your learning plan."}
                  </Text>
                </Box>
                <Badge colorScheme="brand" px={3} py={1} rounded="full">
                  {user.role === "tutor" ? courses.length : availableCourses.length} available
                </Badge>
              </Flex>

              {availableCourses.length || user.role === "tutor" ? (
                <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={4}>
                  {(user.role === "tutor" ? sortedCourses : availableCourses).map((course) => (
                    <Box key={course.slug} rounded="md" border="1px solid" borderColor={border} p={5}>
                      <HStack justify="space-between" align="start" mb={3}>
                        <Box>
                          <Text fontWeight="750" color={titleColor}>{course.name}</Text>
                          <Text fontSize="sm" color={muted} mt={1}>{course.moduleCount} modules · {course.level || "Structured course"}</Text>
                        </Box>
                        <Icon as={FiBook} color="brand.500" boxSize={5} />
                      </HStack>
                      <Text color={muted}>{course.description}</Text>
                      <HStack mt={4} spacing={3}>
                        <Button size="sm" variant="outline" onClick={() => setSelectedCourse(course.slug)} flex={1}>
                          View modules
                        </Button>
                        {user.role === "student" || !user.role ? (
                          <Button
                            size="sm"
                            bg="brand.600"
                            color="white"
                            _hover={{ bg: "brand.700" }}
                            onClick={() => handleSubscription(course.slug, false)}
                            isLoading={subscriptionLoading === course.slug}
                            flex={1}
                          >
                            Subscribe
                          </Button>
                        ) : null}
                      </HStack>
                    </Box>
                  ))}
                </SimpleGrid>
              ) : (
                <EmptyState text="You are subscribed to every available course." muted={muted} />
              )}
            </Box>

            {activeCourse ? (
              <Box bg={shellBg} rounded="md" p={{ base: 5, md: 6 }} shadow="sm" border="1px solid" borderColor={border}>
                <Flex justify="space-between" align={{ base: "start", md: "center" }} direction={{ base: "column", md: "row" }} gap={4} mb={5}>
                  <Box maxW="2xl">
                    <Badge bg="brand.100" color="brand.800" px={3} py={1} rounded="full" mb={3}>
                      Selected course
                    </Badge>
                    <Text fontSize={{ base: "2xl", md: "3xl" }} fontWeight="800" color={titleColor}>
                      {activeCourse.name}
                    </Text>
                    <Text color={muted} mt={2}>
                      {activeCourse.description}
                    </Text>
                  </Box>
                  <Stack spacing={2} w={{ base: "full", md: "260px" }}>
                    <Text color={secondaryTitle} fontWeight="700">
                      Jump to another course
                    </Text>
                    <Select value={selectedCourse} onChange={(e) => setSelectedCourse(e.target.value)} bg={elevatedBg}>
                      {courses.map((course) => (
                        <option key={course.slug} value={course.slug}>
                          {course.name}
                        </option>
                      ))}
                    </Select>
                  </Stack>
                </Flex>

                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={5}>
                  {activeCourse.modules.map((item) => (
                    <Card
                      key={item._id}
                      name={item.title || item.module || "Learning module"}
                      submitted={Boolean(item.resourceLink)}
                      courseName={activeCourse.name}
                      week={item.week}
                      moduleName={item.module}
                      accentColor={activeCourse.accentColor}
                      assignment={getModuleAssignment(item.module, item.title, item.week)}
                      onOpenModule={() =>
                        navigate("/weekly-content", {
                          state: {
                            lessons: activeCourse.modules,
                            assignment: getModuleAssignment(item.module, item.title, item.week),
                            course: activeCourse,
                            selectedLessonId: item._id,
                          },
                        })
                      }
                      onSubmitAssignment={() =>
                        navigate("/submit-assignment", {
                          state: {
                            assignmentPrefill: {
                              ...getModuleAssignment(item.module, item.title, item.week),
                              courseSlug: activeCourse.slug,
                              courseName: activeCourse.name,
                              moduleName: item.module,
                            },
                          },
                        })
                      }
                    />
                  ))}
                </SimpleGrid>
              </Box>
            ) : null}
          </VStack>

        </Grid>
      </MotionBox>
    </Box>
  );
};

const MetricCard = ({
  icon,
  label,
  value,
  text,
}: {
  icon: any;
  label: string;
  value: number;
  text: string;
}) => {
  const elevatedBg = useColorModeValue("#f1f5f4", "#244047");
  const border = useColorModeValue("#cbd8d6", "rgba(255,255,255,0.12)");
  const titleColor = useColorModeValue("gray.900", "white");
  const secondaryTitle = useColorModeValue("gray.700", "gray.100");
  const muted = useColorModeValue("gray.500", "gray.300");

  return (
    <Box bg={elevatedBg} rounded="sm" p={4} border="1px solid" borderColor={border}>
      <HStack color="accent.500" mb={3}>
        <Icon as={icon} />
        <Text fontWeight="700" color={secondaryTitle}>
          {label}
        </Text>
      </HStack>
      <Text fontSize="3xl" fontWeight="800" color={titleColor}>
        {value}
      </Text>
      <Text color={muted}>{text}</Text>
    </Box>
  );
};

const CourseSubscriptionCard = ({
  course,
  border,
  muted,
  onOpen,
  onUnsubscribe,
  isLoading,
}: {
  course: Course;
  border: string;
  muted: string;
  onOpen: () => void;
  onUnsubscribe: () => void;
  isLoading: boolean;
}) => {
  const titleColor = useColorModeValue("gray.900", "white");

  return (
    <Box rounded="md" border="1px solid" borderColor={border} p={5}>
      <HStack justify="space-between" align="start" mb={3}>
        <Box>
          <Text fontWeight="750" color={titleColor}>{course.name}</Text>
          <Text fontSize="sm" color={muted} mt={1}>
            {course.moduleCount} modules · Weeks {course.weeks.join(", ") || "to be added"}
          </Text>
        </Box>
        <Badge colorScheme="green" rounded="full" px={2}>Subscribed</Badge>
      </HStack>
      <Text color={muted}>{course.description}</Text>
      <HStack mt={4} spacing={3}>
        <Button size="sm" bg="brand.600" color="white" _hover={{ bg: "brand.700" }} onClick={onOpen} flex={1}>
          Open course
        </Button>
        <Button size="sm" variant="outline" onClick={onUnsubscribe} isLoading={isLoading} flex={1}>
          Unsubscribe
        </Button>
      </HStack>
    </Box>
  );
};

const EmptyState = ({ text, muted }: { text: string; muted: string }) => (
  <Box border="1px dashed" borderColor="app.border" rounded="md" px={5} py={8} textAlign="center">
    <Text color={muted}>{text}</Text>
  </Box>
);

export default VideoResources;
