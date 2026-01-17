'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HiMenu, HiX, HiArrowDown } from 'react-icons/hi';
import { MdOutgoingMail } from "react-icons/md";

const Header = () => {
    const overlayRef = useRef(null);
    const nazmulRef = useRef(null);
    const ulRef = useRef(null);
    const designDigestRef = useRef(null);
    const headerRef = useRef(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const sidebarRef = useRef(null);
    const menuLinksRef = useRef([]);
    const designerTextRef = useRef(null);
    const creativeTextRef = useRef(null);
    const rotatingTextRef = useRef(null);

    const rotatingTexts = ['CREATIVE', 'GRAPHICS', 'UI/UX', 'DIGITAL'];
    const [currentRotatingText, setCurrentRotatingText] = useState(0);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const tl = gsap.timeline();

        tl.to(overlayRef.current, {
            yPercent: 100,
            duration: 1.8,
            ease: 'power4.inOut',
        });

        tl.fromTo(
            designerTextRef.current,
            {
                backgroundImage: 'linear-gradient(to top, white 0%, white 0%, transparent 0%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent'
            },
            {
                backgroundImage: 'linear-gradient(to top, white 0%, white 100%, transparent 100%)',
                duration: 1.5,
                ease: 'power2.inOut',
                delay: 0.5
            },
            '>-1.5'
        );

        tl.from(
            [nazmulRef.current, ulRef.current, designDigestRef.current],
            {
                y: 50,
                opacity: 0,
                stagger: 0.15,
                duration: 1,
                ease: 'power3.out',
            },
            '>-0.8'
        );

        tl.from(
            creativeTextRef.current,
            {
                y: -100,
                opacity: 0,
                duration: 1,
                ease: 'back.out(1.7)'
            },
            '>-1.5'
        );

        // Set up rotating text animation
        const rotateInterval = setInterval(() => {
            // Animate out
            gsap.to(rotatingTextRef.current, {
                y: 50,
                opacity: 0,
                duration: 0.5,
                ease: 'power2.in',
                onComplete: () => {
                    setCurrentRotatingText((prev) =>
                        (prev + 1) % rotatingTexts.length
                    );
                    // Reset position before animating in
                    gsap.set(rotatingTextRef.current, {
                        y: -50,
                        opacity: 0
                    });
                    // Animate in
                    gsap.to(rotatingTextRef.current, {
                        y: 0,
                        opacity: 1,
                        duration: 0.7,
                        ease: 'power2.out'
                    });
                }
            });
        }, 3000);

        return () => {
            clearInterval(rotateInterval);
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    useEffect(() => {
        if (!sidebarRef.current) return;

        if (menuOpen) {
            gsap.to(sidebarRef.current, {
                x: 0,
                duration: 0.5,
                ease: 'power3.out',
                pointerEvents: 'auto',
            });

            gsap.fromTo(
                menuLinksRef.current,
                { x: -50, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.4,
                    stagger: 0.1,
                    ease: 'power3.out',
                }
            );
        } else {
            gsap.to(sidebarRef.current, {
                x: '-100%',
                duration: 0.5,
                ease: 'power3.in',
                pointerEvents: 'none',
            });
        }
    }, [menuOpen]);

    const navItems = ['HOME', 'ABOUT', 'SERVICES', 'PROJECTS', 'PRICING', 'CONTACT'];

    return (
        <section
        id='home'
            ref={headerRef}
            className="relative bg-black min-h-screen w-full overflow-hidden text-white px-6 lg:px-20 bg-[url('/b-pic.jpg')] bg-cover bg-center flex flex-col justify-between"
        >
            {/* Overlay */}
            <div
                ref={overlayRef}
                className="fixed inset-0 z-[9999] bg-white"
            />

            {/* Sidebar */}
            <nav
                ref={sidebarRef}
                className="fixed top-0 left-0 h-full w-72 bg-white z-[10000] -translate-x-full"
            >
                <div className="flex justify-end p-6">
                    <button onClick={() => setMenuOpen(false)}>
                        <HiX className="text-3xl text-black" />
                    </button>
                </div>

                <ul className="flex flex-col items-center space-y-10 mt-12 text-2xl">
                    {navItems.map((item, idx) => (
                        <li
                            key={item}
                            ref={(el) => (menuLinksRef.current[idx] = el)}
                            onClick={() => {
                                setMenuOpen(false);
                                // Scroll to section by id
                                const section = document.getElementById(item.toLowerCase());
                                if (section) {
                                    section.scrollIntoView({ behavior: "smooth" });
                                }
                            }}
                            className="cursor-pointer transition-all duration-300 text-black hover:bg-clip-text hover:text-transparent hover:bg-gradient-to-r hover:from-cyan-400 hover:to-pink-500"
                        >
                            {item}
                        </li>
                    ))}
                </ul>

            </nav>

            {/* NAVBAR */}
            <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between py-6 px-6 lg:px-20">
                {/* Menu */}
                <button
                    onClick={() => setMenuOpen(prev => !prev)}
                    className="text-3xl"
                >
                    {menuOpen ? <HiX /> : <HiMenu />}
                </button>

                {/* Logo */}
                <div ref={nazmulRef}>
                    <img
                        src="/logo-3.png"
                        alt="Logo"
                        className="w-36 md:w-44 lg:w-48"
                    />
                </div>

                {/* Mail (desktop only) */}
                <div className="hidden lg:block">
                    <MdOutgoingMail className="w-8 h-auto" />
                </div>
            </div>

            {/* CENTER CONTENT */}
            <div className="flex flex-col items-center justify-center flex-grow text-center pt-44">
                <h1 className="font-bold leading-none">
                    <span
                        ref={creativeTextRef}
                        className="block h-[1em] overflow-hidden text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
                    >
                        <span ref={rotatingTextRef}>
                            {rotatingTexts[currentRotatingText]}
                        </span>
                    </span>

                    <span
                        ref={designerTextRef}
                        className="block text-6xl md:text-7xl lg:text-8xl xl:text-[120px] 2xl:text-[160px]"
                    >
                        DESIGNER
                    </span>
                </h1>

                <p className="mt-8 max-w-2xl text-base md:text-lg text-gray-300 px-4">
                    I create modern, user-friendly, and visually stunning designs that elevate your brand's digital presence.
                </p>

                <div className="mt-16 flex flex-col items-center gap-2 animate-bounce">
                    <span className="text-gray-400 text-sm">Scroll Down</span>
                    <HiArrowDown className="text-2xl" />
                </div>
            </div>

            {/* FOOTER STRIP */}
            <div className="flex justify-between items-end pb-6 pt-4 text-sm text-gray-400">
                <div className="flex items-center gap-4">
                    <div className="w-[2px] h-12 bg-gray-500" />
                    <span className="uppercase tracking-widest">Portfolio 2026</span>
                </div>

                <div className="hidden md:flex gap-6">
                    <a href="#">Instagram</a>
                    <a href="#">LinkedIn</a>
                    <a href="#">Dribbble</a>
                    <a href="#">Behance</a>
                </div>
            </div>
        </section>
    );
};

export default Header;


