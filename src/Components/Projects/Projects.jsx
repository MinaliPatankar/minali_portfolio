import React from 'react'
import { SectionWrapper } from '../../hoc'
import { motion } from 'framer-motion'

import '@google/model-viewer';


//import dog from '../../assets/Projects/dog.glb'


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

const fadeIn = (direction, type, delay, duration) => {
  return {
    hidden: {
      x: direction === "left" ? 100 : direction === "right" ? -100 : 0,
      y: direction === "up" ? 100 : direction === "down" ? -100 : 0,
      opacity: 0,
    },
    show: {
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        type: type,
        delay: delay,
        duration: duration,
        ease: "easeOut",
      },
    },
  };
};


const Projects = () => {
  return (
    <div id='projects'>
      <div>
        <p className='lg:text-[30px] sm:text-[26px] min-[380px]:20px text-[16px] text-[#ABB2BF] ubuntu m-0'>MY WORK</p>
        <h2 className='lg:text-[80px] sm:text-[60px] min-[380px]:50px text-[40px] text-white ubuntu m-0'>Portfolio</h2>
      </div>
      <div variants={fadeIn("", "", 0.1, 1)}
        className='poppins text-[17px] text-[#ABB2BF] mt-3 leading-[30px]'>
        Following are the models I’ve created, highlighting my expertise in hard-surface modeling, texturing, rendering, and video editing for visual storytelling. I work with tools like Autodesk Maya, Substance Painter, ZBrush, Blender, Mudbox, and Photoshop, combined with advanced video-editing workflows, to transform ideas into compelling visuals — from concept and 3D creation to final edits and cinematic renders.
      </div>
      <div>
        <h2 className='lg:text-[50px] sm:text-[60px] min-[380px]:50px text-[40px] text-center text-[#B98ACDce] ubuntu m-0'>3D Models</h2>
      </div>
      <div className='flex flex-wrap gap-7 mt-10'>
        <div className="sm:w-[560px] w-full pink-green-gradient p-[1px] rounded-2xl shadow-xl shadow-black">
          <div className="p-5 w-full bg-[#ABB2BF] rounded-2xl">
            <div className="img-container relative w-full h-[320px] flex items-center justify-center">
              
              <model-viewer
                src="https://minalipatankar.github.io/3d-models/sofa1.glb"
                alt="project_image"
                camera-controls
                camera-orbit="0deg 75deg"
                style={{ width: "100%", height: "320px" }}
              />

            </div>
          </div>
        </div>

        <div className="sm:w-[560px] w-full pink-green-gradient p-[1px] rounded-2xl shadow-xl shadow-black">
          <div className="p-5 w-full bg-[#ABB2BF] rounded-2xl">
            <div className="img-container relative w-full h-[320px] flex items-center justify-center">
              <model-viewer 
                  src='https://minalipatankar.github.io/3d-models/tvshell.glb'
                  alt='project_image' 
                  camera-controls 
                  camera-orbit="0deg 75deg" 
                  style={{ width:'520px',height:'320px'}}
                  >
                </model-viewer>
              </div>
            </div>
          </div>
       
        <div className="sm:w-[560px] w-full pink-green-gradient p-[1px] rounded-2xl shadow-xl shadow-black">
          <div className="p-5 w-full bg-[#ABB2BF] rounded-2xl">
            <div className="img-container relative w-full h-[320px] flex items-center justify-center">
              <model-viewer 
                  src='https://minalipatankar.github.io/3d-models/chair1.glb'
                  alt='project_image' 
                  camera-controls 
                  camera-orbit="0deg 75deg" 
                  style={{ width:'520px',height:'320px'}}
                  >
                </model-viewer>
              </div>
            </div>
        </div>

        
        <div className="sm:w-[560px] w-full pink-green-gradient p-[1px] rounded-2xl shadow-xl shadow-black">
          <div className="p-5 w-full bg-[#ABB2BF] rounded-2xl">
            <div className="img-container relative w-full h-[320px] flex items-center justify-center">
              <model-viewer 
                  src='https://minalipatankar.github.io/3d-models/sofa2.glb'
                  alt='project_image' 
                  camera-controls 
                  camera-orbit="0deg 75deg" 
                  style={{ width:'520px',height:'320px'}}
                  >
                </model-viewer>
              </div>
            </div>
        </div>

        <div className="sm:w-[560px] w-full pink-green-gradient p-[1px] rounded-2xl shadow-xl shadow-black">
          <div className="p-5 w-full bg-[#ABB2BF] rounded-2xl">
            <div className="img-container relative w-full h-[320px] flex items-center justify-center">
             
              <model-viewer 
                  src='https://minalipatankar.github.io/3d-models/almirah.glb'
                  alt='project_image' 
                  camera-controls 
                  camera-orbit="0deg 75deg" 
                  style={{ width:'520px',height:'320px'}}
                  >
                </model-viewer>
              </div>
            </div>
        </div>

         <div className="sm:w-[560px] w-full pink-green-gradient p-[1px] rounded-2xl shadow-xl shadow-black">
          <div className="p-5 w-full bg-[#ABB2BF] rounded-2xl">
            <div className="img-container relative w-full h-[320px] flex items-center justify-center">
              <model-viewer 
                  src='https://minalipatankar.github.io/3d-models/chair2.glb'
                  alt='project_image' 
                  camera-controls 
                  camera-orbit="0deg 75deg" 
                  style={{ width:'520px',height:'320px'}}
                  >
                </model-viewer>
              </div>
            </div>
        </div>

         <div className="sm:w-[560px] w-full pink-green-gradient p-[1px] rounded-2xl shadow-xl shadow-black">
          <div className="p-5 w-full bg-[#ABB2BF] rounded-2xl">
            <div className="img-container relative w-full h-[320px] flex items-center justify-center">
              <model-viewer 
                  src='https://minalipatankar.github.io/3d-models/90038450.glb'
                  alt='project_image' 
                  camera-controls 
                  camera-orbit="180deg 75deg" 
                  style={{ width:'520px',height:'320px'}}
                  >
                </model-viewer>
              </div>
            </div>
          </div>

         <div className="sm:w-[560px] w-full pink-green-gradient p-[1px] rounded-2xl shadow-xl shadow-black">
          <div className="p-5 w-full bg-[#ABB2BF] rounded-2xl">
            <div className="img-container relative w-full h-[320px] flex items-center justify-center">
              <model-viewer 
                  src='https://minalipatankar.github.io/3d-models/rug.glb'
                  alt='project_image' 
                  camera-controls 
                  camera-orbit="0deg 75deg" 
                  style={{ width:'520px',height:'320px'}}
                  >
                </model-viewer>
              </div>
            </div>
          </div>
        
       
      </div>

      <div >
        <div className='mt-12'>
          <h2 className='lg:text-[50px] sm:text-[60px] min-[380px]:50px text-[40px] text-center text-[#B98ACDce] ubuntu m-0'>Video Editing</h2>
        </div>

        <div className='flex flex-wrap gap-24 mt-10'>
          <div className="sm:w-[320px] w-full pink-green-gradient p-[1px] rounded-2xl shadow-xl shadow-black">
          <div className="p-5 w-full bg-[#ABB2BF] rounded-2xl">
            <div className="img-container relative w-full h-[500px] flex items-center justify-center">
              <video
                  src="https://ik.imagekit.io/wsxq44qpj/weight_loss.mp4?updatedAt=1766384825709"
                  className="w-full h-full rounded-xl object-contain"
                  autoPlay
                  loop
                  muted
                  playsInline

                  onMouseEnter={(e) => (e.currentTarget.controls = true)}
                  onMouseLeave={(e) => (e.currentTarget.controls = false)}
                />
              </div>
            </div>
          </div>
          <div className="sm:w-[320px] w-full pink-green-gradient p-[1px] rounded-2xl shadow-xl shadow-black">
          <div className="p-5 w-full bg-[#ABB2BF] rounded-2xl">
            <div className="img-container relative w-full h-[500px] flex items-center justify-center">
              <video
                  src="https://ik.imagekit.io/wsxq44qpj/shilajit.mp4?tr=orig"
                  className="w-full h-full rounded-xl object-contain"
                  autoPlay
                  loop
                  muted
                  playsInline

                  onMouseEnter={(e) => (e.currentTarget.controls = true)}
                  onMouseLeave={(e) => (e.currentTarget.controls = false)}
                />
              </div>
            </div>
          </div>
          <div className="sm:w-[320px] w-full pink-green-gradient p-[1px] rounded-2xl shadow-xl shadow-black">
          <div className="p-5 w-full bg-[#ABB2BF] rounded-2xl">
            <div className="img-container relative w-full h-[500px] flex items-center justify-center">
              <video
                  src="https://ik.imagekit.io/wsxq44qpj/meethi_goli.mp4"
                  className="w-full h-full rounded-xl object-contain"
                  autoPlay
                  loop
                  muted
                  playsInline

                  onMouseEnter={(e) => (e.currentTarget.controls = true)}
                  onMouseLeave={(e) => (e.currentTarget.controls = false)}
                />
              </div>
            </div>
          </div>
          <div className="sm:w-[320px] w-full pink-green-gradient p-[1px] rounded-2xl shadow-xl shadow-black">
          <div className="p-5 w-full bg-[#ABB2BF] rounded-2xl">
            <div className="img-container relative w-full h-[500px] flex items-center justify-center">
              <video
                  src="https://ik.imagekit.io/wsxq44qpj/sahi_bola.mp4?updatedAt=1766385508920"
                  className="w-full h-full rounded-xl object-contain"
                  autoPlay
                  loop
                  muted
                  playsInline

                  onMouseEnter={(e) => (e.currentTarget.controls = true)}
                  onMouseLeave={(e) => (e.currentTarget.controls = false)}
                />
              </div>
            </div>
          </div>

           <div className="sm:w-[320px] w-full pink-green-gradient p-[1px] rounded-2xl shadow-xl shadow-black">
          <div className="p-5 w-full bg-[#ABB2BF] rounded-2xl">
            <div className="img-container relative w-full h-[500px] flex items-center justify-center">
              <video
                  src="https://ik.imagekit.io/wsxq44qpj/urinary.mp4"
                  className="w-full h-full rounded-xl object-contain"
                  autoPlay
                  loop
                  muted
                  playsInline

                  onMouseEnter={(e) => (e.currentTarget.controls = true)}
                  onMouseLeave={(e) => (e.currentTarget.controls = false)}
                />
              </div>
            </div>
          </div>

           <div className="sm:w-[320px] w-full pink-green-gradient p-[1px] rounded-2xl shadow-xl shadow-black">
          <div className="p-5 w-full bg-[#ABB2BF] rounded-2xl">
            <div className="img-container relative w-full h-[500px] flex items-center justify-center">
              <video
                  src="https://ik.imagekit.io/wsxq44qpj/anxiety.mp4"
                  className="w-full h-full rounded-xl object-contain"
                  autoPlay
                  loop
                  muted
                  playsInline

                  onMouseEnter={(e) => (e.currentTarget.controls = true)}
                  onMouseLeave={(e) => (e.currentTarget.controls = false)}
                />
              </div>
            </div>
          </div>
        </div>
         
      </div>

     
      <div >
        <div className='mt-12'>
          <h2 className='lg:text-[50px] sm:text-[60px] min-[380px]:50px text-[40px] text-center text-[#B98ACDce] ubuntu m-0'>AI Videos</h2>
        </div>

        <div className='flex flex-wrap gap-24 mt-10'>
          <div className="sm:w-[320px] w-full pink-green-gradient p-[1px] rounded-2xl shadow-xl shadow-black">
          <div className="p-5 w-full bg-[#ABB2BF] rounded-2xl">
            <div className="img-container relative w-full h-[500px] flex items-center justify-center">
              <video
                  src="https://ik.imagekit.io/wsxq44qpj/Home-Essentials-Video%2014_V1.mp4?updatedAt=1783919387855"
                  className="w-full h-full rounded-xl object-contain"
                  autoPlay
                  loop
                  muted
                  playsInline

                  onMouseEnter={(e) => (e.currentTarget.controls = true)}
                  onMouseLeave={(e) => (e.currentTarget.controls = false)}
                />
              </div>
            </div>
          </div>
          <div className="sm:w-[320px] w-full pink-green-gradient p-[1px] rounded-2xl shadow-xl shadow-black">
          <div className="p-5 w-full bg-[#ABB2BF] rounded-2xl">
            <div className="img-container relative w-full h-[500px] flex items-center justify-center">
              <video
                  src="https://ik.imagekit.io/wsxq44qpj/DSA-JA-3.mp4"
                  className="w-full h-full rounded-xl object-contain"
                  autoPlay
                  loop
                  muted
                  playsInline

                  onMouseEnter={(e) => (e.currentTarget.controls = true)}
                  onMouseLeave={(e) => (e.currentTarget.controls = false)}
                />
              </div>
            </div>
          </div>
          <div className="sm:w-[320px] w-full pink-green-gradient p-[1px] rounded-2xl shadow-xl shadow-black">
          <div className="p-5 w-full bg-[#ABB2BF] rounded-2xl">
            <div className="img-container relative w-full h-[500px] flex items-center justify-center">
              <video
                  src="https://ik.imagekit.io/wsxq44qpj/JAV-IP-5-A.mp4"
                  className="w-full h-full rounded-xl object-contain"
                  autoPlay
                  loop
                  muted
                  playsInline

                  onMouseEnter={(e) => (e.currentTarget.controls = true)}
                  onMouseLeave={(e) => (e.currentTarget.controls = false)}
                />
              </div>
            </div>
          </div>
          <div className="sm:w-[320px] w-full pink-green-gradient p-[1px] rounded-2xl shadow-xl shadow-black">
          <div className="p-5 w-full bg-[#ABB2BF] rounded-2xl">
            <div className="img-container relative w-full h-[500px] flex items-center justify-center">
              <video
                  src="https://ik.imagekit.io/wsxq44qpj/CP-SCRIPT-206-4.mp4?updatedAt=1783919403395"
                  className="w-full h-full rounded-xl object-contain"
                  autoPlay
                  loop
                  muted
                  playsInline

                  onMouseEnter={(e) => (e.currentTarget.controls = true)}
                  onMouseLeave={(e) => (e.currentTarget.controls = false)}
                />
              </div>
            </div>
          </div>

           <div className="sm:w-[320px] w-full pink-green-gradient p-[1px] rounded-2xl shadow-xl shadow-black">
          <div className="p-5 w-full bg-[#ABB2BF] rounded-2xl">
            <div className="img-container relative w-full h-[500px] flex items-center justify-center">
              <video
                  src="https://ik.imagekit.io/wsxq44qpj/CP-SCRIPT-206-5.mp4"
                  className="w-full h-full rounded-xl object-contain"
                  autoPlay
                  loop
                  muted
                  playsInline

                  onMouseEnter={(e) => (e.currentTarget.controls = true)}
                  onMouseLeave={(e) => (e.currentTarget.controls = false)}
                />
              </div>
            </div>
          </div>

           <div className="sm:w-[320px] w-full pink-green-gradient p-[1px] rounded-2xl shadow-xl shadow-black">
          <div className="p-5 w-full bg-[#ABB2BF] rounded-2xl">
            <div className="img-container relative w-full h-[500px] flex items-center justify-center">
              <video
                  src="https://ik.imagekit.io/wsxq44qpj/PN-MG-C-5.mp4?updatedAt=1783919392819"
                  className="w-full h-full rounded-xl object-contain"
                  autoPlay
                  loop
                  muted
                  playsInline

                  onMouseEnter={(e) => (e.currentTarget.controls = true)}
                  onMouseLeave={(e) => (e.currentTarget.controls = false)}
                />
              </div>
            </div>
          </div>
        </div>
         
      </div>

            {/* Motion Graphics Section */}
      <div>
        <div className='mt-12'>
          <h2 className='lg:text-[50px] sm:text-[60px] min-[380px]:50px text-[40px] text-center text-[#B98ACDce] ubuntu m-0'>
            Motion Graphics
          </h2>
        </div>

        <div className='flex flex-wrap gap-24 mt-10'>

          {[
            "https://ik.imagekit.io/wsxq44qpj/Meethi_Golee.mp4",
            "https://ik.imagekit.io/wsxq44qpj/FOX.mp4",
            "https://ik.imagekit.io/wsxq44qpj/REPEAT.mp4",
            "https://ik.imagekit.io/wsxq44qpj/TEA%20COFFE%20B.mp4",
            "https://ik.imagekit.io/wsxq44qpj/snapgram.io_gy33mlioek5g.mp4",
            "https://ik.imagekit.io/wsxq44qpj/snapgram.io_dp8dm8negzq0.mp4"
          ].map((video, index) => (
            <div
              key={index}
              className="sm:w-[320px] w-full pink-green-gradient p-[1px] rounded-2xl shadow-xl shadow-black"
            >
              <div className="p-5 w-full bg-[#ABB2BF] rounded-2xl">
                <div className="img-container relative w-full h-[500px] flex items-center justify-center">

                  <video
                    src={video}
                    className="w-full h-full rounded-xl object-contain"
                    autoPlay
                    loop
                    muted
                    playsInline
                    onMouseEnter={(e) => (e.currentTarget.controls = true)}
                    onMouseLeave={(e) => (e.currentTarget.controls = false)}
                  />

                </div>
              </div>
            </div>
          ))}

        </div>
      </div>




    </div >
  )
}

export default SectionWrapper(Projects, '#projects')
