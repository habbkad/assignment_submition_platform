import React from "react";
import { Badge, Button, HStack, Td, Tr } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

const AssignmentItem = ({ item }: { item: any }) => {
  const navigate = useNavigate();
  const readiness = item.github_link && item.demo_link ? "Review-ready" : "Needs evidence";

  return (
    <Tr _hover={{ bg: "gray.50" }}>
      <Td fontWeight="600">{item.topic || item.title || "Untitled submission"}</Td>
      <Td>{item.gen}</Td>
      <Td>{new Date(item.date).toLocaleDateString()}</Td>
      <Td>
        <Badge colorScheme={readiness === "Review-ready" ? "green" : "orange"}>
          {readiness}
        </Badge>
      </Td>
      <Td>
        <HStack>
          <Button size="sm" variant="outline" onClick={() => navigate(`/assignment/${item._id}`)}>
            Open review
          </Button>
        </HStack>
      </Td>
    </Tr>
  );
};

export default AssignmentItem;
