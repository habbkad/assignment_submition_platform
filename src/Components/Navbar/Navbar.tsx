import React, { ReactNode } from "react";
import {
  Avatar,
  Badge,
  Box,
  BoxProps,
  Drawer,
  DrawerContent,
  Flex,
  HStack,
  Icon,
  IconButton,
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
  FiHome,
  FiLogOut,
  FiMenu,
  FiPlusCircle,
  FiSettings,
  FiZap,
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
    <Box minH="100vh" className="app-shell">
      <SidebarContent display={{ base: "none", lg: "block" }} onClose={onClose} navigate={navigate} />
      <Drawer isOpen={isOpen} placement="left" onClose={onClose} size="full">
        <DrawerContent>
          <SidebarContent onClose={onClose} navigate={navigate} />
        </DrawerContent>
      </Drawer>
      <MobileNav onOpen={onOpen} isDemo={isDemo} onExitDemo={onExitDemo} />
      <Box ml={{ base: 0, lg: 80 }} px={{ base: 4, md: 6 }} py={{ base: 4, md: 6 }}>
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
      bg="rgba(10, 14, 26, 0.96)"
      backdropFilter="blur(18px)"
      color="white"
      borderRightWidth="1px"
      borderColor="whiteAlpha.200"
      w={{ base: "full", lg: 80 }}
      pos="fixed"
      h="full"
      px={5}
      py={6}
      {...rest}
    >
      <Flex align="center" justify="space-between" mb={8}>
        <Box>
          <Text fontSize="xs" letterSpacing="0.2em" color="accent.300" textTransform="uppercase">
            Student Workspace
          </Text>
          <Text fontSize="2xl" fontWeight="700">
            Atlas Learn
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
        mb={8}
        p={4}
        rounded="3xl"
        bgGradient="linear(to-br, rgba(0,201,177,0.94), rgba(17,24,39,0.98))"
        color="white"
        boxShadow="0 24px 50px rgba(0, 201, 177, 0.18)"
      >
        <HStack justify="space-between" align="start">
          <Box>
            <Badge bg="whiteAlpha.300" color="white" mb={2}>
              Course Workspace
            </Badge>
            <Text fontSize="lg" fontWeight="700">
              Learn, submit, and track feedback in one flow
            </Text>
            <Text fontSize="sm" color="whiteAlpha.900" mt={1}>
              Keep course modules, notes, assignments, and AI guidance connected instead of jumping between disconnected screens.
            </Text>
          </Box>
          <Icon as={FiZap} boxSize={5} />
        </HStack>
      </Box>

      <VStack spacing={2} align="stretch">
        {links.map((link) => {
          const active = location.pathname === link.location;

          return (
            <Flex
              key={link.name}
              align="center"
              gap={3}
              px={4}
              py={3}
              rounded="xl"
              cursor="pointer"
              bg={active ? "whiteAlpha.200" : "transparent"}
              color={active ? "white" : "gray.300"}
              _hover={{ bg: "whiteAlpha.100", color: "white", transform: "translateX(4px)" }}
              transition="all 0.18s ease"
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
      bg="rgba(10,14,26,0.82)"
      backdropFilter="blur(18px)"
      borderBottomWidth="1px"
      borderColor="whiteAlpha.100"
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
        <Text fontSize="xs" textTransform="uppercase" letterSpacing="0.18em" color="accent.300">
          Student Workspace
        </Text>
        <HStack spacing={3}>
          <Text fontWeight="700">Courses, modules, and assignments</Text>
          <Badge bg="whiteAlpha.200" color="white">
            Student
          </Badge>
        </HStack>
      </Box>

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
    </Flex>
  );
}
