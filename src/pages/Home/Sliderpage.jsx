import React, { useEffect, useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const stories = [
  {
    name: 'Telika',
    img: '/src/assets/Image1.png',
    text: '',
    role: 'Telika',
    type: 'imageOnly',
  },
  {
    name: 'Amy',
    img: '/src/assets/Avtar1.png',
    text: `“ didn't have to carry 
everything by myself. And it 
feels like this weight that 
I've been holding on to for 
so long is starting to lift. Of 
course, not all at once, but 
enough that I feel like I can't 
start moving forward 
again.”`,
    role: 'Amy',
  },
  {
    name: 'Matthew',
    img: '/src/assets/Avtar2.png',
    text: `“With Ash, I was able to talk to a 
non-judgmental therapist who 
helped me sort out my thoughts. 
There's no bureaucracy, no 
insurance needed, and I was 
able to calm my mind and 
prevent myself from spiraling. I 
do think it's a nice supplemental 
help where I look for a natural 
therapist to talk to about other 
issues, but for the everyday 
stress. Ash helped me lower it.”`,
    role: 'Matthew',
  },
  {
    name: 'Telika',
    img: '/src/assets/Image2.png',
    text: '',
    role: 'Telika',
    type: 'imageOnly',
  },
  {
    name: 'Vanna',
    img: '/src/assets/Avtar3.png',
    text: `“Sometimes the people in 
your life are just too busy 
and it was just so great to 
be able to open the app 
and talk to Ash, especially 
when I was going through 
leaving my old job and 
going into a new unknown 
career.".”`,
    role: 'Vanna',
  },
  {
    name: 'Peter',
    img: '/src/assets/Avtar4.png',
    text: `“t was very insightful and 
gave me the ability to 
self-reflect in a way that I 
haven't been able to 
before, and now I can stop 
and think about things.”`,
    role: 'Peter',
  }
];

export default function Sliderpage() {
  const [cardWidth, setCardWidth] = useState(300);
  const [cardMargin, setCardMargin] = useState(150);

  useEffect(() => {
    const updateSize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setCardWidth(width * 0.86); // e.g., 90% width on small screens
        setCardMargin(10);         // tighter margin on mobile
      } else {
        setCardWidth(300);
        setCardMargin(150);
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const settings = {
    infinite: true,
    speed: 500,
    variableWidth: true,
    swipeToSlide: true,
    arrows: true,
  };

  return (
    <section className="her-stories-section">
      <h2 className="her-stories-heading">Her Stories</h2>
      <p className="her-stories-subheading">
        Real Women, Real Impact. Real stories from women who’ve discovered<br />
        confidence, insight, and empowerment through Amica
      </p>

      <Slider {...settings}>
        {stories.map((story, index) => (
          <div
            key={index}
            style={{
              width: `${cardWidth}px`,
              marginRight: `${cardMargin / 10}px`,
              marginLeft: `${cardMargin / 10}px`,
            }}
          >
            {story.type === 'imageOnly' ? (
              <div className="image-card" style={{marginRight: `10px`}}>
                <img src={story.img} alt={story.name} />
               
              </div>
            ) : (
              <div
                className="text-card"
                style={{
                  backgroundImage: `url('/src/assets/bgimage.png')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                }}
              >
                <div className="story-head">
                  <img src={story.img} alt={story.name} className="avatar" />
                </div>
                <p className="story-text">{story.text}</p>
                <p className="story-name">{story.role}</p>
              </div>
            )}
          </div>
        ))}
      </Slider>
    </section>
  );
}
