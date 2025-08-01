// import React from 'react';


// const Amicasection = () => {
//   return (
//     <div className="amica-section1">
//         <div className="section-heading">

//     <h2>Designed for Women, Built for Life</h2>
//     <p>
//       Amica was crafted with laser focus on women’s needs, through every phase—from adolescence to retirement.
//     </p>
//   </div>
//       {/* Row 1 */}
//       <div className="top-row">
//         <div className="text-content">
//           <h2>A Judgement-Free Space That Grows with You</h2>
//           <p>
//             Amica meets you at every stage—your studies, your hustle, family milestones, or big career moves—updating guidance to fit the realities of your day-to-day life. 
//             No matter your moment, Amica remembers your story and what matters to you, whether you’re managing health, making career moves, or navigating relationships. 
//             As your life shifts, Amica flexes with you—helping with the next deadline, the next life change, or the next day you’re not quite ready. Every chat is designed 
//             to move your story forward, with support that’s always private, respectful, and tailored for you.
//           </p>
//         </div>
//         <div className="image-content">
//           <img src="/src/assets/Object.png" alt="Illustration" />
//         </div>
//       </div>

//       {/* Row 2 */}
//       <div className="bottom-row">
//         <div className="info-card">
//           <img src="/src/assets/Clinical.png" alt="Clinical Data" />
//           <h4>Built on Clinical Data</h4>
//           <p>Trained on women’s health research, not just generic internet content.</p>
//         </div>

//         <div className="info-card">
//           <img src="/src/assets/Specialist.png" alt="Specialists" />
//           <h4>Guided by Specialists</h4>
//           <p>Informed by clinical psychologists, OB-GYNs, career coaches, and female leaders.</p>
//         </div>

//         <div className="info-card">
//           <img src="/src/assets/AI.png" alt="AI for You" />
//           <h4>Personalized AI for Your Journey</h4>
//           <p>Continuously adapts to your evolving story—delivering ever-more relevant support.</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Amicasection;

import React from "react";
import { Box, Flex, Image, Heading, Text, SimpleGrid } from "@chakra-ui/react";

const Amicasection = () => {
  return (
    <Box
      py={{ base: 10, md: 20 }}
      px={{ base: 4, md: 10 }}
      bg="white"
      maxW="1000px"
      mx="auto"
    >
      {/* Section Heading */}
      <Box textAlign="center" mb={12}
        fontFamily="'Font 1', sans-serif"
        fontWeight={500}
        fontStyle="normal"
        fontSize="20px"
        lineHeight="24px"
        letterSpacing="0"
        verticalAlign="middle">
        <Heading
          fontSize={{ base: "2xl", md: "3xl" }}
          mb={4}
          fontWeight={500}
          fontFamily="'Font 1', sans-serif"
          fontStyle="medium"
          maxW="720px"
          mx="auto"
          lineHeight="24px">
          Designed for Women, Built for Life
        </Heading>
        <Text
          fontSize={{ base: "sm", md: "md" }}
          color="gray.600"
          maxW="450px"
          mx="auto"
          fontFamily="'Font 1', sans-serif"
          fontWeight={500}
          fontStyle="medium"
          lineHeight="24px"
          letterSpacing="0">
          Amica was crafted with laser focus on women’s needs, through every phase—from adolescence to retirement.
        </Text>
      </Box>

      {/* Row 1: Image + Text */}
      <Flex
        direction={{ base: "column-reverse", md: "row" }}
        align="center"
        justify="space-between"
        gap={10}
        mb={16}
        backgroundColor={"#F7F7F7"}
      >
        <Box flex="1" maxW="500px" px={{ base: 4, md: 0 }}>
          <Heading fontSize={{ base: "xl", md: "2xl" }} mb={4}>
            A Judgement-Free Space That Grows with You
          </Heading>
          <Text fontSize={{ base: "sm", md: "md" }} color="gray.700" textAlign="left">
            Amica meets you at every stage—your studies, your hustle, family milestones, or big career moves—
            updating guidance to fit the realities of your day-to-day life. No matter your moment, Amica remembers
            your story and what matters to you, whether you’re managing health, making career moves, or navigating
            relationships. As your life shifts, Amica flexes with you—helping with the next deadline, the next life
            change, or the next day you’re not quite ready. Every chat is designed to move your story forward, with
            support that’s always private, respectful, and tailored for you.
          </Text>
        </Box>

        <Box flexShrink={0}>
          <Image
            src="/src/assets/Object.png"
            alt="Illustration"
            boxSize={{ base: "250px", md: "400px" }}
            objectFit="contain"
            mx="auto"
          />
        </Box>
      </Flex>

      {/* Row 2: Info Cards */}
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8}>
        {/* Card 1 */}
        <Box textAlign="center">
          <Image
            src="/src/assets/Clinical.png"
            alt="Clinical Data"
            w={{ base: "120px", md: "147px" }}
            h={{ base: "180px", md: "175px" }}
            objectFit="contain"
            mx="auto"
            mb={4}
          />
          <Heading size="md" mb={2}>
            Built on Clinical Data
          </Heading>
          <Text fontSize="sm" color="gray.600">
            Trained on women’s health research, not just generic internet content.
          </Text>
        </Box>

        {/* Card 2 */}
        <Box textAlign="center">
          <Image
            src="/src/assets/Specialist.png"
            alt="Specialists"
            w={{ base: "120px", md: "147px" }}
            h={{ base: "180px", md: "175px" }}
            objectFit="contain"
            mx="auto"
            mb={4}
          />
          <Heading size="md" mb={2}>
            Guided by Specialists
          </Heading>
          <Text fontSize="sm" color="gray.600">
            Informed by clinical psychologists, OB-GYNs, career coaches, and female leaders.
          </Text>
        </Box>

        {/* Card 3 */}
        <Box textAlign="center">
          <Image
            src="/src/assets/AI.png"
            alt="AI for You"
            w={{ base: "120px", md: "147px" }}
            h={{ base: "180px", md: "170px" }}
            objectFit="contain"
            mx="auto"
            mb={4}
          />
          <Heading size="md" mb={2}>
            Personalized AI for Your Journey
          </Heading>
          <Text fontSize="sm" color="gray.600">
            Continuously adapts to your evolving story—delivering ever-more relevant support.
          </Text>
        </Box>
      </SimpleGrid>
    </Box>
  );
};

export default Amicasection;
