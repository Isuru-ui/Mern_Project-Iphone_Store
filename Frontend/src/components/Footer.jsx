import {
    Box,
    Container,
    Stack,
    Text,
    Link,
    useColorModeValue,
    IconButton,
    HStack,
} from "@chakra-ui/react";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
    return (
        <Box
            bg={useColorModeValue("gray.100", "gray.900")}
            color={useColorModeValue("gray.700", "gray.200")}
            borderTop={"1px solid"}
            borderColor={useColorModeValue("gray.200", "gray.700")}
        >
            <Container
                as={Stack}
                maxW={"1140px"}
                py={4}
                direction={{ base: "column", md: "row" }}
                spacing={4}
                justify={{ base: "center", md: "space-between" }}
                align={{ base: "center", md: "center" }}
            >
                <Text fontSize={"sm"}>© {new Date().getFullYear()} Apple Iphone Store. All rights reserved</Text>

                <HStack spacing={4}>
                    <Link href="#" isExternal>
                        <IconButton
                            aria-label="GitHub"
                            icon={<FaGithub />}
                            size="sm"
                            variant="ghost"
                            _hover={{ bg: useColorModeValue("gray.200", "gray.700") }}
                        />
                    </Link>
                    <Link href="#" isExternal>
                        <IconButton
                            aria-label="Twitter"
                            icon={<FaTwitter />}
                            size="sm"
                            variant="ghost"
                            _hover={{ bg: useColorModeValue("gray.200", "gray.700") }}
                        />
                    </Link>
                    <Link href="#" isExternal>
                        <IconButton
                            aria-label="Instagram"
                            icon={<FaInstagram />}
                            size="sm"
                            variant="ghost"
                            _hover={{ bg: useColorModeValue("gray.200", "gray.700") }}
                        />
                    </Link>
                    <Link href="#" isExternal>
                        <IconButton
                            aria-label="LinkedIn"
                            icon={<FaLinkedin />}
                            size="sm"
                            variant="ghost"
                            _hover={{ bg: useColorModeValue("gray.200", "gray.700") }}
                        />
                    </Link>
                </HStack>
            </Container>
        </Box>
    );
};

export default Footer;
