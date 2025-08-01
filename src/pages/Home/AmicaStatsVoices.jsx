// import React from "react";


// const stats = [
//   { value: "20K", label: "WOMEN SUPPORTED" },
//   { value: "94%", label: "REPORT FEELING UNDERSTOOD & EMPOWERED" },
//   { value: "60+", label: "WOMEN’S HEALTH & LIFE TOPICS COVERED" },
//   { value: "24/7", label: "ALWAYS AVAILABLE SUPPORT" },
// ];

// const testimonials = [
//   { date: "June 15, 2025", quote: `“When my PCOS diagnosis hit... self-care tips I could do immediately.”` },
//   { date: "June 22, 2025", quote: `“Instant mood-boosting prompts kept me from spiraling... thank you, Amica!”` },
//   { date: "July 1, 2025", quote: `“After my breakup... boundary-setting exercises. I feel whole again.”` },
//   { date: "July 8, 2025", quote: `“The self-esteem affirmations Amica suggested... even on bad days.”` },
//   { date: "July 18, 2025", quote: `“I used Amica’s networking prompts... new professional connections.”` },
//   { date: "June 20, 2025", quote: `“Amica’s career scripts helped me ask for a raise with confidence—and I got it.”` },
//   { date: "June 25, 2025", quote: `“Amica suggested a bedtime routine that finally works.”` },
//   { date: "July 3, 2025", quote: `“Short reminders from Amica helped me stick to fitness goals.”` },
//   { date: "July 10, 2025", quote: `“Amica helped me manage PCOD weight gain with sustainable swaps.”` },
//   { date: "July 12, 2025", quote: `“Amica explained endometriosis treatments that eased my pain.”` },
//   { date: "June 28, 2025", quote: `“Amica helped me cold-email a mentor—my secret career coach.”` },
//   { date: "July 5, 2025", quote: `“Amica demystified perimenopause and connected me to a specialist.”` },
//   { date: "July 13, 2025", quote: `“Guided breathing exercises helped during a work crisis.”` },
//   { date: "July 22, 2025", quote: `“Check-ins from Amica kept my postpartum anxiety in check.”` },
// ];

// const AmicaStatsVoices = () => {
//   return (
//     <section className="stats-section">
//       <h2 className="section-title">Amica in Numbers & Her Voices</h2>

//       <div className="stats-grid">
//         {stats.map((stat, index) => (
//           <div className="stat-card" key={index}>
//             <h3>{stat.value}</h3>
//             <p>{stat.label}</p>
//           </div>
//         ))}
//       </div>

//       <div className="testimonials-grid">
//         {testimonials.map((t, i) => (
//           <div className="testimonial-card" key={i}>
//             <span className="testimonial-date">{t.date}</span>
//             <p>{t.quote}</p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default AmicaStatsVoices;

// import { Box, Heading, SimpleGrid, Text, VStack } from "@chakra-ui/react";


// const topStats = [
//   { title: "20K", desc: "Women Supported" },
//   { title: "94%", desc: "Report Feeling Understood & Empowered" },
//   { title: "60+", desc: "Women's Health & Life Topics Covered" },
//   { title: "24/7", desc: "Always Available Support" },
// ];

// const testimonials = [
//   {
//     date: "June 18, 2025",
//     text: `"When my PCOS diagnosis at midnight, Amica explained my treatment options and offered self-care tips I could do immediately."`,
//   },
//   {
//     date: "June 20, 2025",
//     text: `"Amica’s career scripts helped me ask for a raise with confidence—and I got it."`,
//   },
//   {
//     date: "June 20, 2025",
//     text: `"Amica’s fertility tracker insights prepped me for my first REI appointment—now I feel empowered about my next steps."`,
//   },
//   {
//     date: "June 22, 2025",
//     text: `"Instant mood-boosting prompts kept me from spiraling during a panic attack—thank you, Amica!"`,
//   },
//   {
//     date: "June 25, 2025",
//     text: `"Amica uncovered a link between my irregular sleep and menstrual cramps and suggested a bedtime routine that finally works."`,
//   },
//   {
//     date: "June 28, 2025",
//     text: `"Amica helped me craft the perfect cold-email to a mentor—she’s my secret career weapon."`,
//   },
//   {
//     date: "July 1, 2025",
//     text: `"After my breakup, Amica guided me through boundary-setting exercises. I feel whole again."`,
//   },
//   {
//     date: "July 3, 2025",
//     text: `"Short, friendly reminders from Amica motivated me to get moving and actually stick to my fitness goals."`,
//   },
//   {
//     date: "July 5, 2025",
//     text: `"Amica demystified perimenopause symptoms, and connected me to a specialist when I needed one."`,
//   },
//   {
//     date: "July 8, 2025",
//     text: `"The self-esteem affirmations Amica suggested each morning have made me feel truly confident—even on bad days."`,
//   },
//   {
//     date: "July 10, 2025",
//     text: `"Amica’s nutrition tips helped me manage my PCOD-related weight gain with sustainable meal swaps."`,
//   },
//   {
//     date: "July 13, 2025",
//     text: `"Amica’s guided breathing exercises were exactly what I needed during a work crisis—instant calm."`,
//   },
//   {
//     date: "July 15, 2025",
//     text: `"I used Amica’s networking prompts at a conference. I actually made new professional connections I wouldn’t have otherwise."`,
//   },
//   {
//     date: "July 22, 2025",
//     text: `"Quick check-ins from Amica kept my postpartum anxiety in check when my partner was away."`,
//   },
// ];

// const AmicaStatsVoices = () => {
//   return (
//     <Box py={16} px={[4, 12]} className="amica-stats">
//       <Heading textAlign="center" size="lg" mb={4}>
//         Amica in Numbers & Her Voices
//       </Heading>

//       {/* Top Stats */}
//       <SimpleGrid columns={[2, 4]} spacing={6} mb={10}>
//         {topStats.map((stat, i) => (
//           <Box key={i} className="stat-card">
//             <Text fontSize="2xl" fontWeight="bold">
//               {stat.title}
//             </Text>
//             <Text fontSize="sm">{stat.desc}</Text>
//           </Box>
//         ))}
//       </SimpleGrid>

//       {/* Testimonial Grid */}
//       <SimpleGrid columns={[1, 2, 3]} spacing={4}>
//         {testimonials.map((item, idx) => (
//           <Box key={idx} className="testimonial-card">
//             <Text fontSize="xs" color="gray.600" mb={1}>
//               {item.date}
//             </Text>
//             <Text fontSize="sm">{item.text}</Text>
//           </Box>
//         ))}
//       </SimpleGrid>
//     </Box>
//   );
// };

// export default AmicaStatsVoices;

import { Box, Heading, SimpleGrid, Text, Container } from "@chakra-ui/react";


const topStats = [
  { title: "20K", subtitle: "WOMEN SUPPORTED" },
  { title: "94%", subtitle: "REPORT FEELING UNDERSTOOD & EMPOWERED" },
  { title: "60+", subtitle: "WOMEN’S HEALTH & LIFE TOPICS COVERED" },
  { title: "24/7", subtitle: "ALWAYS AVAILABLE SUPPORT" },
];

const testimonials = [
  {
    date: "June 18, 2025",
    text: `“When I my PCOS diagnosis at midnight, <span class='highlight'>Amica explained my treatment options </span> and offered self-care tips I could do immediately.”`,
  },
  {
    date: "June 18, 2025",
    text: `" <span class='highlight'>Amica’s career scripts </span> helped me ask for a raise with confidence—and I got it."`,
  },
  {
    date: "June 20, 2025",
    text: `"Amica’s fertility tracker insights prepped me for my first REI appointment—now I feel empowered <span class='highlight'>about my next steps.</span>"`
  },
  {
    date: "June 22, 2025",
    text: `“Instant mood-boosting prompts kept me from spiraling during a panic attack— <span class='highlight'>thank you, Amica! "</span>`,
  },
  {
    date: "June 25, 2025",
    text: `"Amica uncovered a link between my irregular sleep and menstrual cramps and <span class='highlight'>suggested a bedtime routine that finally works.” </span>`,
  },
  {
    date: "June 28, 2025",
    text: `"Amica helped me craft the perfect cold-email to a mentor— <span class='highlight'>she’s my secret career weapon."</span>`,
  },
  {
    date: "July 1, 2025",
    text: `“ <span class='highlight'>After my breakup, </span> Amica guided me through boundary-setting exercises. I feel whole again.”`,
  },
  {
    date: "July 3, 2025",
    text: `"Short, friendly reminders from Amica motivated me to get moving and actually stick to <span class='highlight'> my fitness goals.”</span>`,
  },
  {
    date: "July 5, 2025",
    text: `"<span class='highlight'>Amica demystified perimenopause symptoms,</span> and connected me to a specialist when I needed one.”
`,
  },
  {
    date: "July 8, 2025",
    text: `"The self-esteem affirmations Amica <span class='highlight'>suggested each morning have made me feel truly confident—even on bad days.” </span>`,
  },
  {
    date: "July 10, 2025",
    text: `"Amica’s nutrition tips helped me <span class='highlight'>manage my PCOD-related weight gain with sustainable meal swaps.”</span>
`,
  },
  {
    date: "July 13, 2025",
    text: ` <span class='highlight'>"Amica’s guided breathing exercises </span> were exactly what I needed during a work crisis—instant calm."`,
  },
  {
    date: "July 15, 2025",
    text: `“I used Amica’s networking prompts at a conference. <span class='highlight'>I actually made new professional connections I wouldn’t have otherwise.” </span>`,
  },
  {
    date: "July 18, 2025",
    text: `"Amica explained endometriosis treatments clearly and shared self-care routines that eased <span class='highlight'>my pain immediately.” </span>`,
  },
  {
    date: "July 22, 2025",
    text: `"Quick check-ins from Amica kept my postpartum anxiety in check when my <span class='highlight'>partner was away.”</span>
`,
  },
];

const AmicaStatsVoices = () => {
  return (
    <Box py={16} bg="#f9f9fc" className="amica-stats-wrapper">
      <Container maxW="6xl">
        <Heading textAlign="center" mb={10} size="lg">
          Amica in Numbers & Her Voices
        </Heading>

        {/* Top Stats */}
        <SimpleGrid columns={[2, 2, 4]} spacing={6} mb={12}>
          {topStats.map((stat, idx) => (
            <Box key={idx} className="top-stat-card">
              <Text className="stat-title">{stat.title}</Text>
              <Text className="stat-subtitle">{stat.subtitle}</Text>
            </Box>
          ))}
        </SimpleGrid>

        {/* Testimonials */}
        <SimpleGrid columns={[1, 2, 3]} spacing={6}>
          {testimonials.map((item, idx) => (
            <Box key={idx} className="testimonial-card">
              <Text fontSize="xs" mb={2} color="gray.600">
                {item.date}
              </Text>
              <Box
                fontSize="sm"
                className="testimonial-text"
                dangerouslySetInnerHTML={{ __html: item.text }}
              />
            </Box>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default AmicaStatsVoices;
