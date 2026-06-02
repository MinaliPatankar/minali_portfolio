import React from 'react'
import { motion } from 'framer-motion'
import { SectionWrapper } from '../../hoc'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPalette } from '@fortawesome/free-solid-svg-icons'
import { faFilm } from '@fortawesome/free-solid-svg-icons'
import { faCubes } from '@fortawesome/free-solid-svg-icons'
import { faCube } from '@fortawesome/free-solid-svg-icons'
// import {  } from '@fortawesome/free-brands-svg-icons'
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';

const textVariant = (delay) => {
  return {
    hidden: {
      y: -50,
      opacity: 0,
    },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        duration: 1.25,
        delay: delay,
      },
    },
  };
};
const Experience = () => {
  return (
    <div id='experience'>
      <motion.div variants={textVariant()}>
        <p className='lg:text-[30px] sm:text-[26px] min-[380px]:20px text-[16px] text-[#ABB2BF] ubuntu m-0'>WHAT I HAVE DONE SO FAR...</p>
        <h2 className='lg:text-[80px] sm:text-[60px] min-[380px]:50px text-[40px] text-white ubuntu m-0'>Work Experience</h2>
      </motion.div>
      <VerticalTimeline>
         <VerticalTimelineElement
          className="vertical-timeline-element--work poppins "
          contentStyle={{ background: 'black', color: '#fff' }}
          contentArrowStyle={{ borderRight: '7px solid  black' }}
          date="February, 2026 - Present"
          iconStyle={{ background: '#282C33', color: 'white' }}
          icon={<FontAwesomeIcon icon={faCubes} />}
        >
          
          <h2 className="vertical-timeline-element-title text-[#B98ACDce]" style={{ color: "#B98ACDce" }}> Pixelgate Technologies, Delhi</h2>
          <h1 className="vertical-timeline-element-subtitle text-[#B98ACDce]" style={{ color: "#B98ACDce" }}>Video Editor</h1>
          <br/>
          <ul className='list-disc text-[#ABB2BF]' style={{ fontSize: '13px' }}>
            <li>Created high-quality AI-generated videos for brands such as Purenyx, Cloud 9, Nyne, and Cove E80 Ear Cleaner, developing complete scenes from scripts including avatars, environments, and visual storytelling using tools like HeyGen, Higgsfield, and Flow.</li>
            <li>Produced and edited end-to-end video content by generating AI-based human avatars, syncing scripted dialogues, and refining final outputs using VEED.io and Adobe Premiere Pro to deliver engaging brand-focused videos.</li>
          </ul>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          className="vertical-timeline-element--work poppins "
          contentStyle={{ background: 'black', color: '#fff' }}
          contentArrowStyle={{ borderRight: '7px solid  black' }}
          date="January, 2025 - February, 2026"
          iconStyle={{ background: '#282C33', color: 'white' }}
          icon={<FontAwesomeIcon icon={faCubes} />}
        >
          
          <h2 className="vertical-timeline-element-title text-[#B98ACDce]" style={{ color: "#B98ACDce" }}> Mushroom World Group, Bhopal</h2>
          <h1 className="vertical-timeline-element-subtitle text-[#B98ACDce]" style={{ color: "#B98ACDce" }}>3D Modeling and Texturing Artist</h1>
          <br/>
          <ul className='list-disc text-[#ABB2BF]' style={{ fontSize: '13px' }}>
            <li>Designed and textured 3D product models for MeethiGolee (a wellness supplement) and Algae Tree (India&apos;s first Algae Tree).</li>
            <li>Created high-quality product visuals and animations for digital marketing campaigns across brands including Dt. Pooman Sagar, Savi Wine, and MushroomEX.</li>
            <li>Developed video advertisements using motion graphics and product renderings to support product launches.</li>
            <li>Worked closely with the internal team to ensure creative direction aligned with brand goals and aesthetics.</li>
            <li>Contributed to visual storytelling and packaging concepts to enhance consumer engagement.</li>
          </ul>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          className="vertical-timeline-element--work poppins"
          contentStyle={{ background: 'black', color: '#fff' }}
          contentArrowStyle={{ borderRight: '7px solid  black' }}
          date="June, 2022 - September, 2024"
          iconStyle={{ background: '#282C33', color: 'white' }}
          icon={<FontAwesomeIcon icon={faCube} />}
        >
          <h2 className="text-[#B98ACDce]" style={{color:"#B98ACDce"}}>Techokarft Production, Pune</h2>
          <h1 className="text-[#B98ACDce]">3D Modeling and Texturing Artist</h1>
          <br/>
          <ul className='list-disc text-[#ABB2BF]' style={{ fontSize: '13px' }}>
            <li>Worked on daily tasks and projects in Maya, Blender, and Substance Painter software.</li>
            <li>Attended projects focused on hard-surface modeling and texturing.</li>
            <li>Worked for international clients including Safat Homes, Enersys, Hassyan Power Plant, and many other projects.</li>
            <li>Worked on projects focused on realistic 3D backgrounds.</li>
          </ul>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          className="vertical-timeline-element--work poppins"
          contentStyle={{ background: 'black', color: '#fff' }}
          contentArrowStyle={{ borderRight: '7px solid  black' }}
          date="October, 2021 - May, 2022"
          iconStyle={{ background: '#282C33', color: 'white' }}
          icon={<FontAwesomeIcon icon={faPalette} />}
        >
          <h2 className="vertical-timeline-element-subtitle text-[#B98ACDce]" style={{color:"#B98ACDce"}}>SKY TV(27X4 SATELLITE HINDI NEWS CHANNEL), Bhopal</h2>
          <h1 className="vertical-timeline-element-title text-[#B98ACDce]">Motion Graphics Video Editor</h1>
          
          <br/>
          <ul className='list-disc text-[#ABB2BF]' style={{ fontSize: '13px' }}>
            <li>Worked directly with the newsroom team to edit and update live news descriptions, ensuring accurate and timely visual storytelling.</li>
            <li>Designed the logo to reflect the channel’s bold identity and national tone, optimized for use in broadcast intros, promos, and digital platforms.</li>
            <li>Worked across a wide range of video templates, customizing motion graphics, transitions, and effects to deliver high-quality, polished video results for broadcast and digital use.</li>
            <li>Collaborated with the graphic design team to create custom animations, motion graphics, and visual assets for video projects and digital campaigns.</li>
          </ul>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          className="vertical-timeline-element--work poppins"
          contentStyle={{ background: 'black', color: '#fff' }}
          contentArrowStyle={{ borderRight: '7px solid  black' }}
          date="April, 2020 - September, 2021"
          iconStyle={{ background: '#282C33', color: 'white' }}
          icon={<FontAwesomeIcon icon={faFilm} />}
        >
          <h2 className="vertical-timeline-element-subtitle  text-[#B98ACDce]" style={{color:"#B98ACDce"}}>M.P BOARD SECONDARY EDUCATION, BHOPAL</h2>
          <h1 className="vertical-timeline-element-title  text-[#B98ACDce]">Senior Motion Graphics Video Editor</h1>
          
          <br/>
          <ul className='list-disc text-[#ABB2BF]' style={{ fontSize: '13px' }}>
            <li>Produced and edited video content that was broadcast on DD National (Doordarshan), maintaining high technical and creative standards for national television.</li>
            <li>Edited video content by adding relevant graphics, images, and visual elements to enhance storytelling and viewer engagement.</li>
            <li>Researched and sourced relevant learning materials to support lesson objectives and enhance student engagement.</li>
            <li>Edited educational videos by incorporating clear visual aids, animations, and engaging content to make complex chapters easy to understand for students.</li>
            <li>Designed graphic voice-over layouts, integrating visuals and audio elements to create cohesive and engaging multimedia presentations.</li>
            <li>Created eye-catching thumbnails for social media posts, ensuring visual consistency and alignment with brand identity.</li>
          </ul>
        </VerticalTimelineElement>
      </VerticalTimeline>
    </div>
  )
}

export default SectionWrapper(Experience, '#experience')
