import React from "react";
import {
  Box,
  Flex,
  Text,
  Image,
  Link,
  VStack,
  HStack,
  Img,
} from "@chakra-ui/react";
// import { FaInstagram, FaReddit, FaFacebook, FaTwitter, FaYoutube } from "react-icons/fa";
import  insta from "../../assets/insta.png";
import face from "../../assets/face.png";
import yt from "../../assets/yt.png";
import m from "../../assets/m.png";
import twitter from "../../assets/Twitter.png";

const socialIcons = [insta, face, m, twitter, yt];

const Footer = () => {
  return (
    <Box className="footer-wrapper"
      width="100%"
      maxW="900px"  // You can reduce this to make it smaller (e.g., 900px)
      mx="auto"
      px={{ base: 4, md: 6 }}
      py={6}
      bg="gray.50">
      <Flex className="footer-container" justify="space-between" wrap="wrap">
        {/* Left: Logo and Social */}
        <VStack align="flex-start" spacing={4}>
          <Flex align="center" gap={1}>
            <Text className="footer-logo">Amica</Text>
            <Text className="footer-ai">AI</Text>
          </Flex>

          <HStack spacing={4} className="footer-icons">
            {socialIcons.map((icon, index) => (
    <Img
      key={index}
      src={icon}
      alt={`social-${index}`}
      style={{ width: "24px", height: "24px", cursor: "pointer" }}
    />
  ))}
          </HStack>


        </VStack>

        {/* Right: Links */}
        <VStack spacing={3}
          align={{ base: "center", md: "flex-end" }} // center on mobile, right on md+

          textAlign={{ base: "center", md: "right" }}>
          <Text fontWeight="bold" className="footer-heading">GET IN TOUCH</Text>
          <Link href="#" className="footer-link">Join our team</Link>
          <Link href="#" className="footer-link">Press</Link>
        </VStack>
      </Flex>

      <Text className="footer-disclaimer " mt={4}>
        <strong>Amica is Not for Emergencies—</strong>
        <p style={{ paddingTop: "10px", paddingBottom: "10px" }}> If you’re in crisis, please seek immediate help from a professional or call your local helpline.</p>
      </Text>

      <Flex justify="space-between" className="footer-bottom">
        <Text>© Slingshot AI 2025</Text>
        <HStack spacing={6}>
          <Link href="#">End User License Agreement</Link>
          <Link href="/privacy-policy" isExternal>
            Privacy Policy
          </Link>
        </HStack>
      </Flex>
    </Box>
  );
};

export default Footer;
