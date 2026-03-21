import React, { useMemo, useState } from "react";
import {
  Badge,
  Box,
  Button,
  FormControl,
  FormLabel,
  Grid,
  Input,
  Select,
  SimpleGrid,
  Text,
  Textarea,
  useColorModeValue,
  useToast,
} from "@chakra-ui/react";
import { FiUploadCloud } from "react-icons/fi";
import {
  fetchCourses,
  createCourse,
  createCourseModule,
  useAppDispatch,
  useAppSelector,
  useVideos,
} from "../../../hooks/hook";
import { normalizeResourcesState } from "../../../Redux/ResourcesSlice";
import { addResources } from "../../../Redux/ResourcesSlice";

const UploadResources = () => {
  useVideos();
  const toast = useToast();
  const dispatch = useAppDispatch();
  const { token } = useAppSelector((state) => state.user.user);
  const rawResources = useAppSelector((state) => state.resources);
  const { courses } = useMemo(() => normalizeResourcesState(rawResources), [rawResources]);
  const [submitting, setSubmitting] = useState(false);
  const [mode, setMode] = useState<"existing" | "new">("existing");
  const [selectedCourseId, setSelectedCourseId] = useState("");
  const [courseForm, setCourseForm] = useState({
    name: "Frontend Foundations",
    slug: "frontend-foundations",
    description:
      "Core HTML, CSS, and layout fundamentals for building structured, accessible interfaces.",
    category: "Web Development",
    stack: "Frontend",
    level: "Beginner",
    accentColor: "#2563eb",
  });
  const [moduleForm, setModuleForm] = useState({
    module: "Semantic HTML",
    title: "",
    week: 1,
    resourceLink: "",
    resource_text: "",
    stack: "Frontend",
  });

  const surface = useColorModeValue("rgba(255,255,255,0.95)", "rgba(15,23,42,0.88)");
  const subtle = useColorModeValue("rgba(248,250,252,0.95)", "rgba(2,6,23,0.7)");
  const border = useColorModeValue("rgba(148,163,184,0.18)", "rgba(255,255,255,0.12)");
  const titleColor = useColorModeValue("gray.900", "white");
  const muted = useColorModeValue("gray.500", "gray.300");

  const selectedCourse = courses.find((course) => course._id === selectedCourseId) || courses[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    setSubmitting(true);
    try {
      let courseId = selectedCourse?._id || "";

      if (mode === "new") {
        const createdCourse = await createCourse(courseForm, token);
        courseId = createdCourse._id;
      }

      if (!courseId) {
        throw new Error("course missing");
      }

      await createCourseModule(courseId, moduleForm, token);
      const nextCourses = await fetchCourses(token);
      dispatch(addResources(nextCourses));
      toast({
        title: "Course module published",
        description: "The course and module structure is now available in the backend and frontend catalog.",
        status: "success",
      });
      setModuleForm({
        module: "Semantic HTML",
        title: "",
        week: 1,
        resourceLink: "",
        resource_text: "",
        stack: "Frontend",
      });
      setMode("existing");
    } catch (error) {
      toast({ title: "Could not publish course/module", status: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box maxW="6xl">
      <Box bg={surface} rounded="3xl" p={{ base: 6, md: 8 }} shadow="2xl" border="1px solid" borderColor={border}>
        <Badge colorScheme="cyan" mb={3} px={3} py={1} rounded="full">
          Tutor Publishing
        </Badge>
        <Text fontSize={{ base: "2xl", md: "4xl" }} fontWeight="800" color={titleColor}>
          Create courses first, then attach modules to them
        </Text>
        <Text mt={2} color={muted} maxW="3xl">
          The backend now stores course records and module records separately. Use this screen to either add a brand new course with its first module or attach another module to an existing course.
        </Text>

        <form onSubmit={handleSubmit}>
          <SimpleGrid columns={{ base: 1, xl: 2 }} spacing={6} mt={8}>
            <Box bg={subtle} rounded="3xl" p={5} border="1px solid" borderColor={border}>
              <Text fontSize="xl" fontWeight="800" color={titleColor} mb={4}>
                Course selection
              </Text>

              <FormControl mb={5}>
                <FormLabel>Publishing mode</FormLabel>
                <Select value={mode} onChange={(e) => setMode(e.target.value as "existing" | "new")} size="lg">
                  <option value="existing">Add module to existing course</option>
                  <option value="new">Create new course and first module</option>
                </Select>
              </FormControl>

              {mode === "existing" ? (
                <FormControl>
                  <FormLabel>Existing course</FormLabel>
                  <Select
                    size="lg"
                    value={selectedCourseId || selectedCourse?._id || ""}
                    onChange={(e) => setSelectedCourseId(e.target.value)}
                  >
                    {courses.map((course) => (
                      <option key={course.slug} value={course._id}>
                        {course.name}
                      </option>
                    ))}
                  </Select>
                </FormControl>
              ) : (
                <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={5}>
                  <FormControl gridColumn={{ md: "span 2" }}>
                    <FormLabel>Course name</FormLabel>
                    <Input
                      size="lg"
                      value={courseForm.name}
                      onChange={(e) =>
                        setCourseForm({
                          ...courseForm,
                          name: e.target.value,
                          slug: e.target.value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-"),
                        })
                      }
                    />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Course slug</FormLabel>
                    <Input
                      size="lg"
                      value={courseForm.slug}
                      onChange={(e) => setCourseForm({ ...courseForm, slug: e.target.value })}
                    />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Accent color</FormLabel>
                    <Input
                      size="lg"
                      type="color"
                      p={1}
                      value={courseForm.accentColor}
                      onChange={(e) => setCourseForm({ ...courseForm, accentColor: e.target.value })}
                    />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Category</FormLabel>
                    <Input
                      size="lg"
                      value={courseForm.category}
                      onChange={(e) => setCourseForm({ ...courseForm, category: e.target.value })}
                    />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Level</FormLabel>
                    <Select
                      size="lg"
                      value={courseForm.level}
                      onChange={(e) => setCourseForm({ ...courseForm, level: e.target.value })}
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </Select>
                  </FormControl>
                  <FormControl gridColumn={{ md: "span 2" }}>
                    <FormLabel>Description</FormLabel>
                    <Textarea
                      minH="120px"
                      value={courseForm.description}
                      onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
                    />
                  </FormControl>
                </Grid>
              )}
            </Box>

            <Box bg={subtle} rounded="3xl" p={5} border="1px solid" borderColor={border}>
              <Text fontSize="xl" fontWeight="800" color={titleColor} mb={4}>
                Module details
              </Text>
              <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={5}>
                <FormControl>
                  <FormLabel>Module name</FormLabel>
                  <Input
                    size="lg"
                    value={moduleForm.module}
                    onChange={(e) => setModuleForm({ ...moduleForm, module: e.target.value })}
                  />
                </FormControl>
                <FormControl>
                  <FormLabel>Week</FormLabel>
                  <Select
                    size="lg"
                    value={moduleForm.week}
                    onChange={(e) => setModuleForm({ ...moduleForm, week: Number(e.target.value) })}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((week) => (
                      <option key={week} value={week}>
                        Week {week}
                      </option>
                    ))}
                  </Select>
                </FormControl>
                <FormControl gridColumn={{ md: "span 2" }}>
                  <FormLabel>Module lesson title</FormLabel>
                  <Input
                    size="lg"
                    value={moduleForm.title}
                    onChange={(e) => setModuleForm({ ...moduleForm, title: e.target.value })}
                  />
                </FormControl>
                <FormControl gridColumn={{ md: "span 2" }}>
                  <FormLabel>Resource link</FormLabel>
                  <Input
                    size="lg"
                    value={moduleForm.resourceLink}
                    onChange={(e) => setModuleForm({ ...moduleForm, resourceLink: e.target.value })}
                  />
                </FormControl>
                <FormControl gridColumn={{ md: "span 2" }}>
                  <FormLabel>Notes</FormLabel>
                  <Textarea
                    minH="160px"
                    value={moduleForm.resource_text}
                    onChange={(e) => setModuleForm({ ...moduleForm, resource_text: e.target.value })}
                  />
                </FormControl>
              </Grid>
            </Box>
          </SimpleGrid>

          <Button
            type="submit"
            mt={8}
            leftIcon={<FiUploadCloud />}
            bg="accent.500"
            color="white"
            _hover={{ bg: "accent.600" }}
            isLoading={submitting}
          >
            Publish course structure
          </Button>
        </form>
      </Box>
    </Box>
  );
};

export default UploadResources;
