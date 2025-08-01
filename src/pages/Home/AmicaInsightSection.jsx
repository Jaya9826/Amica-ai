

// import React from 'react';

// import micIcon from '../../assets/Frame 2.png';
// import MoodIcon from '../../assets/Mood.png';

// import plantImage from '../../assets/plant.png';

// const AmicaInsightSection = () => {
//   return (
//     <div className="amica-section">
//       <h2>You Talk. Amica Listens.</h2>
//       <p className="amica-description">
//         Amica connects the dots between your cycle, career, mood, and life stages—uncovering insights and next steps from your very first chat.
//       </p>

//       <div className="card-grid">
//         {/* Card 1 */}

//         <div className='card horizontal-card'>

//         <div className="card tall card1">
//           <p className="chat">Hey Amica!</p>
//           <p className="chat response">Great to meet you, how are you doing today?</p>
//         </div>

//         {/* Card 2 */}
//         <div className="card vertical-card">
//           <h4>Don’t Know Where to Start? Amica Does.</h4>
//           <p>Whether you’re juggling deadline stress, PCOS flareups, or life-stage shifts, Amica helps you find your entry point—guiding you with gentle prompts and tailored questions to kick off your journey.</p>
//         </div>
//         </div>


//         {/* Card 3 */}
//          <div className='card horizontal-card'>
//         <div className="card tall card3">
//           <p className="quote">“I'm realizing my period fatigue spikes when my workload peaks—Amica helped me connect the dots between my cycle and career pressures.”</p>
//         </div>

//         {/* Card 4 */}
//         <div className="card vertical-card">
//           <h4>Breakthrough Insights from Day One</h4>
//           <p>From your very first chat, Amica identifies patterns across mind, body, and life transitions—unlocking clear, actionable steps so you can move forward with confidence.</p>
//         </div>
//         </div>


//         {/* Card 5 */}

//         <div className="card vertical-card mic-card">
//           <img src={micIcon} alt="Mic" />
//           <div>
//             <h4>Talk or Text 24/7—Amica Listens</h4>
//             <p>Sometimes you need to speak out loud or send a quick message. Whether you voice your thoughts or type them, Amica is ready around the clock to offer private, non-judgmental support.</p>
//           </div>
//         </div>

//         {/* Card 6 */}
//         <div className="card vertical-card mood-card">
//           <img src={MoodIcon} alt="Mood" />
//           <div>
//             <h4>Amica Discovers Your Patterns</h4>
//             <p>Each conversation trains Amica to spot trends in your mood, cycle, stress levels, and changes. Receive weekly summaries that weave together your unique story.</p>
//           </div>
//         </div>

//         {/* Card 7 */}
//         <div className="card vertical-card plant-card">
//           <img src={plantImage} alt="Plant" />
//           <div>
//             <h4>Amica Takes You on a Journey</h4>
//             <p>Bring your own agenda or let Amica lead the way—there’s always a thoughtful next step waiting, designed specifically for her journey through every phase of life.</p>
//           </div>
//         </div>
//       </div>

//     </div>
//   );
// };

// export default AmicaInsightSection;

import { Box, Flex, Heading, Text, SimpleGrid, Image } from "@chakra-ui/react";
import { VStack, useBreakpointValue } from "@chakra-ui/react";

import hehe from '../../assets/Left1.png'
import hehe2 from '../../assets/Left2.png'

const topCards = [
  {
    title: "Hey Amica!",
    text: "Great to meet you, how are you doing today?",
    className: "card1",
  },
  {
    title: "Don’t Know Where to Start? Amica Does.",
    text: "Whether you’re juggling deadline stress, PCOS flareups, or life-stage shifts, Amica helps you find an entry point—guiding you with prompts and tailored questions to kick off your journey.",
    className: "card2",
  },
  {
    title: "New Insight",
    text: "“I’m realizing my period fatigue spikes within my workload peaks—Amica helped me connect the dots between my cycle and career pressures.”",
    className: "card3",
  },
  {
    title: "Breakthrough Insights from Day One",
    text: "From your very first chat, Amica identifies patterns across mind, body, and life transitions—unlocking clear, actionable steps so you can move forward with confidence.",
    className: "card4",
  },
];

const bottomCards = [
  {
    id:1,
    image: "/src/assets/frame.png",
    title: "Talk or Text 24/7—Amica Listens",
    text: "Sometimes you need to speak out loud or send a quick message. Whether you voice your thoughts or type them, Amica is ready around the clock to offer private, non-judgmental support.",
  },
  {
    id:2,
    image: "/src/assets/mood.png",
    title: "Amica Discovers Your Patterns",
    text: "Each conversation trains Amica to spot trends in your mood, cycle, stress levels, and career challenges. Receive weekly summaries that weave together your unique story—empowering you with deeper self-understanding.",
  },
  {
    id:3,
    image: "/src/assets/plant.png",
    title: "Amica Takes You on a Journey",
    text: "Bring your own agenda or let Amica lead the way—there’s always a thoughtful next step waiting, designed specifically for her journey through every phase of life.",
  },
];

const AmicaListens = () => {
  const isMobile = useBreakpointValue({ base: true, md: false });
  return (
    <Box className="amica-listens-wrapper"
      w="100%"
      maxW="1280px"
      px={{ base: 4, md: 8 }}
      py={10}
      mx="auto">
      <Heading className="amica-heading">You Talk. Amica Listens.</Heading>
      <Text className="amica-subtext">
        Amica connects the dots between your cycle, career, mood, and life
        stages—uncovering insights and next steps from your very first chat.
      </Text>
      {/* 
      <SimpleGrid columns={[1, 2, 3,4]} spacing={6} className="top-grid">
        {topCards.map((card, index) => (
          <Box className={`top-card ${card.className}`} key={index}>
            <Heading size="sm" mb={2}>{card.title}</Heading>
            <Text>{card.text}</Text>
          </Box>
        ))}
      </SimpleGrid> */}
      <Flex
        direction={{ base: "column", md: "row" }}
        justify="center"
        align="stretch"
        gap={4}
        p={0}
        bg="linear-gradient(to right, #fefefe, #f9f9f9)"
        width={"100"}

      >
        {/* Left Card */}
        <Flex
          direction={{ base: "column", md: "row" }}
          bg="white"
          borderRadius="xl"
          boxShadow="md"
          overflow="hidden"
          w={{ base: "100%", md: "40%" }}

          height="400px"
        >
          <Box bgImage={`url(${hehe})`} // your image path here
            bgSize="cover"
            bgPosition="center"
            bgRepeat="no-repeat" color="white" p={6} flex="1">

          </Box>
          <Box bg={"#FFF8F8"} p={6} flex="1" color={"#35302B"}>
            <Text fontWeight="bold" fontSize="lg" mb={2} textAlign="left">
              Don’t Know Where to Start? Amica Does.
            </Text>
            <Text color="gray.600" textAlign="left">
              Whether you’re juggling deadline stress, PCOS flareups, or life-stage shifts, Amica helps
              you find your entry point—guiding you with gentle prompts and tailored questions to kick off
              your journey.
            </Text>
          </Box>
        </Flex>

        {/* Right Card */}
        <Flex
          direction={{ base: "column", md: "row" }}
          bg="white"
          borderRadius="xl"
          boxShadow="md"
          // overflow="hidden"
          w={{ base: "100%", md: "60%" }}
          height="400px"
        >
          <Box
            bgImage={`url(${hehe2})`} // your image path here
            bgSize="cover"
            bgPosition="center"
            bgRepeat="no-repeat" color="white"
            w={{ base: "100%", md: "65%" }}
            h={{ base: "200px", md: "100%" }} 
          />
          
        
        <Box p={6} flex="1" color={"#35302B"}  w={{ base: "100%", md: "35%" }}  >
          <Text fontWeight="bold" fontSize="lg" mb={2} textAlign="left">
            Breakthrough Insights from Day One
          </Text>
          <Text color="gray.600" textAlign="left">
            From your very first chat, Amica identifies patterns across mind, body, and life
            transitions—unlocking clear, actionable steps so you can move forward with confidence.
          </Text>
        
        </Box>
      </Flex>
      
    </Flex>


      {/* <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={3} className="bottom-grid" mt={10}>
        {bottomCards.map((card, index) => (
          <Box className="bottom-card" key={index}>
            <img src={card.image} alt="illustration" className="bottom-image" />
            <Heading size="sm" mt={4} mb={2}>{card.title}</Heading>
            <Text>{card.text}</Text>
          </Box>
        ))}
      </SimpleGrid> */}
  <SimpleGrid
    // columns={{ base: 1, md: 3, lg: 3 }}
    // spacing={6}
    // mt={0}
    // px={{ base: 4, md: 8 }} 
    columns={{ base: 1, md: 3, lg: 3 }}
    spacingY={3}
    spacingX={3}  // Remove horizontal spacing between cards
    px={0}        // Remove side padding from the grid
    mt={0}
  >
    {bottomCards.map((card, index) => (
      <Box
        key={index}
        bg="white"
        boxShadow="md"
        overflow="hidden"
        
        display="flex"
        flexDirection="column"
        alignItems="center"
        textAlign="left"
        mt={"1rem"}
      >
        <Box width={"100%"}>
          <img
          src={card.image}
          alt="illustration"
          style={{ width: "100%", maxHeight: "250px", objectFit: "contain", borderTopLeftRadius:`${card?.id==3?"1rem": card?.id==2?"1rem":""}`, borderTopRightRadius: `${card?.id==1?"1rem": card?.id==2?"1rem":""}` }}

        />
        </Box>
       <Box p={4} flex="1"  width="100%"  borderTop="none">
         <Heading size="sm" mt={4} mb={2}  textAlign="left">
          {card.title}
        </Heading>
        <Text color="gray.600" textAlign="left" >{card.text}</Text>
      </Box>
      </Box>
    ))}
  </SimpleGrid>


    </Box >
  );
};

export default AmicaListens;
