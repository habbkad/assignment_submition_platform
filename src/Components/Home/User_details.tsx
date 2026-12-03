import React from "react";
import { Box, Grid, Text } from "@chakra-ui/react";
import { useAppSelector } from "../../hooks/hook";

const UserDetails = () => {
  const { student } = useAppSelector((state) => state.student);

  const details = [
    ["Email", student.email || "Not set"],
    ["Phone", student.phone || "Not set"],
    ["Index", student.indexNumber || "Not set"],
    ["Guardian", student.gardianEmail || "Not set"],
    ["Gender", student.gender || "Not set"],
    [
      "Birthday",
      student.dayOfBirth ? new Date(student.dayOfBirth).toLocaleDateString("en-US") : "Not set",
    ],
  ];

  return (
    <Box bg="app.surface" rounded="md" p={6} shadow="sm">
      <Text fontSize="xl" fontWeight="700" mb={5}>
        Personal details
      </Text>
      <Grid templateColumns="1fr" gap={4}>
        {details.map(([label, value]) => (
          <Box key={label} rounded="sm" bg="app.elevated" p={4}>
            <Text fontSize="sm" color="gray.500" mb={1}>
              {label}
            </Text>
            <Text fontWeight="600">{value}</Text>
          </Box>
        ))}
      </Grid>
    </Box>
  );
};

export default UserDetails;
