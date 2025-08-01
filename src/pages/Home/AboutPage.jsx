// src/pages/Home.jsx
// import React from "react";
// import ContainerImage from '../../assets/Container.png'; // ✅ adjust path as needed
// import img1 from "../../assets/Image1.png"; // Add your own images
// import img2 from "../../assets/Image1.png";
// import img3 from "../../assets/Image1.png";
// import img4 from "../../assets/Image1.png";
// import img5 from "../../assets/Image1.png";
// const testimonials = [
//   {
//     name: "Telika",
//     text: "I didn’t have to carry everything by myself. And it feels like this weight that I’ve been holding on to for so long is starting to lift.",
//     image: img1,
//   },
//   {
//     name: "Amy",
//     text: "With Ash, I was able to talk to a non-judgmental therapist who helped me sort out my thoughts.",
//     image: img2,
//   },
//   {
//     name: "Matthew",
//     text: "Ash helped me lower my stress by helping me think of better ways to talk about it.",
//     image: img3,
//   },
//   {
//     name: "Vania",
//     text: "It was just so great to be able to open the app and talk to Ash, especially when I was going through tough changes.",
//     image: img4,
//   },
//   {
//     name: "Peter",
//     text: "It was very insightful and gave me the ability to self-reflect in a way that I haven’t been able to before.",
//     image: img5,
//   },
// ];


// const AboutPage = () => {
//   const settings = {
//     dots: false,
//     infinite: true,
//     speed: 600,
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 3500,
//     responsive: [
//       {
//         breakpoint: 1024,
//         settings: { slidesToShow: 2 },
//       },
//       {
//         breakpoint: 600,
//         settings: { slidesToShow: 1 },
//       },
//     ],
//   };
//   return (
//     <div>
//     <div className="hero-section"
//     style={{ backgroundImage: `url(${ContainerImage})` }} >
//       {/* <Navbar /> */}
//       <div className="hero-content">
//         <button className="intro-button">INTRODUCING AMICA →</button>
//         <h1>An AI That Understands Questions<br />& Life Stages</h1>
//         <p>
//           Amica is always on—day or night—ready to answer anything from anxiety
//           in college to menopause mood swings, career pivots to postpartum
//           self-care.
//         </p>
//         <button className="notify-button">Notify Me</button>
//       </div>
//     </div>
//      <section className="her-stories">
//       <h2>Her Stories</h2>
//       <p className="subtitle">
//         Real Women, Real Impact. Real stories from women who’ve discovered
//         confidence, insight, and empowerment through Amica
//       </p>
//       <Slider {...settings} className="stories-slider">
//         {testimonials.map((t, i) => (
//           <div key={i} className="story-card">
//             <img src={t.image} alt={t.name} className="story-image" />
//             <p className="story-text">"{t.text}"</p>
//             <p className="story-name">— {t.name}</p>
//           </div>
//         ))}
//       </Slider>
//     </section>
//     </div>
//   );
// };

// export default AboutPage;



// import React from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// import ContainerImage from "../../assets/Container.png";
// import img1 from "../../assets/Image1.png";
// import img2 from "../../assets/Image1.png";
// import img3 from "../../assets/Image1.png";
// import img4 from "../../assets/Image1.png";
// import img5 from "../../assets/Image1.png";

// // Single source of truth for image + text + name
// const testimonials = [
//   {
//     name: "Telika",
//     text: "I didn’t have to carry everything by myself. And it feels like this weight that I’ve been holding on to for so long is starting to lift.",
//     image: img1,
//   },
//   {
//     name: "Amy",
//     text: "With Ash, I was able to talk to a non-judgmental therapist who helped me sort out my thoughts.",
//     image: img2,
//   },
//   {
//     name: "Matthew",
//     text: "Ash helped me lower my stress by helping me think of better ways to talk about it.",
//     image: img3,
//   },
//   {
//     name: "Vania",
//     text: "It was just so great to be able to open the app and talk to Ash, especially when I was going through tough changes.",
//     image: img4,
//   },
//   {
//     name: "Peter",
//     text: "It was very insightful and gave me the ability to self-reflect in a way that I haven’t been able to before.",
//     image: img5,
//   },
// ];

// const AboutPage = () => {
//   const settings = {
//     dots: false,
//     infinite: true,
//     speed: 600,
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 3500,
//     arrows: true,
//     responsive: [
//       { breakpoint: 1024, settings: { slidesToShow: 2 } },
//       { breakpoint: 600, settings: { slidesToShow: 1 } },
//     ],
//   };

//   // Combine image and text into separate cards
//   const combinedSlides = testimonials.flatMap((t, i) => [
//     <div key={`img-${i}`} className="story-card image-card">
//       <img src={t.image} alt={t.name} className="story-image" />
//       <p className="story-name">{t.name}</p>
//     </div>,
//     <div key={`text-${i}`} className="story-card text-card">
//       <p className="story-text">"{t.text}"</p>
//       <p className="story-name">— {t.name}</p>
//     </div>,
//   ]);

//   return (
//     <div>
//       <div
//         className="hero-section"
//         style={{ backgroundImage: `url(${ContainerImage})` }}
//       >
//         <div className="hero-content">
//           <button className="intro-button">INTRODUCING AMICA →</button>
//           <h1>
//             An AI That Understands Questions
//             <br />
//             & Life Stages
//           </h1>
//           <p>
//             Amica is always on—day or night—ready to answer anything from
//             anxiety in college to menopause mood swings, career pivots to
//             postpartum self-care.
//           </p>
//           <button className="notify-button">Notify Me</button>
//         </div>
//       </div>

//       <section className="her-stories">
//         <h2>Her Stories</h2>
//         <p className="subtitle">
//           Real Women, Real Impact. Real stories from women who’ve discovered
//           confidence, insight, and empowerment through Amica
//         </p>

//         <Slider {...settings} className="stories-slider">
//           {combinedSlides}
//         </Slider>
//       </section>
//     </div>
//   );
// };

// export default AboutPage;

import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import ContainerImage from "../../assets/Container.png";
import img1 from "../../assets/Image1.png";
import img2 from "../../assets/Image1.png";
import img3 from "../../assets/Image1.png";
import img4 from "../../assets/Image1.png";
import img5 from "../../assets/Image1.png";
import textCardBg from "../../assets/bgimage.png";



// const testimonials = [
//   {
//     name: "Telika",
//     text: "I didn’t have to carry everything by myself. And it feels like this weight that I’ve been holding on to for so long is starting to lift.",
//     image: img1,
//   },
//   {
//     name: "Amy",
//     text: "With Ash, I was able to talk to a non-judgmental therapist who helped me sort out my thoughts.",
//     image: img2,
//   },
//   {
//     name: "Matthew",
//     text: "Ash helped me lower my stress by helping me think of better ways to talk about it.",
//     image: img3,
//   },
//   {
//     name: "Vania",
//     text: "It was just so great to be able to open the app and talk to Ash, especially when I was going through tough changes.",
//     image: img4,
//   },
//   {
//     name: "Peter",
//     text: "It was very insightful and gave me the ability to self-reflect in a way that I haven’t been able to before.",
//     image: img5,
//   },
// ];

const AboutPage = () => {
  // const settings = {
  //   dots: false,
  //   infinite: true,
  //   speed: 600,
  //   slidesToShow: 3,
  //   slidesToScroll: 1,
  //   autoplay: true,
  //   autoplaySpeed: 3500,
  //   arrows: true,
  //   responsive: [
  //     { breakpoint: 1024, settings: { slidesToShow: 2 } },
  //     { breakpoint: 600, settings: { slidesToShow: 1 } },
  //   ],
  // };

  
  // const combinedSlides = testimonials.flatMap((t, i) => [
  //   <div key={`img-${i}`} className="story-card image-card">
  //     <img src={t.image} alt={t.name} className="story-image" />
  //     <p className="story-name">{t.name}</p>
  //   </div>,
  //   <div
  //     key={`text-${i}`}
  //     className="story-card text-card"
  //     style={{ backgroundImage: `url(${textCardBg})` }}
  //   >
  //     <p className="story-text">"{t.text}"</p>
  //     <p className="story-name">— {t.name}</p>
  //   </div>,
  // ]);

  return (
    <div>
      <div
        className="hero-section"
        style={{ backgroundImage: `url(${ContainerImage})` }}
      >
        <div className="hero-content">
          <button className="intro-button">INTRODUCING AMICA →</button>
          <h1>
            An AI That Understands Questions
            <br /> & Life Stages
          </h1>
          <p>
            Amica is always on—day or night—ready to answer anything from
            anxiety in college to menopause mood swings, career pivots to
            postpartum self-care.
          </p>
          <button className="notify-button">Notify Me</button>
        </div>
      </div>

      {/* <section className="her-stories">
        <h2>Her Stories</h2>
        <p className="subtitle">
          Real Women, Real Impact. Real stories from women who’ve discovered
          confidence, insight, and empowerment through Amica
        </p>

        <Slider {...settings} className="stories-slider">
          {combinedSlides}
        </Slider>
      </section> */}
    </div>
  );
};

export default AboutPage;
