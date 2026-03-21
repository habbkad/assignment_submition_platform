import {
  Button,
  Box,
  Flex,
  Grid,
  Table,
  Tbody,
  Td,
  Tr,
  Text,
  useColorModeValue,
  Icon,
  Badge,
} from "@chakra-ui/react";
import React, { useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ReactPlayer from "react-player";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowRight, FiBookOpen, FiEdit3, FiPlay, FiVideo, FiClock, FiLayers } from "react-icons/fi";
import { getModuleAssignment } from "../../utils/moduleAssignments";

const MotionBox = motion(Box);
const MotionTr = motion(Tr);

function WeeklyContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const playerRef = useRef(null);
  const lessons = Array.isArray(location.state)
    ? location.state
    : location.state?.lessons || [];
  const course = location.state?.course;
  const selectedLessonId = location.state?.selectedLessonId;
  const attachedAssignment =
    location.state?.assignment ||
    getModuleAssignment(lessons[0]?.module, lessons[0]?.title, lessons[0]?.week);
  const moduleNotes = lessons
    .filter((lesson: any) => lesson.resource_text)
    .map((lesson: any) => ({
      title: lesson.title,
      note: lesson.resource_text,
    }));
  const initialIndex = Math.max(
    lessons.findIndex((lesson: any) => lesson._id === selectedLessonId),
    0
  );
  const [src, setSrc] = useState(
    lessons[initialIndex]?.resourceLink || "https://www.youtube.com/watch?v=yhB3BgJyGl8"
  );
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const selectedLesson = lessons[activeIndex];

  const bg = useColorModeValue("transparent", "transparent");
  const glassBg = useColorModeValue("rgba(255,255,255,0.94)", "rgba(18,24,40,0.88)");
  const borderColor = useColorModeValue("rgba(212,220,240,0.9)", "rgba(30,42,62,0.9)");
  const activeColor = useColorModeValue("brand.600", "accent.300");
  const textColor = useColorModeValue("gray.900", "white");
  const muted = useColorModeValue("gray.600", "gray.300");

  if (!lessons.length) return <Box p={10}>No content available for this week.</Box>;

  return (
    <Box minH="90vh" bg={bg} py={10} px={{ base: 4, md: 8 }}>
      <AnimatePresence>
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Flex direction="column" gap={8}>
            <Box mb={4}>
              <Text fontSize="3xl" fontWeight="bold" color={textColor} mb={2}>
                Weekly Learning Resources
              </Text>
              <Text color={muted}>
                Explore this week's video lessons and study materials.
              </Text>
            </Box>

            <Flex direction={{ base: "column", lg: "row" }} gap={8}>
              {/* Video Player Section */}
              <Box flex="2">
                <Box
                  bg={glassBg}
                  backdropFilter="blur(16px)"
                  border="1px solid"
                  borderColor={borderColor}
                  rounded="2xl"
                  overflow="hidden"
                  shadow="2xl"
                  position="relative"
                >
                  <Box position="relative" pt="56.25%">
                    <ReactPlayer
                      ref={playerRef}
                      url={src}
                      controls={true}
                      width="100%"
                      height="100%"
                      style={{ position: "absolute", top: 0, left: 0 }}
                      playing={true}
                    />
                  </Box>
                  <Box p={6}>
                    <Flex align="center" gap={3} mb={2}>
                      <Icon as={FiVideo} color="blue.500" fontSize="xl" />
                      <Text fontSize="xl" fontWeight="semibold" color={textColor}>
                        {lessons[activeIndex]?.title || "Select a lesson"}
                      </Text>
                    </Flex>
                    <Flex gap={4}>
                      <Badge colorScheme="blue" variant="subtle">Learning Module</Badge>
                      <Badge colorScheme="purple" variant="subtle">Week Content</Badge>
                    </Flex>
                  </Box>
                </Box>
              </Box>

              {/* Lesson List Section */}
              <Box flex="1">
                <Box
                  bg={glassBg}
                  backdropFilter="blur(16px)"
                  border="1px solid"
                  borderColor={borderColor}
                  rounded="2xl"
                  shadow="xl"
                  h="full"
                  maxH={{ lg: "650px" }}
                  overflow="hidden"
                  display="flex"
                  flexDirection="column"
                >
                  <Box p={5} borderBottom="1px solid" borderColor={borderColor}>
                    <Flex align="center" gap={2}>
                      <Icon as={FiLayers} color="blue.500" />
                      <Text fontWeight="bold">Lessons Playlist</Text>
                    </Flex>
                  </Box>
                  
                  <Box flex="1" overflowY="auto" className="custom-scrollbar">
                    <Table variant="unstyled">
                      <Tbody>
                        {lessons.map((item: any, index: number) => {
                          const isActive = activeIndex === index;
                          return (
                            <MotionTr
                              key={index}
                              onClick={() => {
                                setSrc(item.resourceLink);
                                setActiveIndex(index);
                              }}
                              cursor="pointer"
                              whileHover={{ x: 5 }}
                              bg={isActive ? "blue.50" : "transparent"}
                              _dark={{ bg: isActive ? "rgba(49, 130, 206, 0.15)" : "transparent" }}
                              transition="all 0.2s"
                              borderLeft="4px solid"
                              borderLeftColor={isActive ? "blue.500" : "transparent"}
                            >
                              <Td py={4}>
                                <Flex align="center" gap={4}>
                                  <Box
                                    bg={isActive ? "blue.500" : "gray.100"}
                                    _dark={{ bg: isActive ? "blue.500" : "gray.700" }}
                                    color={isActive ? "white" : "gray.500"}
                                    w={8}
                                    h={8}
                                    rounded="full"
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="center"
                                    fontSize="xs"
                                    fontWeight="bold"
                                  >
                                    {isActive ? <Icon as={FiPlay} /> : index + 1}
                                  </Box>
                                  <Box>
                                    <Text
                                      fontWeight={isActive ? "bold" : "medium"}
                                      color={isActive ? activeColor : textColor}
                                      fontSize="sm"
                                    >
                                      {item.title}
                                    </Text>
                                      <Flex align="center" gap={1} color={muted} fontSize="xs" mt={0.5}>
                                      <Icon as={FiClock} />
                                      <Text>15:00</Text>
                                    </Flex>
                                  </Box>
                                </Flex>
                              </Td>
                            </MotionTr>
                          );
                        })}
                      </Tbody>
                    </Table>
                  </Box>
                </Box>
              </Box>
            </Flex>

            <Grid templateColumns={{ base: "1fr", xl: "1fr 1fr" }} gap={6}>
              <Box
                bg={glassBg}
                backdropFilter="blur(16px)"
                border="1px solid"
                borderColor={borderColor}
                rounded="2xl"
                shadow="xl"
                p={6}
              >
                <Flex justify="space-between" align={{ base: "start", md: "center" }} gap={4} direction={{ base: "column", md: "row" }}>
                  <Box maxW="2xl">
                    <Badge colorScheme="orange" mb={3}>
                      Attached assignment
                    </Badge>
                    <Text fontSize="2xl" fontWeight="700" color={textColor}>
                      {attachedAssignment.title}
                    </Text>
                    <Text mt={2} color={muted}>
                      {attachedAssignment.brief}
                    </Text>
                    <Box mt={4}>
                      {attachedAssignment.deliverables.map((deliverable: string) => (
                        <Text key={deliverable} color="gray.600" _dark={{ color: "gray.300" }} mb={1}>
                          • {deliverable}
                        </Text>
                      ))}
                    </Box>
                  </Box>
                  <Button
                    leftIcon={<FiEdit3 />}
                    rightIcon={<FiArrowRight />}
                    colorScheme="blue"
                    onClick={() =>
                      navigate("/submit-assignment", {
                        state: {
                          assignmentPrefill: {
                            ...attachedAssignment,
                            courseSlug: course?.slug || selectedLesson?.courseSlug || "",
                            courseName: course?.name || selectedLesson?.courseName || "",
                            moduleName: selectedLesson?.module || "",
                          },
                        },
                      })
                    }
                  >
                    Submit assignment
                  </Button>
                </Flex>
              </Box>

              <Box
                bg={glassBg}
                backdropFilter="blur(16px)"
                border="1px solid"
                borderColor={borderColor}
                rounded="2xl"
                shadow="xl"
                p={6}
              >
                <Flex align="center" gap={3} mb={4}>
                  <Icon as={FiBookOpen} color="blue.500" />
                  <Box>
                    <Badge colorScheme="blue" mb={2}>
                      Module notes
                    </Badge>
                    <Text fontSize="2xl" fontWeight="700" color={textColor}>
                      Notes for this module
                    </Text>
                  </Box>
                </Flex>

                {moduleNotes.length ? (
                  <Box>
                    {moduleNotes.map((entry: { title: string; note: string }) => (
                      <Box key={entry.title} bg="blackAlpha.50" _dark={{ bg: "whiteAlpha.50" }} rounded="xl" p={4} mb={3}>
                        <Text fontWeight="700" color={textColor} mb={1}>
                          {entry.title}
                        </Text>
                        <Text color="gray.600" _dark={{ color: "gray.300" }}>
                          {entry.note}
                        </Text>
                      </Box>
                    ))}
                  </Box>
                ) : (
                  <Text color={muted}>No tutor notes have been attached to this module yet.</Text>
                )}
              </Box>
            </Grid>
          </Flex>
        </MotionBox>
      </AnimatePresence>
    </Box>
  );
}

export default WeeklyContent;
