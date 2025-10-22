"use client"
import Image from "next/Image";
import {heroIcons} from "@/assets";
import {useMotionValue} from "framer-motion";
import {useState} from "react";

const Hero = () => {
    const [windowOffset, setWindowOffset] = useState({innerWidth: 0, innerHeight: 0});
    const [mouseMove, setMouseMove] = useState(false);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const handleMouseMove = (e) => {
      const {clientX, clientY} = e;
      x.set(clientX);
      y.set(clientY);

    };

    return (
        <div className="h-screen grid place-items-center" onMouseMove={handleMouseMove}>
            <div>
                <div className={'flex flex-col items-center justify-center gap-y-3 font-light capitalize'}>
                    <div className={'flex items-center justify-center'}>
                        <Image src={'/person.png'}
                               alt="Person Image"
                               width={400}
                               height={400}
                               priority={true}
                               className={'h-auto w-[150px]'}
                        />
                        <span className={'absolute text-3xl font-semibold text-white'}>Hi</span>
                    </div>
                    <h1 className={'text-center text-3xl font-bold tracking-wider text-gray-500'}>My Name is Keen David
                        Aguro &amp;</h1>
                    <p className={'text-lg tracking-wider text-gray-700'}>I like programming 😊</p>
                </div>
                <div className={'mt-8 flex justify-center gap-x-10 text-3xl text-yellow-600'}>
                    {heroIcons.map((icon, index) => (
                        <a href="#" key={index}
                           className={'rounded-lg hover:bg-red-400 hover:text-white transition-colors'}>{icon}</a>
                    ))}
                </div>
                <a href="#"
                   className={'mt-7 block w-max rounded-lg bg-red-400 px-3 py-1 font-light capitalize tracking-wider mx-auto text-white hover:bg-red-500 transition-colors'}>Talk
                    to me</a>
            </div>
        </div>
    );
};

export default Hero;
