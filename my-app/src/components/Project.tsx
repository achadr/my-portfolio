"use client"
import React, {useRef} from 'react'
import Image from 'next/image'
import { projectsData } from '../../lib/data'
import { useScroll,motion, useTransform } from 'framer-motion'
import { BsLightbulb, BsLightningCharge, BsTools } from 'react-icons/bs'

type ProjectProps = typeof projectsData[number] & { anchorId?: string }
export default function Project({
    title,
    description,
    why,
    built,
    hard,
    tags,
    imageUrl,
    url,
    anchorId
} : ProjectProps) {
    const ref = useRef<HTMLDivElement>(null)
    const {scrollYProgress} = useScroll({
        target: ref,
        offset: ["0 1", "1.33 1"]
    });
    const scaleProgress = useTransform(scrollYProgress,[0,1],[0.7,1])
    const opacityProgress = useTransform(scrollYProgress,[0,1],[0.6,1])
    return (
        <motion.div
            id={anchorId}
            className='group mb-3 sm:mb-6 last:mb-0 scroll-mt-28'
            ref={ref}
            style={{
                scale: scaleProgress,
                opacity: opacityProgress
            }}
            >
                    <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className='block cursor-pointer'
                        aria-label={`View ${title} project (opens in new tab)`}
                    >
                        <section
                            className='bg-gray-100 border border-black/5 rounded-lg overflow-hidden hover:bg-gray-200 transition
                                       w-full max-w-[42rem] mx-auto
                                       flex flex-col
                                       sm:flex-row sm:min-h-[20rem]
                                       group-even:sm:flex-row-reverse'>

                            {/* Content Section */}
                            <div className="pt-4 pb-6 px-5
                                            sm:w-1/2 sm:pt-8 sm:pb-8 sm:px-6
                                            md:pt-10 md:px-8
                                            flex flex-col justify-between">
                                <div>
                                    <h3 className='text-xl font-semibold
                                                   sm:text-2xl'>
                                        {title}
                                    </h3>
                                    <p className='mt-2 leading-relaxed text-gray-700
                                                  sm:mt-3'>
                                        {description}
                                    </p>
                                    {/* why I built it, what I built, and the hard part: one short line each, skimmable by their icons */}
                                    <ul className='mt-4 grid gap-2.5 text-sm leading-snug text-gray-700'>
                                        {[
                                            { label: 'Why', text: why, Icon: BsLightbulb, tile: 'bg-amber-100 text-amber-700' },
                                            { label: 'Built', text: built, Icon: BsTools, tile: 'bg-indigo-100 text-indigo-700' },
                                            { label: 'Hard part', text: hard, Icon: BsLightningCharge, tile: 'bg-rose-100 text-rose-700' },
                                        ].map(({ label, text, Icon, tile }) => (
                                            <li key={label} className='flex items-start gap-2.5'>
                                                <span aria-hidden="true" className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg ${tile}`}>
                                                    <Icon />
                                                </span>
                                                <span className='pt-1'>
                                                    <b className='font-semibold text-gray-900'>{label}:</b> {text}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <ul className='flex flex-wrap mt-4 gap-2
                                               sm:mt-6'>
                                    {tags.map((tag,index) => (
                                        <li className='bg-black/[0.7] px-3 py-1 text-[0.65rem] uppercase tracking-wider text-white rounded-full
                                                       sm:text-[0.7rem]'
                                            key={index}>
                                            {tag}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Image Section */}
                            {/* The image fills the height set by the text, so a longer description or more tags never get cut */}
                            <div className="relative w-full h-48
                                            sm:w-1/2 sm:h-auto
                                            overflow-hidden">
                                <Image
                                    className='absolute inset-0 w-full h-full object-cover object-top
                                               group-hover:scale-[1.04]
                                               group-hover:-translate-x-3
                                               group-hover:translate-y-3
                                               group-hover:-rotate-2
                                               group-even:group-hover:translate-x-3
                                               group-even:group-hover:translate-y-3
                                               group-even:group-hover:rotate-2
                                               transition duration-300'
                                    src={imageUrl}
                                    alt={`${title} project screenshot`}
                                    quality={75}
                                    sizes="(max-width: 640px) 100vw, 50vw"
                                />
                            </div>
                        </section>
                    </a>
        </motion.div>

    )
}