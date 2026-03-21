import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Alert,
  AlertDescription,
  AlertIcon,
  Badge,
  Box,
  Button,
  Divider,
  Grid,
  HStack,
  Icon,
  Image,
  Link,
  ListItem,
  OrderedList,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  Text,
  Textarea,
  useToast,
  VStack,
  useColorModeValue,
} from "@chakra-ui/react";
import {
  FiArrowLeft,
  FiCheck,
  FiExternalLink,
  FiGithub,
  FiMessageSquare,
  FiZap,
  FiX,
} from "react-icons/fi";
import { motion } from "framer-motion";
import {
  approveAssignment,
  requestAssignmentFeedbackDraft,
  useAppDispatch,
  useAppSelector,
  useAssignmentDetails,
} from "../../../hooks/hook";
import { toExternalUrl } from "../../../utils/links";

const MotionBox = motion(Box);
const assetBaseUrl = process.env.REACT_APP_API_URL || "http://localhost:5002";

const AssignmentDetail = () => {
  const { id } = useParams();
  const toast = useToast();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { token } = useAppSelector((state) => state.user.user);
  const { assignmentDetails } = useAppSelector((state) => state.assignments);
  const feedbackDraft = useAppSelector((state) => state.ai.feedbackDraft);
  const [comment, setComment] = useState("");
  const [saving, setSaving] = useState(false);
  const [draftLoading, setDraftLoading] = useState(false);
  const surface = useColorModeValue("rgba(255,255,255,0.94)", "rgba(18,24,40,0.88)");
  const elevated = useColorModeValue("rgba(240,244,255,0.9)", "rgba(26,34,53,0.88)");
  const border = useColorModeValue("rgba(212,220,240,0.9)", "rgba(30,42,62,0.9)");
  const muted = useColorModeValue("gray.600", "gray.300");
  const titleColor = useColorModeValue("gray.900", "white");

  useAssignmentDetails(id);

  const handleGenerateDraft = async () => {
    if (!id || !token) return;

    setDraftLoading(true);
    try {
      const draft = await requestAssignmentFeedbackDraft(id, token, dispatch);
      setComment((current) => current || draft.summary);
      toast({
        title: "AI draft ready",
        description: "Review and edit before saving the final tutor response.",
        status: "success",
      });
    } catch (error) {
      toast({ title: "Could not generate draft", status: "error" });
    } finally {
      setDraftLoading(false);
    }
  };

  const handleAction = async (approved: boolean) => {
    if (!token || !assignmentDetails?._id) return;

    setSaving(true);
    try {
      await approveAssignment(
        {
          ...assignmentDetails,
          approved,
          feedback: comment,
        },
        token
      );
      toast({
        title: approved ? "Assignment approved" : "Feedback saved as rejected",
        status: approved ? "success" : "info",
      });
      navigate("/new-assignments");
    } catch (error) {
      toast({ title: "Review action failed", status: "error" });
    } finally {
      setSaving(false);
    }
  };

  if (!assignmentDetails?._id) {
    return <Box p={8}>Loading assignment details...</Box>;
  }

  const aiSignals = feedbackDraft?.signals || assignmentDetails.aiSignals;
  const rubric = feedbackDraft?.rubric || assignmentDetails.rubricScores || [];

  return (
    <Box minH="100vh">
      <MotionBox initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
        <Button
          leftIcon={<FiArrowLeft />}
          variant="ghost"
          mb={6}
          onClick={() => navigate(-1)}
        >
          Back to review queue
        </Button>

        <Grid templateColumns={{ base: "1fr", xl: "0.95fr 1.05fr" }} gap={6}>
          <VStack align="stretch" spacing={6}>
            <Box bg={surface} rounded="3xl" p={6} shadow="xl" border="1px solid" borderColor={border}>
              <HStack justify="space-between" mb={5}>
                <Box>
                  <Badge colorScheme={assignmentDetails.approved ? "green" : "orange"} mb={3}>
                    {assignmentDetails.approved ? "Approved" : "Pending review"}
                  </Badge>
                  <Text fontSize="3xl" fontWeight="700" color={titleColor}>
                    {assignmentDetails.title}
                  </Text>
                  <Text mt={2} color={muted}>
                    {assignmentDetails.topic} • Week {assignmentDetails.week}
                  </Text>
                </Box>
                <Button
                  leftIcon={<FiZap />}
                  variant="outline"
                  onClick={handleGenerateDraft}
                  isLoading={draftLoading}
                >
                  Generate AI draft
                </Button>
              </HStack>

              <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4}>
                <Stat bg={elevated} p={4} rounded="2xl">
                  <StatLabel>Index</StatLabel>
                  <StatNumber fontSize="lg">{assignmentDetails.indexNumber}</StatNumber>
                </Stat>
                <Stat bg={elevated} p={4} rounded="2xl">
                  <StatLabel>Gen</StatLabel>
                  <StatNumber fontSize="lg">{assignmentDetails.gen}</StatNumber>
                </Stat>
                <Stat bg={elevated} p={4} rounded="2xl">
                  <StatLabel>Repository</StatLabel>
                  <StatNumber fontSize="lg">{assignmentDetails.github_link ? "Attached" : "Missing"}</StatNumber>
                </Stat>
                <Stat bg={elevated} p={4} rounded="2xl">
                  <StatLabel>Demo</StatLabel>
                  <StatNumber fontSize="lg">{assignmentDetails.demo_link ? "Attached" : "Missing"}</StatNumber>
                </Stat>
              </SimpleGrid>

              <Divider my={6} />

              <VStack align="stretch" spacing={4}>
                <Text fontWeight="700">Project links</Text>
                <HStack spacing={4} flexWrap="wrap">
                  <Link
                    href={toExternalUrl(assignmentDetails.github_link)}
                    isExternal
                    _hover={{ textDecoration: "none" }}
                  >
                    <Button leftIcon={<FiGithub />} variant="outline">
                      Open repository
                    </Button>
                  </Link>
                  {assignmentDetails.demo_link && (
                    <Link
                      href={toExternalUrl(assignmentDetails.demo_link)}
                      isExternal
                      _hover={{ textDecoration: "none" }}
                    >
                      <Button leftIcon={<FiExternalLink />}>
                        Open live demo
                      </Button>
                    </Link>
                  )}
                </HStack>
              </VStack>
            </Box>

            <Box bg={surface} rounded="3xl" p={6} shadow="xl" border="1px solid" borderColor={border}>
              <Text fontSize="xl" fontWeight="700" mb={4}>
                AI review signals
              </Text>
              {aiSignals ? (
                <SimpleGrid columns={{ base: 2, md: 3 }} spacing={4}>
                  <Stat bg={elevated} p={4} rounded="2xl">
                    <StatLabel>Completeness</StatLabel>
                    <StatNumber>{aiSignals.completeness}</StatNumber>
                  </Stat>
                  <Stat bg={elevated} p={4} rounded="2xl">
                    <StatLabel>Clarity</StatLabel>
                    <StatNumber>{aiSignals.clarity}</StatNumber>
                  </Stat>
                  <Stat bg={elevated} p={4} rounded="2xl">
                    <StatLabel>Review confidence</StatLabel>
                    <StatNumber>{aiSignals.rubricConfidence}</StatNumber>
                  </Stat>
                </SimpleGrid>
              ) : (
                <Alert status="info" rounded="2xl">
                  <AlertIcon />
                  <AlertDescription>Generate an AI draft to surface readiness and rubric signals.</AlertDescription>
                </Alert>
              )}

              {aiSignals?.riskFlags?.length ? (
                <Box mt={5}>
                  <Text fontWeight="700" mb={2}>
                    Flags to verify
                  </Text>
                  <OrderedList spacing={2} ml={5}>
                    {aiSignals.riskFlags.map((flag: string) => (
                      <ListItem key={flag}>{flag}</ListItem>
                    ))}
                  </OrderedList>
                </Box>
              ) : null}

              {rubric.length ? (
                <Box mt={5}>
                  <Text fontWeight="700" mb={3}>
                    Rubric snapshot
                  </Text>
                  <VStack spacing={3} align="stretch">
                    {rubric.map((item: any) => (
                      <Box key={item.criterion} bg={elevated} p={4} rounded="2xl">
                        <HStack justify="space-between" mb={1}>
                          <Text fontWeight="600">{item.criterion}</Text>
                          <Badge colorScheme="orange">{item.score}/5</Badge>
                        </HStack>
                        <Text color={muted}>{item.rationale}</Text>
                      </Box>
                    ))}
                  </VStack>
                </Box>
              ) : null}
            </Box>
          </VStack>

          <VStack align="stretch" spacing={6}>
            <Box bg={surface} rounded="3xl" p={4} shadow="xl" border="1px solid" borderColor={border}>
              <Image
                src={`${assetBaseUrl}/assignments/uploads/${assignmentDetails.pdfUrl}`}
                alt="Assignment preview"
                rounded="2xl"
                fallbackSrc="https://via.placeholder.com/640x420?text=No+Snapshot"
                maxH="420px"
                objectFit="contain"
                w="full"
              />
            </Box>

            <Box bg={surface} rounded="3xl" p={6} shadow="xl" border="1px solid" borderColor={border}>
              <HStack justify="space-between" mb={4}>
                <Box>
                  <Text fontSize="xl" fontWeight="700">
                    Final tutor feedback
                  </Text>
                  <Text color={muted}>
                    Start with the AI draft if useful, then edit before approving or rejecting.
                  </Text>
                </Box>
                <Icon as={FiMessageSquare} color="orange.500" />
              </HStack>

              {feedbackDraft?.summary ? (
                <Alert status="success" rounded="2xl" mb={4}>
                  <AlertIcon />
                  <AlertDescription>{feedbackDraft.summary}</AlertDescription>
                </Alert>
              ) : null}

              <Textarea
                minH="240px"
                placeholder="Write the final tutor feedback here..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />

              <HStack mt={5} spacing={4}>
                <Button
                  leftIcon={<FiCheck />}
                  colorScheme="green"
                  onClick={() => handleAction(true)}
                  isLoading={saving}
                  flex={1}
                >
                  Approve submission
                </Button>
                <Button
                  leftIcon={<FiX />}
                  variant="outline"
                  colorScheme="red"
                  onClick={() => handleAction(false)}
                  isLoading={saving}
                  flex={1}
                >
                  Reject with feedback
                </Button>
              </HStack>
            </Box>
          </VStack>
        </Grid>
      </MotionBox>
    </Box>
  );
};

export default AssignmentDetail;
