// src/pages/Home/Navbar.jsx or src/components/Navbar.jsx

import {
  Box,
  Flex,
  Text,
  Button,
  HStack,
  IconButton,
  useDisclosure,
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  DrawerHeader,
  DrawerBody,
  VStack,
} from "@chakra-ui/react";
import { HamburgerIcon } from "@chakra-ui/icons";


const Navbar = ({ scrollToSlider,scrollToHome, scrollTpFeature }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <Box className="navbar-container">
      <Flex align="center" justify="space-between">
        {/* Logo */}
        <Text className="navbar-logo">Amica AI</Text>

        {/* Desktop Links */}
        <HStack spacing={8} display={{ base: "none", md: "flex" }}>
          <Text className="navbar-link" cursor="pointer" onClick={scrollToHome}>Home</Text>
          <Text className="navbar-link" cursor="pointer" onClick={scrollToSlider}>Her Stories</Text>
          <Text className="navbar-link" cursor="pointer" onClick={scrollTpFeature}>Features</Text>
        </HStack>

        {/* Desktop Button */}
        <Box display={{ base: "none", md: "block" }}>
          <Button className="notify-btn">Notify Me</Button>
        </Box>

        {/* Mobile Menu Button */}
        <IconButton
          aria-label="Open menu"
          icon={<HamburgerIcon />}
          variant="outline"
          display={{ base: "flex", md: "none" }}
          onClick={onOpen}
        />
      </Flex>

      {/* Mobile Drawer */}
      <Drawer isOpen={isOpen} placement="right" onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerHeader>Menu</DrawerHeader>
          <DrawerBody>
            <VStack spacing={4} align="flex-start">
              <Text onClick={onClose} className="navbar-link" cursor="pointer">Home</Text>
              <Text onClick={onClose} className="navbar-link" cursor="pointer">Her Stories</Text>
              <Text onClick={onClose} className="navbar-link" cursor="pointer">Features</Text>
              <Button
                mt={4}
                w="100%"
                onClick={onClose}
                className="notify-btn"
              >
                Notify Me
              </Button>
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
};

export default Navbar;
