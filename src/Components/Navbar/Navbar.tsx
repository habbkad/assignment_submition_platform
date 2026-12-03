import React, { ReactNode } from "react";
import {
  Avatar,
  Badge,
  Box,
  BoxProps,
  Button,
  Drawer,
  DrawerContent,
  Flex,
  HStack,
  Icon,
  IconButton,
  Input,
  InputGroup,
  InputLeftElement,
  Menu,
  MenuButton,
  MenuDivider,
  MenuItem,
  MenuList,
  Text,
  useDisclosure,
  VStack,
} from "@chakra-ui/react";
import {
  FiBookOpen,
  FiChevronDown,
  FiClipboard,
  FiBell,
  FiHelpCircle,
  FiHome,
  FiLogOut,
  FiMenu,
  FiPlusCircle,
  FiSearch,
  FiSettings,
} from "react-icons/fi";
import { IconType } from "react-icons";
import { useLocation, useNavigate } from "react-router-dom";
import UserRoutes from "../../router/User_routes";
import { addUser } from "../../Redux/UserSlice";
import { addStudentAssignments } from "../../Redux/AssignmentsSlice";
import { signOutUser, useAppDispatch, useAppSelector, useStudent } from "../../hooks/hook";

type LinkItem = {
  name: string;
  icon: IconType;
  location: string;
  hint: string;
};

const links: LinkItem[] = [
  { name: "Dashboard", icon: FiHome, location: "/", hint: "Overview and progress" },
  { name: "Resources", icon: FiBookOpen, location: "/resources", hint: "Lessons and AI help" },
  { name: "Assignments", icon: FiClipboard, location: "/assignments", hint: "Submission history" },
  { name: "Submit Work", icon: FiPlusCircle, location: "/submit-assignment", hint: "Upload with AI checks" },
  { name: "Profile", icon: FiSettings, location: "/profile", hint: "Manage account details" },
];

export default function StudentShell({
  children,
  isDemo = false,
  onExitDemo,
}: {
  children?: ReactNode;
  isDemo?: boolean;
  onExitDemo?: () => void;
}) {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.user);

  useStudent(user.id);

  return (
    <Box minH="100vh" className="app-shell academic-shell">
      <SidebarContent display={{ base: "none", lg: "block" }} onClose={onClose} navigate={navigate} />
      <Drawer isOpen={isOpen} placement="left" onClose={onClose} size="full">
        <DrawerContent>
          <SidebarContent onClose={onClose} navigate={navigate} />
        </DrawerContent>
      </Drawer>
      <MobileNav onOpen={onOpen} isDemo={isDemo} onExitDemo={onExitDemo} />
      <Box ml={{ base: 0, lg: 64 }} px={{ base: 4, md: 8 }} py={{ base: 4, md: 6 }}>
        {children || <UserRoutes />}
      </Box>
    </Box>
  );
}

function SidebarContent({
  onClose,
  navigate,
  ...rest
}: BoxProps & { onClose: () => void; navigate: ReturnType<typeof useNavigate> }) {
  const location = useLocation();

  return (
    <Box
      transition="0.2s ease"
      bg="app.rail"
      color="white"
      borderRightWidth="1px"
      borderColor="whiteAlpha.300"
      w={{ base: "full", lg: 64 }}
      pos="fixed"
      h="full"
      px={5}
      py={6}
      {...rest}
    >
      <Flex align="center" justify="space-between" mb={8}>
        <Box>
          <Text fontSize="sm" color="gray.300">
            Student workspace
          </Text>
          <Text fontSize="2xl" fontWeight="700" letterSpacing="-0.04em">
            Coursework
          </Text>
        </Box>
        <IconButton
          aria-label="close navigation"
          icon={<FiMenu />}
          display={{ base: "inline-flex", lg: "none" }}
          onClick={onClose}
        />
      </Flex>

      <Box
        mb={7}
        p={4}
        rounded="md"
        bg="app.railSurface"
        color="white"
        borderLeft="3px solid"
        borderColor="accent.400"
      >
        <Text fontSize="sm" fontWeight="700">From class to review</Text>
        <VStack align="stretch" spacing={1} mt={3} color="gray.200" fontSize="sm">
          <Text>1&nbsp; Choose a course module</Text>
          <Text>2&nbsp; Submit your work</Text>
          <Text>3&nbsp; Read tutor feedback</Text>
        </VStack>
      </Box>

      <VStack spacing={2} align="stretch">
        {links.map((link) => {
          const active = location.pathname === link.location;

          return (
            <Flex
              key={link.name}
              as="button"
              type="button"
              aria-current={active ? "page" : undefined}
              align="center"
              gap={3}
              px={3}
              py={3}
              rounded="sm"
              borderLeft="3px solid"
              borderColor={active ? "accent.400" : "transparent"}
              textAlign="left"
              w="full"
              cursor="pointer"
              bg={active ? "app.railSurface" : "transparent"}
              color={active ? "white" : "gray.300"}
              _hover={{ bg: "app.railSurface", color: "white" }}
              _focusVisible={{ outline: "3px solid", outlineColor: "accent.300", outlineOffset: "2px" }}
              transition="background-color 0.15s ease, color 0.15s ease"
              onClick={() => navigate(link.location)}
            >
              <Icon as={link.icon} boxSize={5} />
              <Box>
                <Text fontWeight="600">{link.name}</Text>
                <Text fontSize="xs" color={active ? "whiteAlpha.900" : "gray.500"}>
                  {link.hint}
                </Text>
              </Box>
            </Flex>
          );
        })}
      </VStack>

      <Box mt="auto" pt={6}>
        <Button w="full" leftIcon={<FiPlusCircle />} mb={4} onClick={() => navigate("/submit-assignment")}>
          New submission
        </Button>
        <VStack align="stretch" spacing={2} color="gray.400">
          <HStack px={3} py={2}>
            <Icon as={FiHelpCircle} />
            <Text fontSize="sm">Help center</Text>
          </HStack>
          <HStack px={3} py={2} cursor="pointer" _hover={{ color: "white" }} onClick={() => navigate("/")}>
            <Icon as={FiLogOut} />
            <Text fontSize="sm">Workspace home</Text>
          </HStack>
        </VStack>
      </Box>
    </Box>
  );
}

function MobileNav({
  onOpen,
  isDemo = false,
  onExitDemo,
}: {
  onOpen: () => void;
  isDemo?: boolean;
  onExitDemo?: () => void;
}) {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { student } = useAppSelector((state) => state.student);

  return (
    <Flex
      px={{ base: 4, md: 6 }}
      height="20"
      alignItems="center"
      bg="app.rail"
      borderBottomWidth="1px"
      borderColor="whiteAlpha.300"
      justifyContent="space-between"
      position="sticky"
      top={0}
      zIndex={20}
      color="white"
    >
      <IconButton
        display={{ base: "inline-flex", lg: "none" }}
        onClick={onOpen}
        variant="ghost"
        aria-label="open menu"
        icon={<FiMenu />}
      />

      <Box>
        <Text fontSize="xs" color="gray.300">
          Student workspace
        </Text>
        <HStack spacing={3}>
          <Text fontWeight="700" letterSpacing="-0.03em">Coursework</Text>
          <Badge bg="app.railSurface" color="white">
            Student
          </Badge>
        </HStack>
      </Box>

      <InputGroup maxW={{ base: "220px", md: "360px" }} display={{ base: "none", md: "flex" }}>
        <InputLeftElement pointerEvents="none">
          <Icon as={FiSearch} color="gray.500" />
        </InputLeftElement>
        <Input placeholder="Search courses, modules..." bg="whiteAlpha.100" borderColor="whiteAlpha.200" color="white" _placeholder={{ color: "gray.500" }} />
      </InputGroup>

      <HStack spacing={3}>
        <IconButton aria-label="notifications" icon={<FiBell />} variant="ghost" color="white" />
        <Menu>
          <MenuButton>
            <HStack spacing={3}>
              <Avatar size="sm" name={`${student.firstName} ${student.lastName}`} src={student.profileUrl} />
              <Box display={{ base: "none", md: "block" }}>
                <Text fontSize="sm" fontWeight="600">
                  {student.firstName || "Student"}
                </Text>
              </Box>
              <Icon as={FiChevronDown} color="gray.300" />
            </HStack>
          </MenuButton>
          <MenuList>
            <MenuItem onClick={() => navigate("/profile")}>Profile</MenuItem>
            <MenuDivider />
            <MenuItem
              icon={<FiLogOut />}
              onClick={async () => {
                if (isDemo && onExitDemo) {
                  onExitDemo();
                  navigate("/");
                  return;
                }
                dispatch(addUser({ id: "", role: "", token: "" }));
                dispatch(addStudentAssignments([]));
                await signOutUser();
                navigate("/");
              }}
            >
              {isDemo ? "Exit demo" : "Sign out"}
            </MenuItem>
          </MenuList>
        </Menu>
      </HStack>
    </Flex>
  );
}
