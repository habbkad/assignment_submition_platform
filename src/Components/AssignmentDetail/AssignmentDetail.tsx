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

const MotionBox = motion(Box);
const assetBaseUrl = process.env.REACT_APP_API_URL || "http://localhost:5002";

const AssignmentDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { assignmentDetails } = useAppSelector((state) => state.assignments);
  const surface = useColorModeValue("rgba(255,255,255,0.94)", "rgba(18,24,40,0.88)");
  const border = useColorModeValue("rgba(212,220,240,0.9)", "rgba(30,42,62,0.9)");
  const muted = useColorModeValue("gray.600", "gray.300");
  const titleColor = useColorModeValue("gray.900", "white");

  useAssignmentDetails(id);

  if (!assignmentDetails?._id) {
    return <Box p={8}>Loading assignment details...</Box>;
  }

  return (
    <Box minH="100vh">
      <MotionBox initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
        <Button leftIcon={<FiArrowLeft />} variant="ghost" mb={6} onClick={() => navigate(-1)}>
          Back to assignments
        </Button>

        <Grid templateColumns={{ base: "1fr", xl: "0.9fr 1.1fr" }} gap={6}>
          <VStack align="stretch" spacing={6}>
            <Box bg={surface} rounded="3xl" p={6} shadow="xl" border="1px solid" borderColor={border}>
              <Badge colorScheme={assignmentDetails.approved ? "green" : "orange"} mb={3}>
                {assignmentDetails.approved ? "Approved" : "Awaiting review"}
              </Badge>
              <Text fontSize={{ base: "2xl", md: "4xl" }} fontWeight="700" color={titleColor}>
                {assignmentDetails.title}
              </Text>
              <Text mt={2} color={muted}>
                {assignmentDetails.topic} • Week {assignmentDetails.week}
              </Text>

              <Divider my={6} />

              <Flex gap={4} flexWrap="wrap">
                <Link href={toExternalUrl(assignmentDetails.github_link)} isExternal _hover={{ textDecoration: "none" }}>
                  <Button leftIcon={<FiGithub />} variant="outline">
                    Repository
                  </Button>
                </Link>
                {assignmentDetails.demo_link ? (
                  <Link href={toExternalUrl(assignmentDetails.demo_link)} isExternal _hover={{ textDecoration: "none" }}>
                    <Button leftIcon={<FiExternalLink />}>
                      Live demo
                    </Button>
                  </Link>
                ) : null}
              </Flex>
            </Box>

            <SimpleMetrics assignmentDetails={assignmentDetails} />

            {assignmentDetails.finalFeedback ? (
              <Box bg={surface} rounded="3xl" p={6} shadow="xl" border="1px solid" borderColor={border}>
                <Text fontSize="xl" fontWeight="700" mb={3}>
                  Tutor feedback
                </Text>
                <Text color={muted}>{assignmentDetails.finalFeedback}</Text>
              </Box>
            ) : (
              <Alert status="info" rounded="3xl">
                <AlertIcon />
                <AlertDescription>
                  Tutor feedback has not been published yet. You can still improve missing links or evidence before review.
                </AlertDescription>
              </Alert>
            )}

            {assignmentDetails.aiSignals?.riskFlags?.length ? (
            <Box bg="rgba(10,14,26,0.96)" color="white" rounded="3xl" p={6} shadow="xl">
                <HStack mb={4}>
                  <Icon as={FiZap} color="teal.200" />
                  <Text fontWeight="700">AI readiness flags</Text>
                </HStack>
                <UnorderedList spacing={2} ml={4}>
                  {assignmentDetails.aiSignals.riskFlags.map((flag: string) => (
                    <ListItem key={flag}>{flag}</ListItem>
                  ))}
                </UnorderedList>
              </Box>
            ) : null}
          </VStack>

          <Box bg={surface} rounded="3xl" p={4} shadow="xl" border="1px solid" borderColor={border}>
            <Image
              src={`${assetBaseUrl}/assignments/uploads/${assignmentDetails.pdfUrl}`}
              alt="Assignment preview"
              rounded="2xl"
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
  const surface = useColorModeValue("rgba(255,255,255,0.94)", "rgba(18,24,40,0.88)");
  const border = useColorModeValue("rgba(212,220,240,0.9)", "rgba(30,42,62,0.9)");

  return (
  <Grid templateColumns={{ base: "1fr 1fr", md: "1fr 1fr 1fr" }} gap={4}>
    <Stat bg={surface} p={5} rounded="3xl" shadow="xl" border="1px solid" borderColor={border}>
      <StatLabel>Status</StatLabel>
      <StatNumber fontSize="lg">{assignmentDetails.approved ? "Approved" : "Pending"}</StatNumber>
    </Stat>
    <Stat bg={surface} p={5} rounded="3xl" shadow="xl" border="1px solid" borderColor={border}>
      <StatLabel>GitHub</StatLabel>
      <StatNumber fontSize="lg">{assignmentDetails.github_link ? "Linked" : "Missing"}</StatNumber>
    </Stat>
    <Stat bg={surface} p={5} rounded="3xl" shadow="xl" border="1px solid" borderColor={border}>
      <StatLabel>Demo</StatLabel>
      <StatNumber fontSize="lg">{assignmentDetails.demo_link ? "Linked" : "Missing"}</StatNumber>
    </Stat>
  </Grid>
);
};

export default AssignmentDetail;
