import React from "react";


// const aspectCards = [
//   {
//     title: "Physical Health",
//     desc: "PCOS/PCOD, Period Pain, Fertility, Pregnancy & Postpartum, Menopause",
//     image: "/src/assets/card.png",
//   },
//   {
//     title: "Body Image & Confidence",
//     desc: "Body Positivity, Eating Disorders,
//  Post-Pregnancy Body Changes",
//     image: "/src/assets/Bodyimage.png",
//   },
//   {
//     title: "Career & Workplace",
//     desc: "Work–Life Balance, Negotiation, Leadership, Return-to-Work",
//     image: "/src/assets/Careerimage.png",
//   },
//   {
//     title: "Relationships & Boundaries",
//     desc: "Dating, Marriage, Family Dynamics, Friendship, Setting Boundaries",
//     image: "/src/assets/Relationshipimage.png",
//   },
//   {
//     title: "Life Transitions",
//     desc: "College–to–Career, Motherhood, Divorce, Empty Nest, Retirement",
//     image: "/src/assets/Lifeimage.png",
//   },
//   {
//     title: "Mental Wellness",
//     desc: "Anxiety, Depression, Burnout, Imposter Syndrome, Perinatal Mood",
//     image: "/src/assets/Mentalimage.png",
//   },
// ];

// const AspectGrid = () => {
//   return (
//     <section className="aspect-section">
//       <h2 className="aspect-title">Amica Covers Every Aspect of Women’s Life</h2>
//       <p className="aspect-subtitle">
//         Comprehensive support across mind, body, career, relationships, and life transitions—
//         whenever you need it, wherever you are.
//       </p>

//       <div className="aspect-grid">
//         {aspectCards.map((card, index) => (
//           <div className={`aspect-card ${index === 0 ? "wide" : ""}`} key={index}>
//             <img src={card.image} alt={card.title} />
//             <div className="aspect-content">
//               <h4>{card.title}</h4>
//               <p>{card.desc}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default AspectGrid;

// import { Box, Text, Heading, SimpleGrid, Image, Flex } from "@chakra-ui/react";

// const aspectCards = [
//   {
//     title: "Physical Health",
//     desc: "PCOS/PCOD, Period Pain, Fertility, Pregnancy & Postpartum, Menopause",
//     image: "/src/assets/card.png",
//   },
//   {
//     title: "Body Image & Confidence",
//     desc: "Body Positivity, Eating Disorders, Post-Pregnancy Body Changes",
//     image: "/src/assets/Bodyimage.png",
//   },
//   {
//     title: "Career & Workplace",
//     desc: "Work–Life Balance, Negotiation, Leadership, Return-to-Work",
//     image: "/src/assets/Careerimage.png",
//   },
//   {
//     title: "Relationships & Boundaries",
//     desc: "Dating, Marriage, Family Dynamics, Friendship, Setting Boundaries",
//     image: "/src/assets/Relationshipimage.png",
//   },
//   {
//     title: "Life Transitions",
//     desc: "College–to–Career, Motherhood, Divorce, Empty Nest, Retirement",
//     image: "/src/assets/Lifeimage.png",
//   },
//   {
//     title: "Mental Wellness",
//     desc: "Anxiety, Depression, Burnout, Imposter Syndrome, Perinatal Mood",
//     image: "/src/assets/Mentalimage.png",
//   },
// ];

// const AspectGrid = () => {
//   return (
//     <Box className="aspect-section" px={14} py={10} textAlign="center">
//       <Heading as="h2" size="lg" mb={2}>
//         Amica Covers Every Aspect of Women’s Life
//       </Heading>
//       <Text maxW="700px" mx="auto" color="gray.600" mb={6}>
//         Comprehensive support across mind, body, career, relationships, and life transitions—
//         whenever you need it, wherever you are.
//       </Text>

//       {/* Row 1: One wide card */}
//       {/* <Flex
//         className="row-1"
//         justify="center"
//         align="center"
//         mb={6}
//         wrap="wrap"
//       >
//         <Flex
//           className="aspect-card wide"
//           bg="gray.50"
//           borderRadius="xl"
//           p={6}
//           maxW="1000px"
//           width="100%"
//           gap={8}
//           direction={["column", "row"]}
//           textAlign="right"
//         >
//           <Image
//             src={aspectCards[0].image}
//             alt={aspectCards[0].title}
//             objectFit="contain"
//             boxSize="400px" // ⬆ increased size
//           />
//           <Box>
//             <Text fontWeight="bold" fontSize="xl" mb={2}>
//               {aspectCards[0].title}
//             </Text>
//             <Text fontSize="md" color="gray.700">
//               {aspectCards[0].desc}
//             </Text>
//           </Box>
//         </Flex>
//       </Flex> */}
//       <Flex
//   className="row-1"
//   justify="center"
//   align="center"
//   mb={6}
//   wrap="wrap"
// >
//   <Flex
//     className="aspect-card wide"
//     bg="gray.50"
//     borderRadius="xl"
//     p={6}
//     maxW="1000px"
//     width="100%"
//     gap={0}
//     direction={["column", "row"]}
//     textAlign="right"
//   >
//     <Image
//       src={aspectCards[0].image}
//       alt={aspectCards[0].title}
//       objectFit="contain"
//       boxSize="400px"
//     />
//     <Box>
//       <Text fontWeight="bold" fontSize="xl" mb={2}>
//         {aspectCards[0].title}
//       </Text>
//       <Text fontSize="md" color="gray.700">
//         {aspectCards[0].desc}
//       </Text>
//     </Box>
//   </Flex>
// </Flex>


//       {/* Row 2: Two cards */}
//       <SimpleGrid
//         className="row-2"
//         columns={[1, 2]}
//         spacing={6}
//         mb={6}
//         px={[0, 10]}
//       >
//         {aspectCards.slice(1, 3).map((card, index) => (
//           <Flex
//             key={index}
//             className="aspect-card"
//             bg="gray.50"
//             borderRadius="xl"
//             p={6}
//             align="center"
//             gap={2}
//             direction={["column", "row-reverse"]}
//             textAlign="left"
//           >
//             <Image
//               src={card.image}
//               alt={card.title}
//               objectFit="contain"
//               boxSize="300px" // ⬆ increased size
//             />
//             <Box>
//               <Text fontWeight="bold" fontSize="lg" mb={2}>
//                 {card.title}
//               </Text>
//               <Text fontSize="sm" color="gray.700">
//                 {card.desc}
//               </Text>
//             </Box>
//           </Flex>
//         ))}
//       </SimpleGrid>

//       {/* Row 3: Three cards */}
//       <SimpleGrid
//         className="row-3"
//         columns={[1, 2, 3]}
//         spacing={6}
//         px={[0, 10]}
//       >
//         {aspectCards.slice(3).map((card, index) => (
//           <Flex
//             key={index}
//             className="aspect-card"
//             bg="gray.50"
//             borderRadius="xl"
//             p={6}
//             align="center"
//             gap={2}
//             direction="column" // 👈 changed this line
//       textAlign="center"
//           >
//             <Image
//               src={card.image}
//               alt={card.title}
//               objectFit="contain"
//               boxSize="180px" // ⬆ increased size

//             />
//             <Box>
//               <Text fontWeight="bold" fontSize="md" mb={1}>
//                 {card.title}
//               </Text>
//               <Text fontSize="sm" color="gray.700">
//                 {card.desc}
//               </Text>
//             </Box>
//           </Flex>
//         ))}
//       </SimpleGrid>
//     </Box>
//   );
// };

// export default AspectGrid;

// import { Box, Text, Heading, SimpleGrid, Image, Flex, Container } from "@chakra-ui/react";

// const aspectCards = [
//   {
//     title: "Physical Health",
//     desc: "PCOS/PCOD, Period Pain, Fertility, Pregnancy & Postpartum, Menopause",
//     image: "/src/assets/card.png",
//   },
//   {
//     title: "Body Image & Confidence",
//     desc: "Body Positivity, Eating Disorders, Post-Pregnancy Body Changes",
//     image: "/src/assets/Bodyimage.png",
//   },
//   {
//     title: "Career & Workplace",
//     desc: "Work–Life Balance, Negotiation, Leadership, Return-to-Work",
//     image: "/src/assets/Careerimage.png",
//   },
//   {
//     title: "Relationships & Boundaries",
//     desc: "Dating, Marriage, Family Dynamics, Friendship, Setting Boundaries",
//     image: "/src/assets/Relationshipimage.png",
//   },
//   {
//     title: "Life Transitions",
//     desc: "College–to–Career, Motherhood, Divorce, Empty Nest, Retirement",
//     image: "/src/assets/Lifeimage.png",
//   },
//   {
//     title: "Mental Wellness",
//     desc: "Anxiety, Depression, Burnout, Imposter Syndrome, Perinatal Mood",
//     image: "/src/assets/Mentalimage.png",
//   },
// ];

// const AspectGrid = () => {
//   return (
//     // <Box className="aspect-section" py={10}>
//     //   <Container maxW="5xl" px={4}>
//     //     <Heading as="h2" size="lg" mb={2} textAlign="center">
//     //       Amica Covers Every Aspect of Women’s Life
//     //     </Heading>
//     //     <Text maxW="700px" mx="auto" color="gray.600" mb={8} textAlign="center">
//     //       Comprehensive support across mind, body, career, relationships, and life transitions—whenever you need it, wherever you are.
//     //     </Text>
//     <Box className="aspect-section" py={10}>
//   <Container maxW="5xl" px={4}>
//     <Heading as="h2" mb={2} className="aspect-heading">
//       Amica Covers Every Aspect of Women’s Life
//     </Heading>

//     <Text className="aspect-subtext">
//       Comprehensive support across mind, body, career, relationships, and life transitions—whenever you need it, wherever you are.
//     </Text>


//         {/* Row 1: One wide card */}
//         {/* <Flex justify="center" align="center" mb={2}>
//           <Flex
//             className="aspect-card wide"
//             bg="gray.50"
//             borderRadius="xl"
//             p={6}
//             maxW="900px"

//             gap={4}
//             direction={[ "row"]}
//             textAlign="right"
//           >
//             <Image
//               src={aspectCards[0].image}
//               alt={aspectCards[0].title}
//               objectFit="contain"
//               boxSize="460px" // ⬆ Increased image size
//             />
//             <Box>
//               <Text fontWeight="bold" fontSize="xl" mb={2}>
//                 {aspectCards[0].title}
//               </Text>
//               <Text fontSize="md" color="gray.700">
//                 {aspectCards[0].desc}
//               </Text>
//             </Box>
//           </Flex>
//         </Flex> */}
//         <Flex justify="center" align="center">
//   <Flex
//     className="aspect-card wide"
//     bg="gray.50"
//     borderRadius="xl"
//     p={6}
//     maxW="900px"
//     w="100%"
//     direction={["column", "row"]}
//     align="center"
//     justify="space-between"
//     gap={6}
//   >
//     {/* Image on the left */}
//     <Image
//       src={aspectCards[0].image}
//       alt={aspectCards[0].title}
//       objectFit="contain"
//       boxSize={["200px", "300px", "380px"]}
//       maxW="100%"
//       borderRadius="xl"
//     />

//     {/* Text on the right */}
//     <Box flex="1" textAlign={["center", "left"]}>
//       <Text fontWeight="bold" fontSize={["lg", "2xl"]} mb={2}>
//         {aspectCards[0].title}
//       </Text>
//       <Text fontSize={["sm", "md"]} color="gray.700">
//         {aspectCards[0].desc}
//       </Text>
//     </Box>
//   </Flex>
// </Flex>


//         {/* Row 2: Two cards */}
//         {/* <SimpleGrid columns={[2, 2]} spacing={4} mb={2}>
//           {aspectCards.slice(1, 3).map((card, index) => (
//             <Flex
//               key={index}
//               className="aspect-card"
//               bg="gray.50"
//               borderRadius="xl"
//               p={6}
//               align="center"
//               gap={2}
//               direction={["column", "row-reverse"]}
//               textAlign="left"
//             >
//               <Image
//                 src={card.image}
//                 alt={card.title}
//                 objectFit="contain"
//                 boxSize="300px"
//               />
//               <Box>
//                 <Text fontWeight="bold" fontSize="lg" mb={2}>
//                   {card.title}
//                 </Text>
//                 <Text fontSize="sm" color="gray.700">
//                   {card.desc}
//                 </Text>
//               </Box>
//             </Flex>
//           ))}
//         </SimpleGrid> */}
//         <SimpleGrid columns={[2, 2]} spacing={4} mb={2}>
//   {aspectCards.slice(1, 3).map((card, index) => (
//     <Flex
//       key={index}
//       className="aspect-card"
//       bg="gray.50"
//       borderRadius="xl"
//       p={4}
//       align="center"
//       direction={["column", "row"]} // Mobile: column (image on top), Desktop: row (image on right)
//       textAlign={["center", "left"]}
//     >
//       {/* TEXT FIRST on desktop (left), below image on mobile */}
//       <Box flex="1" pr={[0, 4]} order={[2, 1]}>
//         <Text fontWeight="bold" fontSize="lg" mb={2}>
//           {card.title}
//         </Text>
//         <Text fontSize="sm" color="gray.700">
//           {card.desc}
//         </Text>
//       </Box>

//       {/* IMAGE: below text on mobile (order 1), right on desktop (order 2) */}
//       <Image
//         src={card.image}
//         alt={card.title}
//         objectFit="contain"
//         boxSize={["160px", "260px"]}
//         order={[1, 2]}
//       />
//     </Flex>
//   ))}
// </SimpleGrid>



//         {/* Row 3: Three cards */}
//         <SimpleGrid columns={[1, 2, 3]} spacing={4}>
//           {aspectCards.slice(3).map((card, index) => (
//             <Flex
//               key={index}
//               className="aspect-card"
//               bg="gray.50"
//               borderRadius="xl"
//               p={6}
//               align="center"
//               gap={2}
//               direction="column"
//               textAlign="center"
//             >
//               <Image
//                 src={card.image}
//                 alt={card.title}
//                 objectFit="contain"
//                 boxSize="160px"
//               />
//               <Box>
//                 <Text fontWeight="bold" fontSize="md" mb={1}>
//                   {card.title}
//                 </Text>
//                 <Text fontSize="sm" color="gray.700">
//                   {card.desc}
//                 </Text>
//               </Box>
//             </Flex>
//           ))}
//         </SimpleGrid>
//       </Container>
//     </Box>
//   );
// };

// export default AspectGrid;

// import { Box, Text, Heading, SimpleGrid, Image, Flex, Container } from "@chakra-ui/react";

// const aspectCards = [
//   {
//     title: "Physical Health",
//     desc: "PCOS/PCOD, Period Pain, Fertility, Pregnancy & Postpartum, Menopause",
//     image: "/src/assets/card.png",
//   },
//   {
//     title: "Body Image & Confidence",
//     desc: "Body Positivity, Eating Disorders, Post-Pregnancy Body Changes",
//     image: "/src/assets/Bodyimage.png",
//   },
//   {
//     title: "Career & Workplace",
//     desc: "Work–Life Balance, Negotiation, Leadership, Return-to-Work",
//     image: "/src/assets/Careerimage.png",
//   },
//   {
//     title: "Relationships & Boundaries",
//     desc: "Dating, Marriage, Family Dynamics, Friendship, Setting Boundaries",
//     image: "/src/assets/Relationshipimage.png",
//   },
//   {
//     title: "Life Transitions",
//     desc: "College–to–Career, Motherhood, Divorce, Empty Nest, Retirement",
//     image: "/src/assets/Lifeimage.png",
//   },
//   {
//     title: "Mental Wellness",
//     desc: "Anxiety, Depression, Burnout, Imposter Syndrome, Perinatal Mood",
//     image: "/src/assets/Mentalimage.png",
//   },
// ];

// const AspectGrid = () => {
//   return (
//     <Box py={10}>
//    <Container maxW="5xl" px={{ base: 4, md: 6 }}>
//         <Heading mb={2} textAlign="center" fontSize={{ base: "2xl", md: "3xl" }}>
//           Amica Covers Every Aspect of Women’s Life
//         </Heading>
//         <Text mb={0} textAlign="center" color="gray.600">
//           Comprehensive support across mind, body, career, relationships, and life transitions—whenever you need it, wherever you are.
//         </Text>

//         {/* Row 1: Wide Card - Image Left, Text Right */}
//         <Flex
//           direction={{ base: "column", md: "row" }}
//           align="center"
//           // bg="gray.50"
//           borderRadius="xl"
//           w="100%"
//           bg="#FCECEC"
//           mx="auto"
//           p={6}
//         >
//           <Image
//             src={aspectCards[0].image}
//             alt={aspectCards[0].title}
//             objectFit="contain"
//             boxSize={{ base: "200px", md: "580px" }}
//             maxW="800px"
//             borderRadius="xl"
//             mb={{ base: 4, md: 0 }}
//           />
//           <Box flex="1" pl={{ md: 6 }} textAlign={{ base: "center", md: "left" }}>
//             <Text fontWeight="bold" fontSize={{ base: "lg", md: "2xl" }} mb={2}>
//               {aspectCards[0].title}
//             </Text>
//             <Text fontSize={{ base: "sm", md: "md" }} color="gray.700">
//               {aspectCards[0].desc}
//             </Text>
//           </Box>
//         </Flex>

//         {/* Row 2: Two Cards - No spacing */}
//         <SimpleGrid columns={{ base: 1, md: 2 }} spacing={0} mt={0}>
//           {aspectCards.slice(1, 3).map((card, index) => (
//             <Flex
//               key={index}
//               bg="gray.50"
//               p={{ base: 4, md: 6 }}
//               direction={{ base: "column", md: "row-reverse" }}
//               align="center"
//               textAlign={{ base: "center", md: "left" }}
//             >
//               <Image
//                 src={card.image}
//                 alt={card.title}
//                 objectFit="contain"
//                 boxSize={{ base: "160px", md: "240px" }}
//               />
//               <Box flex="1" p={4}>
//                 <Text fontWeight="bold" fontSize={{ base: "md", md: "lg" }} mb={1}>
//                   {card.title}
//                 </Text>
//                 <Text fontSize={{ base: "sm", md: "md" }} color="gray.700">
//                   {card.desc}
//                 </Text>
//               </Box>
//             </Flex>
//           ))}
//         </SimpleGrid>

//         {/* Row 3: Three Cards - No spacing */}
//         <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={0} mt={0}>
//           {aspectCards.slice(3).map((card, index) => (
//             <Flex
//               key={index}
//               bg="gray.50"
//               p={4}
//               direction="column"
//               align="center"
//               textAlign="center"
//             >
//               <Image
//                 src={card.image}
//                 alt={card.title}
//                 objectFit="contain"
//                 boxSize="160px"
//                 mb={2}
//               />
//               <Box>
//                 <Text fontWeight="bold" fontSize="md" mb={1}>
//                   {card.title}
//                 </Text>
//                 <Text fontSize="sm" color="gray.700">
//                   {card.desc}
//                 </Text>
//               </Box>
//             </Flex>
//           ))}
//         </SimpleGrid>
//       </Container>
//     </Box>
//   );
// };

// export default AspectGrid;


import { Box, Flex, Grid, Heading, Image, Text, useBreakpointValue } from "@chakra-ui/react";

const benefits = [
  {
    id: 1,
    title: "Physical Health",
    description: "PCOS/PCOD, Period Pain, Fertility, Pregnancy & Postpartum, Menopause",
    image: "/src/assets/card.png",
    bg: "#F7EDEF",

  },
  {
    id: 2,
    title: "Body Image & Confidence",
    description: "Body Positivity, Eating Disorders, Post-Pregnancy Body Changes",
    image: "/src/assets/Bodyimage.png",
    bg: "#F7EDEF",
  },
  {
    id: 3,
    title: "Career & Workplace",
    description: "Work-Life Balance, Negotiation, Leadership, Return-to-Work",
    image: "/src/assets/Careerimage.png",
    bg: "#F7EDEF",
  },
  {
    id: 4,
    title: "Relationships & Boundaries",
    description: "Dating, Marriage, Family Dynamics, Friendship, Setting Boundaries",
    image: "/src/assets/Relationshipimage.png",
    bg: "#F7EDEF",
  },
  {
    id: 5,
    title: "Life Transitions",
    description: "College-to-Career, Motherhood, Divorce, Empty Nest, Retirement",
    image: "/src/assets/Lifeimage.png",
    bg: "#F7EDEF",
  },
  {
    id: 6,
    title: "Mental Wellness",
    description: "Anxiety, Depression, Burnout, Imposter Syndrome, Perinatal Mood",
    image: "/src/assets/Mentalimage.png",
    bg: "#F7EDEF",
  },
];

const AspectGrid = () => {
  const isMobile = useBreakpointValue({ base: true, md: false });

  return (
    <Box maxW="1000px" mx="auto" px={{ base: 4, md: 20 }} py={{ base: 8, md: 0 }} >
      <Heading fontSize={{ base: "2xl", md: "3xl" }}
        mb={4}
        fontWeight={500}
        fontFamily="'Font 1', sans-serif"
        fontStyle="medium"
        maxW="720px"
        mx="auto"
        lineHeight="24px"
        textAlign="center">
        Amica Covers Every Aspect of Women’s Life
      </Heading>
      {/* mb={6} textAlign="center" color="gray.600" fontSize={{ base: "sm", md: "md" }} */}
      <Text
        fontSize={{ base: "sm", md: "md" }}
        mb={6}
        color="gray.600"
        maxW="600px"
        mx="auto"
        fontFamily="'Font 1', sans-serif"
        fontWeight={500}
        fontStyle="medium"
        lineHeight="24px"
        letterSpacing="0"
        textAlign="center">
        Comprehensive support across mind, body, career, relationships, and life transitions—whenever you need it, wherever you are.
      </Text>

      {/* Row 1 - 1 Card */}
      <Flex
        direction={{ base: "column", md: "row" }}
        bg={benefits[0].bg}
        borderRadius="xl"

        mb={2}
        maxW="100%"
        //  border={"1px"} 
        align="center"
        height={"100%"}
      >
        <Image
          src={benefits[0].image}
          alt={benefits[0].title}

          objectFit="contain"
          mr={{ md: 6 }}
          mb={{ base: 4, md: 0 }}
          style={{ flexShrink: 0, width: "70%" }}
        />
        <Box w={{ base: "100%", md: "30%" }} >
          <Text fontWeight="semibold" fontSize="lg" mb={1} textColor={"#35302B"}>
            {benefits[0].title}
          </Text>
          <Text fontSize="sm" fontWeight="medium"  textColor={"#35302BBF"}>
            {benefits[0].description}
          </Text>
        </Box>
      </Flex>

      {/* Row 2 - 2 Cards */}
      <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={3} mb={6} >
        {benefits.slice(1, 3).map((item, index) => (
          <Flex
  key={index}
  direction="row"
  bg={item?.id === 3 ? "transparent" : "white"}
  borderRadius="xl"
  p={item?.id === 3 ? 0 : 4}
  align="center"
  position="relative"
  overflow="hidden"
  height="200px"
>
  {/* --- For ID === 3: background illustration with overlaid text --- */}
  {item?.id === 3 && (
    <>
      <Box
        position="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        bgImage={`url(${item.image})`}
        bgRepeat="no-repeat"
        bgSize="contain"
        bgPosition="right bottom"
        opacity={1}
      />
      <Box zIndex={1} pt={14} width={{ base: "100%", md: "60%" }} >
        <Text fontWeight="semibold" fontSize="md" mb={1} textColor={"#35302B"}>
          {item.title}
        </Text>
        <Text fontSize="sm" fontWeight="medium" textColor={"#35302BBF"}>
          {item.description}
        </Text>
      </Box>
    </>
  )}

  {/* --- For ID === 2: split text left and image right --- */}
  {item?.id === 2 && (
    <>
      <Box width="60%" pt={5}>
        <Text fontWeight="semibold" fontSize="md" mb={1} textColor={"#35302B"}>
          {item.title}
        </Text>
        <Text fontSize="sm" fontWeight="medium" textColor={"#35302BBF"}>
          {item.description}
        </Text>
      </Box>
      <Box width="40%" >
        <Image
          src={item.image}
          alt={item.title}
          width="100%"
          objectFit="contain"
        />
      </Box>
    </>
  )}

  {/* --- Default layout for other cards --- */}
  {item?.id !== 2 && item?.id !== 3 && (
    <>
      <Box width="100%">
        <Image
          src={item.image}
          alt={item.title}
          width="100%"
          objectFit="contain"
        />
      </Box>
      <Box mt={2}>
        <Text fontWeight="semibold" fontSize="md" mb={1} textColor={"#35302B"}>
          {item.title}
        </Text>
        <Text fontSize="sm"  fontWeight="medium"textColor={"#35302BBF"}>
          {item.description}
        </Text>
      </Box>
    </>
  )}
</Flex>


        ))}
      </Grid>

      {/* Row 3 - 3 Cards */}
      <Grid templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }} gap={4}>
        {benefits.slice(3).map((item, index) => (
          <Box key={index} bg={item.bg} borderRadius="xl" p={6} textAlign="left">
            <Image
              src={item.image}
              alt={item.title}
              //  boxSize={{ base: "80px", md: "200px" }}

              objectFit="contain"
              mb={`${item?.id == 4 ? "6" : item?.id == 5 ? "-2" : "2"}`}
              style={{ display: "block", marginLeft: "auto", marginRight: "auto", width: "80%" }}
            />
            <Box width={"100%"}>
              <Text fontWeight="semibold" fontSize="md" mb={1} textColor={"#35302B"}>
                {item.title}
              </Text>
              <Text fontSize="sm" fontWeight="medium" textColor={"#35302BBF"}>
                {item.description}
              </Text>
            </Box>
          </Box>
        ))}
      </Grid>
    </Box>
  );
};

export default AspectGrid;
