import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    navigationMenuTriggerStyle,
} from "./ui/navigation-menu";
import { cn } from "./ui/utils";

interface HeaderProps {
    onRegisterClick: () => void;
}

export function Header({ onRegisterClick }: HeaderProps) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? "bg-white/10 backdrop-blur-xl border-b border-white/10 py-3 shadow-lg"
                : "bg-transparent py-5"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

                {/* Logo Section */}
                <div className="flex items-center gap-2 cursor-pointer group">
                    <div className="size-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                    </div>
                    <div className="flex flex-col">
                        <span className="text-2xl font-bold text-white tracking-tight leading-none">PUPA</span>
                        <span className="text-[0.65rem] text-white/60 tracking-widest uppercase leading-none">Makers Movement</span>
                    </div>
                </div>

                {/* Navigation - Hidden on mobile */}
                <div className="hidden md:flex">
                    <NavigationMenu>
                        <NavigationMenuList className="gap-2">
                            {["Home", "About", "Events", "Contact"].map((item) => (
                                <NavigationMenuItem key={item}>
                                    <NavigationMenuLink
                                        href={`#${item.toLowerCase()}`}
                                        className={cn(
                                            navigationMenuTriggerStyle(),
                                            "bg-transparent text-white/70 hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white data-[active]:bg-white/10 data-[active]:text-white transition-colors"
                                        )}
                                    >
                                        {item}
                                    </NavigationMenuLink>
                                </NavigationMenuItem>
                            ))}
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-4">
                    <Button
                        variant="ghost"
                        className="text-white hover:text-white hover:bg-white/10 hidden sm:flex"
                    >
                        Sign In
                    </Button>
                    <Button
                        className="bg-white text-black hover:bg-gray-100 rounded-full font-medium px-6 transition-transform active:scale-95"
                        onClick={onRegisterClick}
                    >
                        Get Started
                    </Button>
                </div>
            </div>
        </header>
    );
}
