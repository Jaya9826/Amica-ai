// import React, { useState } from "react";
// import {
//   Box,
//   Heading,
//   Text,
//   Button,
//   Collapse,
//   VStack,
//   HStack,
//   IconButton,
// } from "@chakra-ui/react";
// import { AddIcon, MinusIcon } from "@chakra-ui/icons";


// const faqs = [
//   "What makes Amica different from other AI coaches?",
//   "Can Amica address specific health conditions?",
//   "Is Amica for every life stage?",
//   "Is Amica a replacement for medical care?",
//   "How private is my data?",
//   "Who created Amica?",
// ];

// const FaqAndNotify = () => {
//   const [openIndex, setOpenIndex] = useState(null);

//   const toggleFAQ = (index) => {
//     setOpenIndex(openIndex === index ? null : index);
//   };

//   return (
//     <Box className="faq-section">
//       <Heading as="h2" size="lg" textAlign="center" mb={8}>
//         FAQs
//       </Heading>

//       <VStack spacing={4} align="stretch" className="faq-list">
//         {faqs.map((question, index) => (
//           <Box key={index} className="faq-item">
//             <HStack justify="space-between" align="center">
//               <Text className="faq-question" onClick={() => toggleFAQ(index)}>
//                 {question}
//               </Text>
//               <IconButton
//                 icon={openIndex === index ? <MinusIcon /> : <AddIcon />}
//                 size="sm"
//                 bg="#E47C7C"
//                  borderRadius="full"
//                 onClick={() => toggleFAQ(index)}
//                 aria-label="toggle"
//                 variant="ghost"
//               />
//             </HStack>
//             <Collapse in={openIndex === index}>
//               <Text className="faq-answer" mt={2}>
//                Amica is the only AI built end-to-end for women’s physical, mental, and professional wellbeing.

//               </Text>
//             </Collapse>
//           </Box>
//         ))}
//       </VStack>

//       <Box className="notify-box" mt={16} minH="300px" display="flex" alignItems="center" justifyContent="center">
//   <Box className="notify-content">
//     <Heading size="lg" mb={2}>
//       Talk to Amica Now
//     </Heading>
//     <Text mb={4} fontSize="md">
//       Ready to experience AI built for HER? Start your conversation in seconds.
//     </Text>
//     <Button colorScheme="blackAlpha" size="md">
//       Notify Me
//     </Button>
//   </Box>
// </Box>
//     </Box>
//   );
// };

// export default FaqAndNotify;

import React, { useState } from "react";
import {
  Box,
  Heading,
  Text,
  Button,
  Collapse,
  VStack,
  HStack,
  IconButton,
} from "@chakra-ui/react";
import { AddIcon, MinusIcon } from "@chakra-ui/icons";

// Updated FAQ array with question + answer
const faqs = [
  {
    question: "What makes Amica different from other AI coaches?",
    answer:
      "Amica is the only AI built end-to-end for women’s physical, mental, and professional wellbeing.",
  },
  {
    question: "Can Amica address specific health conditions?",
    answer:
      "Yes—PCOS, endometriosis, fertility, menopause and more, with guidance backed by clinical experts.",
  },
  {
    question: "Is Amica for every life stage?",
    answer:
      "Absolutely—from teens to retirees, Amica adapts to your current chapter.",
  },
  {
    question: "Is Amica a replacement for medical care?",
    answer:
      "No. Amica offers evidence-informed guidance and will suggest professional help when needed.",
  },
  {
    question: "How private is my data?",
    answer:
      "Completely. All conversations are encrypted and confidential.",
  },
  {
    question: "Who created Amica?",
    answer:
      "A diverse team of women’s health specialists, psychologists, engineers, and advocates.",
  },
];

const FaqAndNotify = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Box className="faq-section" px={{ base: 4, md: 8 }} py={10}>
      <Heading as="h2" size="lg" textAlign="center" mb={8}>
        FAQs
      </Heading>

      <VStack spacing={4} align="stretch" className="faq-list">
        {faqs.map((faq, index) => (
          <Box
            key={index}
            className="faq-item"
            p={4}
            borderWidth="1px"
            borderRadius="md"
            bg="gray.50"
          >
            <HStack justify="space-between" align="center">
              <Text
                className="faq-question"
                fontWeight="semibold"
                fontSize="md"
                onClick={() => toggleFAQ(index)}
                cursor="pointer"
              >
                {faq.question}
              </Text>
              <IconButton
                icon={openIndex === index ? <MinusIcon /> : <AddIcon />}
                size="sm"
                bg="#E47C7C"
                color="white"
                borderRadius="full"
                onClick={() => toggleFAQ(index)}
                aria-label="toggle"
                variant="ghost"
                _hover={{ bg: "#d66565" }}
              />
            </HStack>
            <Collapse in={openIndex === index}>
              <Text className="faq-answer" mt={3} fontSize="sm" color="gray.700">
                {faq.answer}
              </Text>
            </Collapse>
          </Box>
        ))}
      </VStack>

      {/* Notify Box */}
      <Box className="notify-box" mt={16} minH="300px" display="flex" alignItems="center" justifyContent="center">
 <Box className="notify-content">
     <Heading size="lg" mb={2}>
       Talk to Amica Now
     </Heading>
    <Text mb={4} fontSize="md">
       Ready to experience AI built for HER? Start your conversation in seconds.
    </Text>
    <Button colorScheme="blackAlpha" size="md">
      Notify Me
    </Button>
   </Box>
 </Box>
    </Box>
  );
};

export default FaqAndNotify;
