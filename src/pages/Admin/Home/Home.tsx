import React, { useMemo } from "react";
import {
  Badge,
  Box,
  Button,
  Grid,
  HStack,
  Icon,
  SimpleGrid,
  Text,
  VStack,
  useColorModeValue,
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import {
  FiArrowRight,
  FiBookOpen,
  FiClipboard,
  FiLayers,
  FiUploadCloud,
  FiUsers,
  FiZap,
} from "react-icons/fi";
import { useAppSelector, useTutor, useUnapprovedAssignments } from "../../../hooks/hook";
import { normalizeResourcesState } from "../../../Redux/ResourcesSlice";

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.user);
  const { tutor } = useAppSelector((state) => state.student);
  const { unapprovedAssignments } = useAppSelector((state) => state.assignments);
  const rawResources = useAppSelector((state) => state.resources);
  const { courses } = useMemo(() => normalizeResourcesState(rawResources), [rawResources]);

  useTutor(user.id);
  useUnapprovedAssignments();

  const elevated = useColorModeValue("rgba(240,244,255,0.9)", "rgba(26,34,53,0.88)");
  const border = useColorModeValue("rgba(212,220,240,0.9)", "rgba(30,42,62,0.9)");
  const titleColor = useColorModeValue("gray.900", "white");
  const muted = useColorModeValue("gray.600", "gray.300");

  const reviewReady = unapprovedAssignments.filter((item: any) => item.github_link && item.pdfUrl).length;
  const missingAssets = unapprovedAssignments.filter((item: any) => !item.demo_link || !item.github_link).length;
  const totalModules = courses.reduce((sum, course) => sum + course.moduleCount, 0);

  return (
    <VStack align="stretch" spacing={6}>
      <Box className="panel-surface" rounded="32px" p={{ base: 6, md: 8 }} shadow="2xl">
        <Grid templateColumns={{ base: "1fr", xl: "1.15fr 0.85fr" }} gap={6}>
          <Box>
            <Badge bg="accent.500" color="surface.900" mb={4} px={3} py={1}>
              Tutor Dashboard
            </Badge>
            <Text fontSize={{ base: "3xl", md: "5xl" }} lineHeight="1" fontWeight="800" color={titleColor}>
              Review operations for {tutor.firstName || "today"}.
            </Text>
            <Text mt={4} color={muted} maxW="2xl" fontSize={{ base: "md", md: "lg" }}>
              Manage courses, publish modules, and keep the review queue moving with AI-assisted feedback drafts and clearer submission signals.
            </Text>
            <HStack mt={6} spacing={3} flexWrap="wrap">
              <Button onClick={() => navigate("/new-assignments")} rightIcon={<FiArrowRight />}>
                Open review queue
              </Button>
              <Button variant="outline" onClick={() => navigate("/upload-resources")}>
                Create course content
              </Button>
            </HStack>
          </Box>

          <Box
            rounded="28px"
            p={6}
            bgGradient="linear(to-br, rgba(0,201,177,0.92), rgba(17,24,39,0.98))"
            color="white"
            border="1px solid"
            borderColor="whiteAlpha.200"
          >
            <HStack justify="space-between" mb={4}>
              <Badge bg="whiteAlpha.200" color="white">
                Priority lane
              </Badge>
              <Icon as={FiZap} />
            </HStack>
            <Text fontSize="2xl" fontWeight="800">
              {reviewReady} submissions are ready for a full review pass
            </Text>
            <Text mt={3} color="whiteAlpha.800">
              Use the AI draft only after checking evidence quality, missing links, and assignment completeness.
            </Text>
          </Box>
        </Grid>
      </Box>

      <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} spacing={4}>
        <MetricCard label="Courses live" value={courses.length} icon={FiBookOpen} />
        <MetricCard label="Modules published" value={totalModules} icon={FiLayers} />
        <MetricCard label="Pending reviews" value={unapprovedAssignments.length} icon={FiClipboard} />
        <MetricCard label="Missing evidence" value={missingAssets} icon={FiUsers} />
      </SimpleGrid>

      <Grid templateColumns={{ base: "1fr", xl: "1.05fr 0.95fr" }} gap={6}>
        <Box className="panel-surface" rounded="28px" p={6} shadow="xl">
          <HStack justify="space-between" mb={5}>
            <Box>
              <Text fontSize="2xl" fontWeight="800" color={titleColor}>
                Review queue
              </Text>
              <Text color={muted}>Open the most actionable submissions first.</Text>
            </Box>
            <Button variant="outline" onClick={() => navigate("/new-assignments")}>
              Full queue
            </Button>
          </HStack>

          <VStack spacing={4} align="stretch">
            {unapprovedAssignments.slice(0, 5).map((assignment: any) => (
              <Box key={assignment._id} rounded="24px" p={5} bg={elevated} border="1px solid" borderColor={border}>
                <HStack justify="space-between" align="start" mb={3}>
                  <Box>
                    <Text fontWeight="700" color={titleColor}>
                      {assignment.title || assignment.topic || "Untitled submission"}
                    </Text>
                    <Text color={muted} fontSize="sm">
                      Week {assignment.week} • Index {assignment.indexNumber}
                    </Text>
                  </Box>
                  <Badge colorScheme={assignment.github_link && assignment.demo_link ? "green" : "orange"}>
                    {assignment.github_link && assignment.demo_link ? "Review ready" : "Needs assets"}
                  </Badge>
                </HStack>
                <Text color={muted} fontSize="sm" mb={4}>
                  {assignment.github_link ? "Repository linked" : "Repository missing"} •{" "}
                  {assignment.demo_link ? "Demo linked" : "Demo missing"}
                </Text>
                <Button size="sm" rightIcon={<FiArrowRight />} onClick={() => navigate(`/assignment/${assignment._id}`)}>
                  Review submission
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
              AI workflow
            </Badge>
            <Text fontSize="2xl" fontWeight="800">
              Draft feedback, then tighten it with tutor judgment
            </Text>
            <Text mt={3} color="whiteAlpha.800">
              AI should reduce repetitive writing, not replace academic review. Keep the final voice yours.
            </Text>
            <Button mt={5} onClick={() => navigate("/new-assignments")}>
              Start reviewing
            </Button>
          </Box>

          <Box className="panel-surface" rounded="28px" p={6} shadow="xl">
            <HStack justify="space-between" mb={5}>
              <Box>
                <Text fontSize="xl" fontWeight="800" color={titleColor}>
                  Course publishing
                </Text>
                <Text color={muted}>Add new courses and keep module coverage balanced.</Text>
              </Box>
              <Icon as={FiUploadCloud} color="accent.500" />
            </HStack>

            <VStack align="stretch" spacing={3}>
              {courses.slice(0, 3).map((course) => (
                <Box key={course.slug} rounded="22px" p={4} bg={elevated} border="1px solid" borderColor={border}>
                  <Text fontWeight="700" color={titleColor}>
                    {course.name}
                  </Text>
                  <Text color={muted} fontSize="sm">
                    {course.moduleCount} modules • {course.level || "Structured track"}
                  </Text>
                </Box>
              ))}
            </VStack>

            <Button mt={5} variant="outline" onClick={() => navigate("/upload-resources")}>
              Add course or module
            </Button>
          </Box>
        </VStack>
      </Grid>
    </VStack>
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
