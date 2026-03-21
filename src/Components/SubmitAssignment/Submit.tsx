import React, { ChangeEvent, useEffect, useMemo, useState } from "react";
import {
  Alert,
  AlertDescription,
  AlertIcon,
  Badge,
  Box,
  Button,
  Divider,
  Flex,
  FormControl,
  FormLabel,
  Grid,
  HStack,
  Icon,
  Input,
  InputGroup,
  InputLeftAddon,
  Progress,
  Select,
  SimpleGrid,
  Text,
  Textarea,
  useToast,
  useColorModeValue,
  VStack,
} from "@chakra-ui/react";
import {
  FiAlertCircle,
  FiArrowRight,
  FiCheckCircle,
  FiGithub,
  FiImage,
  FiZap,
  FiUploadCloud,
} from "react-icons/fi";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import api, { buildAuthHeaders } from "../../services/api";
import {
  askAssignmentCoach,
  requestAssignmentPrecheck,
  useAppDispatch,
  useAppSelector,
} from "../../hooks/hook";

const MotionBox = motion(Box);

const topicOptions = [
  "Html & Css",
  "Responsive (Bootstrap)",
  "Version Control",
  "JavaScript",
];

const Submit = () => {
  const location = useLocation();
  const toast = useToast();
  const dispatch = useAppDispatch();
  const { student } = useAppSelector((state) => state.student);
  const { token } = useAppSelector((state) => state.user.user);
  const precheck = useAppSelector((state) => state.ai.precheck);
  const assignmentCoach = useAppSelector((state) => state.ai.assignmentCoach);
  const surface = useColorModeValue("rgba(255,255,255,0.94)", "rgba(18,24,40,0.88)");
  const elevated = useColorModeValue("rgba(240,244,255,0.9)", "rgba(26,34,53,0.88)");
  const border = useColorModeValue("rgba(212,220,240,0.9)", "rgba(30,42,62,0.9)");
  const titleColor = useColorModeValue("gray.900", "white");
  const muted = useColorModeValue("gray.600", "gray.300");

  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(false);
  const [coachLoading, setCoachLoading] = useState(false);
  const [coachQuestion, setCoachQuestion] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [assignmentId, setAssignmentId] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    topic: "",
    week: "",
    courseSlug: "",
    courseName: "",
    moduleName: "",
    github_link: "",
    demo_link: "",
    summary: "",
    gen: student.gen || "",
    indexNumber: student.indexNumber || 0,
  });

  useEffect(() => {
    const prefill = location.state?.assignmentPrefill;
    if (!prefill) return;

    setFormData((current) => ({
      ...current,
      title: prefill.title || current.title,
      topic: prefill.topic || current.topic,
      week: prefill.week || current.week,
      courseSlug: prefill.courseSlug || current.courseSlug,
      courseName: prefill.courseName || current.courseName,
      moduleName: prefill.moduleName || current.moduleName,
      summary: prefill.brief || current.summary,
    }));
    setCoachQuestion(
      `How should I approach this assignment: ${prefill.title || "course module assignment"}?`
    );
  }, [location.state]);

  useEffect(() => {
    if (imageFile) {
      const localPreview = URL.createObjectURL(imageFile);
      setPreviewUrl(localPreview);
      return () => URL.revokeObjectURL(localPreview);
    }
  }, [imageFile]);

  const completionScore = useMemo(() => {
    const values = Object.values({
      title: formData.title,
      topic: formData.topic,
      week: formData.week,
      github_link: formData.github_link,
      summary: formData.summary,
      imageFile,
    });
    const filled = values.filter(Boolean).length;
    return Math.round((filled / values.length) * 100);
  }, [formData, imageFile]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handlePrecheck = async () => {
    if (!token) return;

    setChecking(true);
    try {
      await requestAssignmentPrecheck(
        {
          ...formData,
          pdfUrl: imageFile?.name,
          hasUpload: Boolean(imageFile),
        },
        token,
        dispatch
      );
      toast({
        title: "AI pre-check complete",
        description: "Review the suggestions before you submit.",
        status: "success",
      });
    } catch (error) {
      toast({
        title: "Unable to run pre-check",
        status: "error",
      });
    } finally {
      setChecking(false);
    }
  };

  const handleSubmit = async () => {
    if (!token || !student._id) return;
    if (!imageFile) {
      toast({ title: "Please upload a submission snapshot.", status: "warning" });
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post(
        `/api/v1/assignments/${student._id}`,
        {
          ...formData,
          extractedText: formData.summary,
        },
        {
          headers: buildAuthHeaders(token),
        }
      );

      const newAssignmentId = data.newAssignment._id;
      setAssignmentId(newAssignmentId);

      const uploadData = new FormData();
      uploadData.append("file", imageFile);
      await api.put(`/api/v1/assignments/${student._id}/${newAssignmentId}`, uploadData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      toast({
        title: "Assignment submitted",
        description: "Your work is now ready for tutor review.",
        status: "success",
      });

      setFormData({
        title: "",
        topic: "",
        week: "",
        courseSlug: "",
        courseName: "",
        moduleName: "",
        github_link: "",
        demo_link: "",
        summary: "",
        gen: student.gen || "",
        indexNumber: student.indexNumber || 0,
      });
      setImageFile(null);
      setPreviewUrl("");
      setAssignmentId("");
    } catch (error) {
      toast({
        title: "Submission failed",
        description: "Check the form values and try again.",
        status: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCoach = async () => {
    if (!token || !coachQuestion) return;

    setCoachLoading(true);
    try {
      await askAssignmentCoach(
        {
          question: coachQuestion,
          topic: formData.topic,
          week: formData.week,
        },
        token,
        dispatch
      );
    } catch (error) {
      toast({
        title: "AI coach unavailable",
        status: "error",
      });
    } finally {
      setCoachLoading(false);
    }
  };

  return (
    <Box minH="100vh">
      <Grid templateColumns={{ base: "1fr", xl: "1.2fr 0.8fr" }} gap={6}>
        <MotionBox
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          bg={surface}
          rounded="3xl"
          p={{ base: 6, md: 8 }}
          shadow="xl"
          borderWidth="1px"
          borderColor={border}
        >
          <Flex justify="space-between" align={{ base: "start", md: "center" }} mb={8} gap={4} direction={{ base: "column", md: "row" }}>
            <Box>
              <Badge bg="accent.500" color="surface.900" mb={3} px={3} py={1} rounded="full">
                Smart Submission Flow
              </Badge>
              <Text fontSize={{ base: "2xl", md: "4xl" }} fontWeight="700" color={titleColor}>
                Submit cleaner work the first time
              </Text>
              <Text mt={2} color={muted} maxW="2xl">
                Add your assignment details, attach a snapshot, and use the AI pre-check to catch missing evidence before the tutor sees it.
              </Text>
            </Box>
            <Box minW={{ base: "full", md: "220px" }}>
              <Text fontSize="sm" color={muted} mb={2}>
                Submission completeness
              </Text>
              <Progress value={completionScore} colorScheme="cyan" rounded="full" />
              <Text mt={2} fontWeight="600">
                {completionScore}% ready
              </Text>
            </Box>
          </Flex>

          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={5}>
            <FormControl>
              <FormLabel>Assignment title</FormLabel>
              <Input
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Week 4 responsive landing page"
                size="lg"
              />
            </FormControl>
            <FormControl>
              <FormLabel>Topic</FormLabel>
              <Select
                value={formData.topic}
                onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                placeholder="Select topic"
                size="lg"
              >
                {topicOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </Select>
            </FormControl>
            <FormControl>
              <FormLabel>Week</FormLabel>
              <Select
                value={formData.week}
                onChange={(e) => setFormData({ ...formData, week: e.target.value })}
                placeholder="Select week"
                size="lg"
              >
                {[1, 2, 3, 4, 5, 6].map((week) => (
                  <option key={week}>{week}</option>
                ))}
              </Select>
            </FormControl>
            <FormControl>
              <FormLabel>Index number</FormLabel>
              <Input value={formData.indexNumber} isReadOnly size="lg" />
            </FormControl>
            <FormControl>
              <FormLabel>GitHub link</FormLabel>
              <InputGroup size="lg">
                <InputLeftAddon children={<Icon as={FiGithub} />} />
                <Input
                  value={formData.github_link}
                  onChange={(e) => setFormData({ ...formData, github_link: e.target.value })}
                  placeholder="github.com/username/repository"
                />
              </InputGroup>
            </FormControl>
            <FormControl>
              <FormLabel>Live demo link</FormLabel>
              <Input
                value={formData.demo_link}
                onChange={(e) => setFormData({ ...formData, demo_link: e.target.value })}
                placeholder="your-app.vercel.app"
                size="lg"
              />
            </FormControl>
          </SimpleGrid>

          <FormControl mt={5}>
            <FormLabel>What should the tutor know before reviewing?</FormLabel>
            <Textarea
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              placeholder="Summarize what you built, note tradeoffs, and mention any incomplete sections."
              minH="160px"
            />
          </FormControl>

          <FormControl mt={5}>
            <FormLabel>Upload snapshot or PDF proof</FormLabel>
            <Box
              border="1px dashed"
              borderColor={border}
              rounded="2xl"
              p={6}
              bg={elevated}
              position="relative"
            >
              <VStack spacing={3}>
                <Icon as={FiUploadCloud} boxSize={8} color="accent.500" />
                <Text fontWeight="600">Drag a file here or click to browse</Text>
                <Text fontSize="sm" color={muted}>
                  Accepted: image snapshot of the final output
                </Text>
              </VStack>
              <Input
                type="file"
                accept="image/*"
                position="absolute"
                inset={0}
                opacity={0}
                cursor="pointer"
                onChange={handleFileChange}
              />
            </Box>
          </FormControl>

            <HStack mt={8} spacing={4} flexWrap="wrap">
            <Button
              leftIcon={<FiZap />}
              variant="outline"
              onClick={handlePrecheck}
              isLoading={checking}
            >
              Run AI Pre-check
            </Button>
            <Button
              rightIcon={<FiArrowRight />}
              bg="gray.900"
              color="white"
              _hover={{ bg: "gray.800" }}
              onClick={handleSubmit}
              isLoading={loading}
            >
              Submit Assignment
            </Button>
            {assignmentId && <Badge colorScheme="green">Saved: {assignmentId}</Badge>}
          </HStack>
        </MotionBox>

        <VStack spacing={6} align="stretch">
          <MotionBox
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            bg="gray.900"
            color="white"
            rounded="3xl"
            p={6}
            shadow="xl"
          >
            <HStack mb={4} justify="space-between">
              <Text fontSize="xl" fontWeight="700">
                AI readiness panel
              </Text>
              <Icon as={FiZap} color="teal.200" />
            </HStack>
            {precheck ? (
              <VStack align="stretch" spacing={4}>
                <Box>
                  <Text fontSize="sm" color="gray.300">
                    Readiness score
                  </Text>
                  <Text fontSize="4xl" fontWeight="700">
                    {precheck.score}
                  </Text>
                </Box>
                <Alert status={precheck.ready ? "success" : "warning"} rounded="2xl">
                  <AlertIcon />
                  <AlertDescription>
                    {precheck.ready
                      ? "Your submission metadata looks complete for tutor review."
                      : "There are still issues worth fixing before you submit."}
                  </AlertDescription>
                </Alert>
                <Divider borderColor="whiteAlpha.300" />
                <Box>
                  <Text fontWeight="600" mb={2}>
                    Warnings
                  </Text>
                  <VStack align="stretch" spacing={2}>
                    {precheck.warnings.length ? (
                      precheck.warnings.map((warning) => (
                        <HStack key={warning} align="start">
                          <Icon as={FiAlertCircle} mt={1} color="orange.300" />
                          <Text color="gray.200">{warning}</Text>
                        </HStack>
                      ))
                    ) : (
                      <Text color="gray.300">No blockers detected.</Text>
                    )}
                  </VStack>
                </Box>
                <Box>
                  <Text fontWeight="600" mb={2}>
                    Suggestions
                  </Text>
                  <VStack align="stretch" spacing={2}>
                    {precheck.suggestions.map((suggestion) => (
                      <HStack key={suggestion} align="start">
                        <Icon as={FiCheckCircle} mt={1} color="teal.200" />
                        <Text color="gray.200">{suggestion}</Text>
                      </HStack>
                    ))}
                  </VStack>
                </Box>
              </VStack>
            ) : (
              <Text color="gray.300">
                Run the pre-check to see missing links, metadata gaps, and submission-readiness guidance.
              </Text>
            )}
          </MotionBox>

          <MotionBox
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            bg={surface}
            rounded="3xl"
            p={6}
            shadow="xl"
            border="1px solid"
            borderColor={border}
          >
            <Text fontSize="xl" fontWeight="700" mb={4}>
              Snapshot preview
            </Text>
            {previewUrl ? (
              <Box
                as="img"
                src={previewUrl}
                alt="Submission preview"
                rounded="2xl"
                border="1px solid"
                borderColor="gray.100"
              />
            ) : (
              <VStack
                justify="center"
                minH="260px"
                bg={elevated}
                rounded="2xl"
                border="1px dashed"
                borderColor={border}
              >
                <Icon as={FiImage} boxSize={8} color="gray.400" />
                <Text color={muted}>Your uploaded snapshot will appear here.</Text>
              </VStack>
            )}
          </MotionBox>
          <MotionBox
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            bg="rgba(15,23,42,0.96)"
            color="white"
            rounded="3xl"
            p={6}
            shadow="xl"
          >
            <HStack justify="space-between" mb={4}>
              <Box>
                <Text fontSize="xl" fontWeight="700">
                  Assignment coach
                </Text>
                <Text color="gray.300">
                  Ask for structure, scope, or improvement advice before you submit.
                </Text>
              </Box>
              <Icon as={FiZap} color="accent.500" />
            </HStack>

            <Textarea
              value={coachQuestion}
              onChange={(e) => setCoachQuestion(e.target.value)}
              placeholder="How should I improve the mobile navigation for this responsive assignment?"
              bg="whiteAlpha.100"
              borderColor="whiteAlpha.200"
              color="white"
              mb={3}
            />
            <Button
              bg="accent.500"
              color="white"
              _hover={{ bg: "accent.600" }}
              onClick={handleCoach}
              isLoading={coachLoading}
              w="full"
            >
              Ask assignment coach
            </Button>

            {assignmentCoach ? (
              <Box mt={5}>
                <Text fontWeight="700" mb={2}>
                  Guidance
                </Text>
                <Text color="gray.200">{assignmentCoach.answer}</Text>
                <VStack align="stretch" spacing={2} mt={4}>
                  {assignmentCoach.actionPlan.map((step) => (
                    <HStack key={step} align="start">
                      <Icon as={FiCheckCircle} mt={1} color="accent.500" />
                      <Text color="gray.200">{step}</Text>
                    </HStack>
                  ))}
                </VStack>
              </Box>
            ) : null}
          </MotionBox>
        </VStack>
      </Grid>
    </Box>
  );
};

export default Submit;
