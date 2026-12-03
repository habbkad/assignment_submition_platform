import {
  Box,
  Flex,
  Stat,
  StatLabel,
  StatNumber,
  useColorModeValue,
} from "@chakra-ui/react";
import { ReactNode } from "react";
import { useAppSelector } from "../../hooks/hook";
import { motion } from "framer-motion";

interface StatsCardProps {
  title: string;
  stat: string;
  icon: ReactNode;
  delay?: number;
}
function StatsCard(props: StatsCardProps) {
    const { student }: any = useAppSelector((state) => state.student);

  const { title, stat, icon, delay = 0 } = props;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay }}
      whileHover={{ y: -5 }}
    >
      <Stat
        px={{ base: 2, md: 4 }}
        py={"5"}
        shadow="sm"
        border={"1px solid"}
        borderColor={useColorModeValue("app.border", "app.border")}
        bg={useColorModeValue("app.surface", "app.surface")}
        rounded="md"
        transition="box-shadow 0.3s ease"
        _hover={{ boxShadow: "2xl" }}
      >
        <Flex justifyContent={"space-between"}>
          <Box pl={{ base: 2, md: 4 }}>
            <StatLabel fontWeight={"medium"} isTruncated color={useColorModeValue("gray.500", "gray.400")}>
              {title}
            </StatLabel>
            <StatNumber fontSize={"3xl"} fontWeight={"bold"} mt={2} color={useColorModeValue("gray.800", "white")}>
              {stat}
            </StatNumber>
          </Box>
          <Box
            my={"auto"}
            p={3}
            bg={useColorModeValue("brand.100", "brand.900")}
            color={useColorModeValue("brand.700", "brand.200")}
            rounded={"full"}
            alignContent={"center"}
          >
            {icon}
          </Box>
        </Flex>
      </Stat>
    </motion.div>
  );
}

export default StatsCard;
