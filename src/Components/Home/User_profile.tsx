import React from "react";
import { Avatar, Badge, Box, HStack, Text, VStack } from "@chakra-ui/react";
import { useAppSelector } from "../../hooks/hook";

function UserProfile() {
  const { student } = useAppSelector((state) => state.student);

  return (
    <Box bg="app.surface" rounded="md" p={6} shadow="sm">
      <HStack align="start" spacing={4}>
        <Avatar size="xl" name={`${student.firstName} ${student.lastName}`} src={student.profileUrl} />
        <VStack align="start" spacing={2}>
          <Badge colorScheme="brand" px={3} py={1} rounded="full">
            Student profile
          </Badge>
          <Text fontSize="2xl" fontWeight="700" lineHeight="1.1">
            {student.firstName} {student.middleName} {student.lastName}
          </Text>
          <Text color="gray.500">Frontend track • Gen {student.gen || "2026"}</Text>
        </VStack>
      </HStack>
    </Box>
  );
}

export default UserProfile;
