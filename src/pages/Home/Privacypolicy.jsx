import React from 'react';
import { Box, Heading, Text, Stack, Container } from '@chakra-ui/react';

const PrivacyPolicyPage = () => {
  return (
    <Container maxW="6xl" py={{ base: 10, md: 20 }}>
      <Box textAlign="center" mb={10}>
        <Heading fontSize={{ base: "2xl", md: "4xl" }} fontWeight="bold">
          Privacy Policy
        </Heading>
        <Text fontSize={{ base: "sm", md: "md" }} color="gray.600" mt={4}>
          Your privacy is important to us. This Privacy Policy explains how we handle your data.
        </Text>
      </Box>

      <Stack spacing={8}>
        <Box>
          <Heading size="md" mb={2}>
            1. Information We Collect
          </Heading>
          <Text color="gray.700">
            We collect information you provide directly to us such as your name, email, and any content you submit.
          </Text>
        </Box>

        <Box>
          <Heading size="md" mb={2}>
            2. How We Use Your Information
          </Heading>
          <Text color="gray.700">
            We use your information to operate, maintain, and improve our services, communicate with you, and enhance your experience.
          </Text>
        </Box>

        <Box>
          <Heading size="md" mb={2}>
            3. Data Sharing and Disclosure
          </Heading>
          <Text color="gray.700">
            We do not sell your personal information. We may share it with trusted third-party service providers who help us operate our service.
          </Text>
        </Box>

        <Box>
          <Heading size="md" mb={2}>
            4. Data Security
          </Heading>
          <Text color="gray.700">
            We take security seriously and use reasonable measures to protect your data.
          </Text>
        </Box>

        <Box>
          <Heading size="md" mb={2}>
            5. Your Rights
          </Heading>
          <Text color="gray.700">
            You have the right to access, update, or delete your personal information. Contact us for any data-related requests.
          </Text>
        </Box>

        <Box>
          <Heading size="md" mb={2}>
            6. Changes to This Policy
          </Heading>
          <Text color="gray.700">
            We may update this Privacy Policy from time to time. We encourage you to review it periodically.
          </Text>
        </Box>

        <Box>
          <Heading size="md" mb={2}>
            7. Contact Us
          </Heading>
          <Text color="gray.700">
            If you have any questions about this Privacy Policy, please contact us at support@example.com.
          </Text>
        </Box>
      </Stack>
    </Container>
  );
};

export default PrivacyPolicyPage;
