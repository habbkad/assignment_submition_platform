import React, { useEffect, useState } from "react";
import {
  Avatar,
  Badge,
  Box,
  Button,
  FormControl,
  FormLabel,
  Grid,
  HStack,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  VStack,
  useColorModeValue,
  useDisclosure,
  useToast,
} from "@chakra-ui/react";
import { FiEdit2, FiMail, FiPhone, FiSave, FiShield } from "react-icons/fi";
import { motion } from "framer-motion";
import api, { buildAuthHeaders } from "../../services/api";
import { addStudent, addTutor } from "../../Redux/StudentSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/hook";
import { normalizeResourcesState } from "../../Redux/ResourcesSlice";
import { deriveStudentHistory } from "../../utils/history";

const MotionBox = motion(Box);

const Profile = () => {
  const toast = useToast();
  const dispatch = useAppDispatch();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { user } = useAppSelector((state) => state.user);
  const { student, tutor } = useAppSelector((state) => state.student);
  const { studentAssignments, unapprovedAssignments } = useAppSelector((state) => state.assignments);
  const rawResources = useAppSelector((state) => state.resources);
  const isStudent = user.role === "student";
  const profileData: any = isStudent ? student : tutor;
  const { courses } = normalizeResourcesState(rawResources);

  const surface = useColorModeValue("rgba(255,255,255,0.94)", "rgba(18,24,40,0.88)");
  const elevated = useColorModeValue("rgba(240,244,255,0.9)", "rgba(26,34,53,0.88)");
  const border = useColorModeValue("rgba(212,220,240,0.9)", "rgba(30,42,62,0.9)");
  const titleColor = useColorModeValue("gray.900", "white");
  const muted = useColorModeValue("gray.600", "gray.300");

  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState<any>({});

  useEffect(() => {
    setFormData({
      firstName: profileData.firstName || "",
      middleName: profileData.middleName || "",
      lastName: profileData.lastName || "",
      phone: profileData.phone || "",
      email: profileData.email || "",
      gardianEmail: profileData.gardianEmail || "",
      gender: profileData.gender || "",
    });
  }, [profileData]);

  const handleUpdate = async () => {
    try {
      setSaving(true);
      const url = isStudent
        ? `/api/v1/students/${profileData._id}`
        : `/api/v1/tutor/${profileData._id}`;
      const { data } = await api.put(url, formData, {
        headers: buildAuthHeaders(user.token),
      });
      const nextProfile = data.data || data.student || data.tutor;

      if (isStudent) {
        dispatch(addStudent(nextProfile));
      } else {
        dispatch(addTutor(nextProfile));
      }

      onClose();
      toast({ title: "Profile updated", status: "success" });
    } catch (error) {
      toast({ title: "Unable to update profile", status: "error" });
    } finally {
      setSaving(false);
    }
  };

  const fields = [
    { label: "First name", value: profileData.firstName || "Not set" },
    { label: "Middle name", value: profileData.middleName || "Not set" },
    { label: "Last name", value: profileData.lastName || "Not set" },
    { label: "Gender", value: profileData.gender || "Not set" },
    { label: "Email", value: profileData.email || "Not set" },
    { label: "Phone", value: profileData.phone || "Not set" },
    ...(isStudent
      ? [{ label: "Guardian email", value: profileData.gardianEmail || "Not set" }]
      : []),
  ];
  const courseHistory = isStudent
    ? courses.filter((course) => (student.courses || []).includes(course.slug))
    : courses;
  const assignmentHistory = isStudent ? studentAssignments : unapprovedAssignments;
  const history = deriveStudentHistory(courses, student.courses || [], studentAssignments);

  return (
    <MotionBox initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
      <Grid templateColumns={{ base: "1fr", xl: "0.76fr 1.24fr" }} gap={6}>
        <Box
          bg="rgba(10,14,26,0.96)"
          color="white"
          rounded="3xl"
          p={8}
          shadow="xl"
          border="1px solid"
          borderColor="whiteAlpha.200"
        >
          <Badge bg="whiteAlpha.200" color="white" mb={3}>
            Account
          </Badge>
          <VStack align="start" spacing={5}>
            <Avatar
              size="2xl"
              name={`${profileData.firstName || ""} ${profileData.lastName || ""}`}
              src={profileData.profileUrl}
            />
            <Box>
              <Text fontSize="3xl" fontWeight="700">
                {profileData.firstName || "User"} {profileData.lastName || ""}
              </Text>
              <Text color="gray.300">
                {isStudent ? "Student account" : "Tutor account"}
              </Text>
            </Box>

            <VStack align="start" spacing={3}>
              <HStack color="gray.200">
                <FiMail />
                <Text>{profileData.email || "Not set"}</Text>
              </HStack>
              <HStack color="gray.200">
                <FiPhone />
                <Text>{profileData.phone || "Not set"}</Text>
              </HStack>
              <HStack color="gray.200">
                <FiShield />
                <Text>{isStudent ? "Learner profile" : "Tutor profile"}</Text>
              </HStack>
            </VStack>
          </VStack>
        </Box>

        <VStack align="stretch" spacing={6}>
          <Box bg={surface} rounded="3xl" p={{ base: 6, md: 8 }} shadow="xl" border="1px solid" borderColor={border}>
            <HStack justify="space-between" mb={8} align="start">
              <Box>
                <Text fontSize={{ base: "2xl", md: "3xl" }} fontWeight="700" color={titleColor}>
                  Profile details
                </Text>
                <Text color={muted}>
                  Review your account information and update it from the edit dialog when needed.
                </Text>
              </Box>
              <Button leftIcon={<FiEdit2 />} variant="outline" onClick={onOpen}>
                Edit details
              </Button>
            </HStack>

            <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={5}>
              {fields.map((field) => (
                <Box key={field.label} bg={elevated} rounded="2xl" p={5} border="1px solid" borderColor={border}>
                  <Text fontSize="sm" color={muted} mb={1}>
                    {field.label}
                  </Text>
                  <Text fontWeight="700" color={titleColor}>
                    {field.value}
                  </Text>
                </Box>
              ))}
            </Grid>
          </Box>

          <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap={6}>
            <Box bg={surface} rounded="3xl" p={6} shadow="xl" border="1px solid" borderColor={border}>
              <HStack justify="space-between" mb={5}>
                <Box>
                  <Text fontSize="xl" fontWeight="700" color={titleColor}>
                    {isStudent ? "Courses taken" : "Courses managed"}
                  </Text>
                  <Text color={muted}>
                    {isStudent
                      ? "Your current learning track history and enrolled courses."
                      : "Courses currently published under your tutor workspace."}
                  </Text>
                </Box>
                <Badge bg="accent.500" color="surface.900">
                  {isStudent ? history.takenCourses.length : courseHistory.length}
                </Badge>
              </HStack>

              <VStack align="stretch" spacing={3}>
                {courseHistory.length ? (
                  courseHistory.map((course) => (
                    <Box key={course.slug} bg={elevated} rounded="2xl" p={4} border="1px solid" borderColor={border}>
                      <HStack justify="space-between" mb={1}>
                        <Text fontWeight="700" color={titleColor}>
                          {course.name}
                        </Text>
                        <Badge bg={course.accentColor} color="white">
                          {course.moduleCount} modules
                        </Badge>
                      </HStack>
                      <Text color={muted} fontSize="sm">
                        Weeks {course.weeks.join(", ")} • {course.level || "Structured course"}
                      </Text>
                    </Box>
                  ))
                ) : (
                  <Text color={muted}>No course history available yet.</Text>
                )}
              </VStack>
            </Box>

            <Box bg={surface} rounded="3xl" p={6} shadow="xl" border="1px solid" borderColor={border}>
              <HStack justify="space-between" mb={5}>
                <Box>
                  <Text fontSize="xl" fontWeight="700" color={titleColor}>
                    {isStudent ? "Assignment history" : "Review history"}
                  </Text>
                  <Text color={muted}>
                    {isStudent
                      ? "Submitted and reviewed assignment history across your enrolled courses."
                      : "Recent submissions waiting in or passing through your queue."}
                  </Text>
                </Box>
                <Badge bg="accent.500" color="surface.900">
                  {isStudent ? history.submittedAssignments.length : assignmentHistory.length}
                </Badge>
              </HStack>

              <VStack align="stretch" spacing={3}>
                {(isStudent ? history.submittedAssignments : assignmentHistory).length ? (
                  (isStudent ? history.submittedAssignments : assignmentHistory).slice(0, 6).map((assignment: any) => (
                    <Box key={assignment._id || assignment.key} bg={elevated} rounded="2xl" p={4} border="1px solid" borderColor={border}>
                      <HStack justify="space-between" mb={1}>
                        <Text fontWeight="700" color={titleColor}>
                          {assignment.title}
                        </Text>
                        <Badge colorScheme={assignment.approved ? "green" : "orange"}>
                          {isStudent
                            ? assignment.status === "reviewed"
                              ? "Reviewed"
                              : "Submitted"
                            : assignment.approved
                              ? "Reviewed"
                              : "In queue"}
                        </Badge>
                      </HStack>
                      <Text color={muted} fontSize="sm">
                        {assignment.topic} • Week {assignment.week}
                      </Text>
                      <Text color={muted} fontSize="sm">
                        {assignment.date
                          ? new Date(assignment.date).toLocaleDateString("en-US")
                          : "No date available"}
                      </Text>
                    </Box>
                  ))
                ) : (
                  <Text color={muted}>No assignment history available yet.</Text>
                )}
              </VStack>
            </Box>
          </Grid>

          {isStudent ? (
            <Box bg={surface} rounded="3xl" p={6} shadow="xl" border="1px solid" borderColor={border}>
              <HStack justify="space-between" mb={5}>
                <Box>
                  <Text fontSize="xl" fontWeight="700" color={titleColor}>
                    Missed assignments
                  </Text>
                  <Text color={muted}>
                    Module-linked assignments from your taken courses that still have no submission.
                  </Text>
                </Box>
                <Badge colorScheme="red">{history.missedAssignments.length}</Badge>
              </HStack>

              <VStack align="stretch" spacing={3}>
                {history.missedAssignments.length ? (
                  history.missedAssignments.map((assignment) => (
                    <Box key={assignment.key} bg={elevated} rounded="2xl" p={4} border="1px solid" borderColor={border}>
                      <HStack justify="space-between" mb={1}>
                        <Text fontWeight="700" color={titleColor}>
                          {assignment.title}
                        </Text>
                        <Badge colorScheme="red">Missed</Badge>
                      </HStack>
                      <Text color={muted} fontSize="sm">
                        {assignment.topic} • Week {assignment.week}
                      </Text>
                    </Box>
                  ))
                ) : (
                  <Text color={muted}>No missed assignments detected.</Text>
                )}
              </VStack>
            </Box>
          ) : null}
        </VStack>
      </Grid>

      <Modal isOpen={isOpen} onClose={onClose} size="xl" isCentered>
        <ModalOverlay bg="blackAlpha.700" backdropFilter="blur(6px)" />
        <ModalContent bg={surface} border="1px solid" borderColor={border} rounded="3xl">
          <ModalHeader color={titleColor}>Edit profile details</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={5}>
              <ProfileField
                label="First name"
                value={formData.firstName}
                onChange={(value) => setFormData({ ...formData, firstName: value })}
              />
              <ProfileField
                label="Middle name"
                value={formData.middleName}
                onChange={(value) => setFormData({ ...formData, middleName: value })}
              />
              <ProfileField
                label="Last name"
                value={formData.lastName}
                onChange={(value) => setFormData({ ...formData, lastName: value })}
              />
              <ProfileField
                label="Gender"
                value={formData.gender}
                onChange={(value) => setFormData({ ...formData, gender: value })}
              />
              <ProfileField
                label="Email"
                value={formData.email}
                onChange={(value) => setFormData({ ...formData, email: value })}
              />
              <ProfileField
                label="Phone"
                value={formData.phone}
                onChange={(value) => setFormData({ ...formData, phone: value })}
              />
              {isStudent ? (
                <ProfileField
                  label="Guardian email"
                  value={formData.gardianEmail}
                  onChange={(value) => setFormData({ ...formData, gardianEmail: value })}
                />
              ) : null}
            </Grid>
          </ModalBody>
          <ModalFooter>
            <HStack spacing={3}>
              <Button variant="ghost" onClick={onClose}>
                Cancel
              </Button>
              <Button leftIcon={<FiSave />} onClick={handleUpdate} isLoading={saving}>
                Save changes
              </Button>
            </HStack>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </MotionBox>
  );
};

const ProfileField = ({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) => {
  const elevated = useColorModeValue("rgba(240,244,255,0.9)", "rgba(26,34,53,0.88)");
  const border = useColorModeValue("rgba(212,220,240,0.9)", "rgba(30,42,62,0.9)");

  return (
    <FormControl>
      <FormLabel>{label}</FormLabel>
      <Input
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        bg={elevated}
        borderColor={border}
      />
    </FormControl>
  );
};

export default Profile;
