import React, { useEffect, useMemo, useState } from "react";
import {
  Badge,
  Box,
  Button,
  Flex,
  Grid,
  HStack,
  Icon,
  Input,
  Link,
  Progress,
  Select,
  SimpleGrid,
  Stack,
  Text,
  VStack,
  useColorModeValue,
  useToast,
} from "@chakra-ui/react";
import {
  FiArrowRight,
  FiBook,
  FiCheckCircle,
  FiCompass,
  FiGrid,
  FiMessageSquare,
  FiPlus,
  FiTrendingUp,
  FiZap,
} from "react-icons/fi";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Card from "./Card";
import { getModuleAssignment } from "../../utils/moduleAssignments";
import {
  askResourcesQuestion,
  subscribeToTopic,
  unsubscribeFromTopic,
  useAppDispatch,
  useAppSelector,
} from "../../hooks/hook";
import { normalizeResourcesState, setSubscriptions } from "../../Redux/ResourcesSlice";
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
  const resourceAnswer = useAppSelector((state) => state.ai.resourceAnswer);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [subscriptionLoading, setSubscriptionLoading] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");

  const shellBg = useColorModeValue("rgba(255,255,255,0.94)", "rgba(2,6,23,0.92)");
  const elevatedBg = useColorModeValue("rgba(248,250,252,0.95)", "rgba(15,23,42,0.86)");
  const border = useColorModeValue("rgba(148,163,184,0.18)", "rgba(255,255,255,0.12)");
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

  const handleAsk = async () => {
    if (!question.trim()) return;

    if (!token) {
      toast({
        title: "Demo AI mode",
        description: "Sign in to query the backend AI assistant with live course data.",
        status: "info",
      });
      return;
    }

    setLoading(true);
    try {
      await askResourcesQuestion(question, token, dispatch);
    } catch (error) {
      toast({ title: "AI resource search failed", status: "error" });
    } finally {
      setLoading(false);
    }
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
              Select a course, then work through its modules in sequence
            </Text>
            <Text mt={3} color={muted} maxW="2xl" fontSize={{ base: "md", md: "lg" }}>
              Courses now sit above modules. Students subscribe to whole courses, then open the module list, notes, assignments, and AI support inside each one.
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

        <Grid templateColumns={{ base: "1fr", xl: "1.2fr 0.8fr" }} gap={6}>
          <VStack align="stretch" spacing={6}>
            <Box bg={shellBg} rounded="3xl" p={{ base: 5, md: 6 }} shadow="2xl" border="1px solid" borderColor={border}>
              <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
                <MetricCard icon={FiBook} label="Courses available" value={courses.length} text="Published backend courses" />
                <MetricCard icon={FiGrid} label="Modules loaded" value={totalModules} text="Lessons grouped under courses" />
                <Box bg={elevatedBg} rounded="2xl" p={4} border="1px solid" borderColor={border}>
                  <HStack color="green.400" mb={3}>
                    <Icon as={FiTrendingUp} />
                    <Text fontWeight="700" color={secondaryTitle}>
                      Subscription progress
                    </Text>
                  </HStack>
                  <Text fontSize="3xl" fontWeight="800" color={titleColor}>
                    {subscriptionCoverage}%
                  </Text>
                  <Progress value={subscriptionCoverage} colorScheme="cyan" rounded="full" mt={3} />
                </Box>
              </SimpleGrid>
            </Box>

            <Box bg={shellBg} rounded="3xl" p={{ base: 5, md: 6 }} shadow="2xl" border="1px solid" borderColor={border}>
              <Flex justify="space-between" align={{ base: "start", md: "center" }} direction={{ base: "column", md: "row" }} gap={4} mb={5}>
                <Box>
                  <Text fontSize="xl" fontWeight="800" color={titleColor}>
                    Available courses
                  </Text>
                  <Text color={muted}>
                    Choose a course to inspect its modules. Students can subscribe to courses they want on their dashboard.
                  </Text>
                </Box>
                <Badge colorScheme="cyan" px={3} py={1} rounded="full">
                  {subscriptions.length} subscribed
                </Badge>
              </Flex>

              <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={4}>
                {sortedCourses.map((course) => {
                  const subscribed = subscriptions.includes(course.slug);
                  const active = activeCourse?.slug === course.slug;

                  return (
                    <Box
                      key={course.slug}
                      rounded="3xl"
                      border="1px solid"
                      borderColor={active ? course.accentColor : border}
                      bg={active ? elevatedBg : "transparent"}
                      p={5}
                    >
                      <HStack justify="space-between" mb={3} align="start">
                        <Box>
                          <Badge bg={course.accentColor} color="white" px={3} py={1} rounded="full" mb={2}>
                            {course.name}
                          </Badge>
                          <Text fontWeight="700" color={titleColor}>
                            {course.moduleCount} modules
                          </Text>
                        </Box>
                        {subscribed ? <Icon as={FiCheckCircle} color="green.400" boxSize={5} /> : null}
                      </HStack>
                      <Text color={muted} minH="72px">
                        {course.description}
                      </Text>
                      <HStack spacing={3} mt={4} color={muted} fontSize="sm" flexWrap="wrap">
                        <HStack spacing={1}>
                          <Icon as={FiCompass} />
                          <Text>{course.level || "Structured course"}</Text>
                        </HStack>
                        <HStack spacing={1}>
                          <Icon as={FiGrid} />
                          <Text>Weeks {course.weeks.join(", ")}</Text>
                        </HStack>
                      </HStack>

                      <HStack mt={5} spacing={3}>
                        <Button size="sm" variant="outline" onClick={() => setSelectedCourse(course.slug)} flex={1}>
                          Select course
                        </Button>
                        {user.role === "student" || !user.role ? (
                          <Button
                            size="sm"
                            bg={subscribed ? "whiteAlpha.200" : course.accentColor}
                            color="white"
                            _hover={{ opacity: 0.9 }}
                            onClick={() => handleSubscription(course.slug, subscribed)}
                            isLoading={subscriptionLoading === course.slug}
                            flex={1}
                          >
                            {subscribed ? "Subscribed" : "Subscribe"}
                          </Button>
                        ) : null}
                      </HStack>
                    </Box>
                  );
                })}
              </SimpleGrid>
            </Box>

            {activeCourse ? (
              <Box bg={shellBg} rounded="3xl" p={{ base: 5, md: 6 }} shadow="2xl" border="1px solid" borderColor={border}>
                <Flex justify="space-between" align={{ base: "start", md: "center" }} direction={{ base: "column", md: "row" }} gap={4} mb={5}>
                  <Box maxW="2xl">
                    <Badge bg={activeCourse.accentColor} color="white" px={3} py={1} rounded="full" mb={3}>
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
                        navigate("/weeekly-content", {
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

          <VStack align="stretch" spacing={6}>
            <Box
              bg="rgba(2,6,23,0.96)"
              color="white"
              rounded="3xl"
              p={{ base: 5, md: 6 }}
              shadow="2xl"
              position={{ xl: "sticky" }}
              top={{ xl: 24 }}
              border="1px solid"
              borderColor="whiteAlpha.200"
            >
              <HStack justify="space-between" mb={4}>
                <Box>
                  <Badge bg="whiteAlpha.200" color="white" mb={2}>
                    Course AI
                  </Badge>
                  <Text fontSize="2xl" fontWeight="800">
                    Ask the course copilot
                  </Text>
                </Box>
                <Icon as={FiZap} color="accent.500" />
              </HStack>

              <Text color="gray.300" mb={4}>
                Ask about a course, a module, or an implementation challenge. Answers stay grounded in the loaded course modules.
              </Text>

              <Input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={`How do I approach ${activeCourse?.name || "this course"}?`}
                bg="white"
                color="gray.800"
                mb={3}
              />
              <Button
                leftIcon={<FiMessageSquare />}
                bg="accent.500"
                color="white"
                _hover={{ bg: "accent.600" }}
                w="full"
                onClick={handleAsk}
                isLoading={loading}
              >
                Ask AI
              </Button>

              {subscribedCourses.length ? (
                <Box mt={6}>
                  <Text fontWeight="700" mb={3}>
                    Active course subscriptions
                  </Text>
                  <VStack align="stretch" spacing={3}>
                    {subscribedCourses.map((course) => (
                      <Box key={course.slug} bg="whiteAlpha.100" rounded="2xl" p={4}>
                        <HStack justify="space-between" mb={1}>
                          <Text fontWeight="600">{course.name}</Text>
                          <Badge bg={course.accentColor} color="white">
                            {course.moduleCount} modules
                          </Badge>
                        </HStack>
                        <Text fontSize="sm" color="gray.300">
                          {course.description}
                        </Text>
                      </Box>
                    ))}
                  </VStack>
                </Box>
              ) : null}

              {resourceAnswer ? (
                <Box mt={6}>
                  <Text fontWeight="700" mb={2}>
                    Answer
                  </Text>
                  <Text color="gray.200">{resourceAnswer.answer}</Text>

                  <Text fontWeight="700" mt={5} mb={2}>
                    Suggested modules
                  </Text>
                  <VStack align="stretch" spacing={3}>
                    {resourceAnswer.citations?.length ? (
                      resourceAnswer.citations.map((citation) => (
                        <Link key={citation.id} href={citation.resourceLink} isExternal _hover={{ textDecoration: "none" }}>
                          <Flex justify="space-between" align="center" p={4} rounded="2xl" bg="whiteAlpha.100">
                            <Box>
                              <Text fontWeight="600">{citation.title}</Text>
                              <Text fontSize="sm" color="gray.300">
                                {citation.module} • Week {citation.week}
                              </Text>
                            </Box>
                            <Icon as={FiArrowRight} />
                          </Flex>
                        </Link>
                      ))
                    ) : (
                      <Text color="gray.300">No matching modules found for that question.</Text>
                    )}
                  </VStack>
                </Box>
              ) : null}
            </Box>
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
  const elevatedBg = useColorModeValue("rgba(248,250,252,0.95)", "rgba(15,23,42,0.86)");
  const border = useColorModeValue("rgba(148,163,184,0.18)", "rgba(255,255,255,0.12)");
  const titleColor = useColorModeValue("gray.900", "white");
  const secondaryTitle = useColorModeValue("gray.700", "gray.100");
  const muted = useColorModeValue("gray.500", "gray.300");

  return (
    <Box bg={elevatedBg} rounded="2xl" p={4} border="1px solid" borderColor={border}>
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

export default VideoResources;
