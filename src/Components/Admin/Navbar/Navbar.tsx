import React from "react";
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
  FiSettings,
  FiUploadCloud,
  FiZap,
} from "react-icons/fi";
import { IconType } from "react-icons";
import { useLocation, useNavigate } from "react-router-dom";
import TutorRoutes from "../../../router/Tutor_routes";
import { addUser } from "../../../Redux/UserSlice";
import { signOutUser, useAppDispatch, useAppSelector, useTutor } from "../../../hooks/hook";

type LinkItem = {
  name: string;
  icon: IconType;
  location: string;
  hint: string;
};

const links: LinkItem[] = [
  { name: "Dashboard", icon: FiHome, location: "/", hint: "Tutor overview" },
  { name: "Resources", icon: FiBookOpen, location: "/video-resources", hint: "Library and Q&A context" },
  { name: "Upload", icon: FiUploadCloud, location: "/upload-resources", hint: "Publish new learning content" },
  { name: "Reviews", icon: FiClipboard, location: "/new-assignments", hint: "Pending submissions and AI drafts" },
  { name: "Profile", icon: FiSettings, location: "/profile", hint: "Tutor account details" },
];

export default function TutorShell({
  isDemo = false,
  onExitDemo,
}: {
  isDemo?: boolean;
  onExitDemo?: () => void;
}) {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { user } = useAppSelector((state) => state.user);

  useTutor(user.id);

  return (
    <Box minH="100vh" className="app-shell">
      <SidebarContent display={{ base: "none", lg: "block" }} onClose={onClose} />
      <Drawer isOpen={isOpen} placement="left" onClose={onClose} size="full">
        <DrawerContent>
          <SidebarContent onClose={onClose} />
        </DrawerContent>
      </Drawer>
      <Topbar onOpen={onOpen} isDemo={isDemo} onExitDemo={onExitDemo} />
      <Box ml={{ base: 0, lg: 80 }} px={{ base: 4, md: 6 }} py={{ base: 4, md: 6 }}>
        <TutorRoutes />
      </Box>
    </Box>
  );
}

function SidebarContent({ onClose, ...rest }: BoxProps & { onClose: () => void }) {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <Box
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
            Tutor Workspace
          </Text>
          <Text fontSize="2xl" fontWeight="700">
            Atlas Teach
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
        bgGradient="linear(to-br, rgba(37,99,235,0.98), rgba(10,14,26,0.98))"
        color="white"
        boxShadow="0 24px 50px rgba(15, 23, 42, 0.34)"
      >
        <HStack justify="space-between" align="start">
          <Box>
            <Badge bg="whiteAlpha.300" color="white" mb={2}>
              Review Operations
            </Badge>
            <Text fontSize="lg" fontWeight="700">
              Manage course quality without losing context
            </Text>
            <Text fontSize="sm" color="whiteAlpha.900" mt={1}>
              Publish modular learning paths, review submissions, and use AI drafts only where they save real tutor time.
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

function Topbar({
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
  const { tutor } = useAppSelector((state) => state.student);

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
        variant="ghost"
        onClick={onOpen}
        aria-label="open menu"
        icon={<FiMenu />}
      />

      <Box>
        <Text fontSize="xs" textTransform="uppercase" letterSpacing="0.18em" color="accent.300">
          Tutor Workspace
        </Text>
        <HStack spacing={3}>
          <Text fontWeight="700">Courses, reviews, and publishing</Text>
          <Badge bg="whiteAlpha.200" color="white">
            Tutor
          </Badge>
        </HStack>
      </Box>

      <Menu>
        <MenuButton>
          <HStack spacing={3}>
            <Avatar size="sm" name={`${tutor.firstName} ${tutor.lastName}`} src={tutor.profileUrl} />
            <Box display={{ base: "none", md: "block" }}>
              <Text fontSize="sm" fontWeight="600">
                {tutor.firstName || "Tutor"}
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
