"use client";
import { useTranslation } from "react-i18next";
import { Globe, Menu, X } from 'lucide-react'
import { useState } from 'react';

const Navbar = () => {
    const { t, i18n } = useTranslation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    console.log(i18n);
    //funcao para trocar o idioma
    const changeLanguage = (lang) => {
        i18n.changeLanguage(lang);
        // Ajusta a direção do texto para idiomas RTL
        // document.dir = lang === "pt" ? "rtl" : "ltr";
        // Força LTR para todos os idiomas, incluindo português
        document.dir = "ltr"; 
        // Define o atributo lang no elemento raiz
        document.documentElement.lang = lang;
    };

    //languages
    const languages = [
        {
            code: "en",
            name: "English",
            flag: "🇺🇸"
        }, {
            code: "pt",
            name: "Portuguese",
            flag: "🇧🇷"
        }

    ];
    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-4  sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* logo */}
                    <div className="flex items-center">
                        <div className="shrink-0">
                            <h1 className="text-2xl font-bold bg-linear-to-r from-indigo-600 
                            to-purple-600 bg-clip-text text-transparent">
                                🌍 Multi Lang
                            </h1>
                        </div>
                    </div>
                    {/* Desktop Navigation */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8 rtl:space-x-reverse">
                            {["home", "about", "contact"].map((item) => (
                                <a
                                    key={item}
                                    href={`#${item}`}
                                    className="text-gray-700 hover:text-indigo-600 px-3 py-2 
                                rounded-md text-sm font-medium transition-colors duration-200"
                                >
                                    {t(`navbar.${item}`)}
                                </a>
                            ))}
                        </div>
                    </div>
                    {/* Language Selector & Mobile menu button*/}
                    <div className="flex items-center space-x-4 rtl:space-x-reverse">
                        {/* Language Selector */}
                        <div className="relative">
                            <select
                                onChange={(e) => changeLanguage(e.target.value)}
                                value={i18n.language}
                                className="appearance-none bg-white border border-gray-300 
                            rounded-lg px-4 py-2 pr-8 text-sm font-medium text-gray-700 
                            focus:outline-none focus:ring-2 focus:ring-indigo-500 
                            focus:border-transparent cursor-pointer"
                            >
                                {languages.map((lang) => (
                                <option key={lang.code} value={lang.code}>
                                    {lang.flag} {lang.name}
                                </option>
                                ))}
                            </select>
                            <Globe className="absolute right-3 top-1/2 transform -translate-y-1/2 
                            w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>
                        {/* Mobile menu button */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="md:hidden inline-flex items-center justify-center p-2 
                        rounded-md text-gray-700 hover:text-indigo-600 hover:bg-gray-100 
                        focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
                        >
                            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
                {/*Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden bg-white border-t border-gray-200">
                        <div className="px-2 pt-2 pb-3 space-y-1">
                            {["home", "about", "contact"].map((item) => (
                                <a
                                    key={item}
                                    href={`#${item}`}
                                    className="block text-gray-700 hover:text-indigo-600 px-3 py-2 
                            rounded-md text-base font-medium hover:bg-gray-50"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {t(`navbar.${item}`)}
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </div>

        </nav>
    )
};
export default Navbar;