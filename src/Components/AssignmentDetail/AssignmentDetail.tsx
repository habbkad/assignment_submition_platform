import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Alert,
  AlertDescription,
  AlertIcon,
  Badge,
  Box,
  Button,
  Divider,
  Flex,
  Grid,
  HStack,
  Icon,
  Image,
  Link,
  ListItem,
  Stat,
  StatLabel,
  StatNumber,
  Text,
  UnorderedList,
  VStack,
  useColorModeValue,
} from "@chakra-ui/react";
import { FiArrowLeft, FiExternalLink, FiGithub, FiZap } from "react-icons/fi";
import { motion } from "framer-motion";
import { useAppSelector, useAssignmentDetails } from "../../hooks/hook";
import { toExternalUrl } from "../../utils/links";
import { UPLOADS_BASE_URL } from "../../services/api";

const MotionBox = motion(Box);

const AssignmentDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { assignmentDetails, studentAssignments } = useAppSelector((state) => state.assignments);
  const surface = useColorModeValue("#fbfcfb", "#1b3036");
  const border = useColorModeValue("#cbd8d6", "#345057");
  const muted = useColorModeValue("gray.600", "gray.300");
  const titleColor = useColorModeValue("gray.900", "white");

  const loadingDetails = useAssignmentDetails(id);

  const detail: any =
    assignmentDetails?._id === id
      ? assignmentDetails
      : studentAssignments.find((assignment) => assignment._id === id);

  if (!detail?._id) {
    return (
      <Box p={8}>
        <Text mb={4}>{loadingDetails ? "Loading assignment details..." : "Assignment not found."}</Text>
        {!loadingDetails && (
          <Button leftIcon={<FiArrowLeft />} variant="outline" onClick={() => navigate("/assignments")}>
            Back to assignments
          </Button>
        )}
      </Box>
    );
  }

  return (
    <Box minH="100vh">
      <MotionBox initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
        <Button leftIcon={<FiArrowLeft />} variant="ghost" mb={6} onClick={() => navigate(-1)}>
          Back to assignments
        </Button>

        <Grid templateColumns={{ base: "1fr", xl: "0.9fr 1.1fr" }} gap={6}>
          <VStack align="stretch" spacing={6}>
            <Box bg={surface} rounded="md" p={6} shadow="sm" border="1px solid" borderColor={border}>
              <Badge colorScheme={detail.approved ? "green" : "orange"} mb={3}>
                {detail.approved ? "Approved" : "Awaiting review"}
              </Badge>
              <Text fontSize={{ base: "2xl", md: "4xl" }} fontWeight="700" color={titleColor}>
                {detail.title}
              </Text>
              <Text mt={2} color={muted}>
                {detail.topic} • Week {detail.week}
              </Text>

              <Divider my={6} />

              <Flex gap={4} flexWrap="wrap">
                <Link href={toExternalUrl(detail.github_link)} isExternal _hover={{ textDecoration: "none" }}>
                  <Button leftIcon={<FiGithub />} variant="outline">
                    Repository
                  </Button>
                </Link>
                {detail.demo_link ? (
                  <Link href={toExternalUrl(detail.demo_link)} isExternal _hover={{ textDecoration: "none" }}>
                    <Button leftIcon={<FiExternalLink />}>
                      Live demo
                    </Button>
                  </Link>
                ) : null}
              </Flex>
            </Box>

            <SimpleMetrics assignmentDetails={detail} />

            {detail.finalFeedback ? (
              <Box bg={surface} rounded="md" p={6} shadow="sm" border="1px solid" borderColor={border}>
                <Text fontSize="xl" fontWeight="700" mb={3}>
                  Tutor feedback
                </Text>
                <Text color={muted}>{detail.finalFeedback}</Text>
              </Box>
            ) : (
              <Alert status="info" rounded="md">
                <AlertIcon />
                <AlertDescription>
                  Tutor feedback has not been published yet. You can still improve missing links or evidence before review.
                </AlertDescription>
              </Alert>
            )}

            {detail.aiSignals?.riskFlags?.length ? (
            <Box bg="app.rail" color="white" rounded="md" p={6} shadow="sm">
                <HStack mb={4}>
                  <Icon as={FiZap} color="teal.200" />
                  <Text fontWeight="700">AI readiness flags</Text>
                </HStack>
                <UnorderedList spacing={2} ml={4}>
                  {detail.aiSignals.riskFlags.map((flag: string) => (
                    <ListItem key={flag}>{flag}</ListItem>
                  ))}
                </UnorderedList>
              </Box>
            ) : null}
          </VStack>

          <Box bg={surface} rounded="md" p={4} shadow="sm" border="1px solid" borderColor={border}>
            <Image
              src={`${UPLOADS_BASE_URL}/assignments/uploads/${detail.pdfUrl}`}
              alt="Assignment preview"
              rounded="sm"
              fallbackSrc="https://via.placeholder.com/720x520?text=No+Preview"
              maxH="640px"
              objectFit="contain"
              w="full"
            />
          </Box>
        </Grid>
      </MotionBox>
    </Box>
  );
};

const SimpleMetrics = ({ assignmentDetails }: { assignmentDetails: any }) => {
  const surface = useColorModeValue("#fbfcfb", "#1b3036");
  const border = useColorModeValue("#cbd8d6", "#345057");

  return (
  <Grid templateColumns={{ base: "1fr 1fr", md: "1fr 1fr 1fr" }} gap={4}>
    <Stat bg={surface} p={5} rounded="md" shadow="sm" border="1px solid" borderColor={border}>
      <StatLabel>Status</StatLabel>
      <StatNumber fontSize="lg">{assignmentDetails.approved ? "Approved" : "Pending"}</StatNumber>
    </Stat>
    <Stat bg={surface} p={5} rounded="md" shadow="sm" border="1px solid" borderColor={border}>
      <StatLabel>GitHub</StatLabel>
      <StatNumber fontSize="lg">{assignmentDetails.github_link ? "Linked" : "Missing"}</StatNumber>
    </Stat>
    <Stat bg={surface} p={5} rounded="md" shadow="sm" border="1px solid" borderColor={border}>
      <StatLabel>Demo</StatLabel>
      <StatNumber fontSize="lg">{assignmentDetails.demo_link ? "Linked" : "Missing"}</StatNumber>
    </Stat>
  </Grid>
);
};

export default AssignmentDetail;
