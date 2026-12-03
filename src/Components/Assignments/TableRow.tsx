import { Td, Tr, useColorModeValue, Badge } from "@chakra-ui/react";
import React from "react";
import { useNavigate } from "react-router-dom";

const TableRow = ({ item }: any) => {
  const hoverBg = useColorModeValue("app.elevated", "app.elevated");
  const navigate = useNavigate();
  return (
    <Tr
      onClick={(e) => {
        navigate(`${item._id}`);
      }}
      cursor="pointer"
      transition="all 0.2s"
      _hover={{ bg: hoverBg, transform: "scale(1.002)" }}
    >
      <Td fontWeight="medium">{item.topic || "Unknown Topic"}</Td>
      <Td>Week {item.week || "-"}</Td>
      <Td color="gray.500">
        {item.date ? new Date(item.date).toLocaleDateString() : "-"}
      </Td>
      <Td>
        {item.approved ? (
          <Badge colorScheme="green" px={2} py={1} rounded="md">Approved</Badge>
        ) : (
          <Badge colorScheme="orange" px={2} py={1} rounded="md">Pending</Badge>
        )}
      </Td>
    </Tr>
  );
};

export default TableRow;
