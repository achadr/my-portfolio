"use client"

import React from 'react'
import SectionHeading from './SectionHeading'
import {motion} from "framer-motion"
import { useSectionInView } from '../../lib/hooks'
import { useRoom } from '../../context/room'
import { BsStars } from 'react-icons/bs'

export default function About() {
  const {ref} = useSectionInView("About")
  const { openRoom } = useRoom()


  return (
    <motion.section 
        className='mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28'
        initial={{opacity: 0, y :100}}
        animate={{opacity : 1, y : 0}}
        transition={{delay : 0.175}}
        id="about"
        ref={ref}
        >
            <SectionHeading> About me</SectionHeading>
            <p className='mb-3'>
                I&apos;m a software engineer who fell for the front end. For 4+ years I&apos;ve built interfaces for data that&apos;s hard to read: maps of millions of points at Geotwin, a 3D view of the heart, apps for insurance and gaming clients as a freelancer.
            </p>
            <p className='mb-3'>
                What I like most is the moment a dense dataset becomes something you can understand at a glance. Lately I&apos;ve been going further down the stack, to the API and the cloud, preparing the Google Associate Cloud Engineer certification.
            </p>
            <p>
                Away from the screen, I look up at{" "}
                {/* the cosmos opens the 3D room straight on the telescope (Horizon): where I'm heading */}
                <button
                    type="button"
                    onClick={() => openRoom('telescope')}
                    aria-label="the cosmos: look through the telescope of my 3D room"
                    className="group inline-flex items-baseline gap-1 rounded font-medium text-indigo-700 underline decoration-indigo-300 decoration-2 underline-offset-4 transition hover:text-indigo-900 hover:decoration-indigo-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
                >
                    the cosmos
                    <BsStars aria-hidden="true" className="self-center text-sm transition group-hover:rotate-12 group-hover:scale-110" />
                </button>
                , play video games competitively, and I&apos;m learning classical guitar, slowly.
            </p>
    </motion.section>
    
  )
}
