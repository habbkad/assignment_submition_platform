import React from "react";
import {
  Badge,
  Box,
  Button,
  Grid,
  Heading,
  HStack,
  Icon,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";
import { FiArrowRight, FiBookOpen, FiCheckCircle, FiLayers, FiZap } from "react-icons/fi";

type DemoLandingProps = {
  onSelectDemo: (role: "student" | "tutor") => void;
};

const demoCards = [
  {
    title: "Submission assistant",
    description: "Preview a polished submit flow with AI readiness checks before review.",
    icon: FiZap,
  },
  {
    title: "Resource copilot",
    description: "Explore grouped course materials and ask grounded questions over internal resources.",
    icon: FiBookOpen,
  },
  {
    title: "Tutor workflow",
    description: "Open a review queue with draft feedback, rubric signals, and cleaner approvals.",
    icon: FiCheckCircle,
  },
];

const DemoLanding = ({ onSelectDemo }: DemoLandingProps) => {
  return (
    <Box minH="100vh" className="app-shell" px={{ base: 4, md: 8 }} py={{ base: 8, md: 14 }}>
      <Grid templateColumns={{ base: "1fr", xl: "1.15fr 0.85fr" }} gap={8} alignItems="stretch">
        <Box
          rounded="md"
          bg="app.rail"
          color="white"
          p={{ base: 8, md: 12 }}
          shadow="sm"
          position="relative"
          overflow="hidden"
        >
          <Box
            position="absolute"
            inset="auto -80px -80px auto"
            w="220px"
            h="220px"
            rounded="full"
            bg="brand.700"
          />
          <Badge bg="whiteAlpha.200" color="white" px={3} py={1} rounded="full" mb={4}>
            Academy Workspace
          </Badge>
          <Heading size="2xl" lineHeight="1.05" maxW="10ch">
            A cleaner course platform experience without the clutter
          </Heading>
          <Text mt={5} color="gray.300" maxW="2xl" fontSize="lg">
            This demo is styled more like a modern learning marketplace dashboard, but tuned for assignment delivery, tutor review, and internal resources instead of generic video browsing.
          </Text>

          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4} mt={10}>
            {demoCards.map((card) => (
              <Box key={card.title} rounded="sm" bg="app.railSurface" p={5} border="1px solid" borderColor="whiteAlpha.200">
                <Icon as={card.icon} boxSize={6} color="accent.200" mb={4} />
                <Text fontWeight="700" mb={2}>
                  {card.title}
                </Text>
                <Text color="gray.300" fontSize="sm">
                  {card.description}
                </Text>
              </Box>
            ))}
          </SimpleGrid>
        </Box>

        <VStack align="stretch" spacing={5}>
          <Box bg="app.surface" rounded="md" p={8} shadow="sm" border="1px solid" borderColor="app.border">
            <HStack mb={3} spacing={3}>
              <Icon as={FiLayers} color="brand.600" />
              <Text fontWeight="700">Choose a workspace</Text>
            </HStack>
            <Text color="app.muted" mb={6}>
              Pick the role you want to preview. You can exit demo mode at any time from the account menu.
            </Text>
            <VStack align="stretch" spacing={4}>
              <Button
                size="lg"
                justifyContent="space-between"
                rightIcon={<FiArrowRight />}
                bg="brand.600"
                color="white"
                _hover={{ bg: "brand.700" }}
                onClick={() => onSelectDemo("student")}
              >
                Open student demo
              </Button>
              <Button
                size="lg"
                justifyContent="space-between"
                rightIcon={<FiArrowRight />}
                variant="outline"
                colorScheme="brand"
                onClick={() => onSelectDemo("tutor")}
              >
                Open tutor demo
              </Button>
            </VStack>
          </Box>

          <Box bg="app.surface" rounded="md" p={8} shadow="sm" border="1px solid" borderColor="app.border">
            <Text fontWeight="700" mb={3}>
              Live account access
            </Text>
            <Text color="app.muted" mb={4}>
              If you want the real authenticated flows, the login and signup screens remain available.
            </Text>
            <HStack spacing={3}>
              <Button as="a" href="/login" variant="outline">
                Go to login
              </Button>
              <Button as="a" href="/signup" colorScheme="brand">
                Create account
              </Button>
            </HStack>
          </Box>
        </VStack>
      </Grid>
    </Box>
  );
};

export default DemoLanding;
