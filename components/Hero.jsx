"use client";
import { useTranslation } from "react-i18next";
import { ArrowRight, PlayCircle } from "lucide-react";

const Hero = () => {
    const { t,i18n } = useTranslation();
    const currentLang = i18n.language;
    const getButtonTexts = () => {
        switch (currentLang) {
            case 'ar':
                return {
                    start: 'ابدأ الآن',
                    demo: 'شاهد الفيديو',
                    badge: 'جديد'
                };
            case 'es':
                return {
                    start: 'Comenzar',
                    demo: 'Ver Demo',
                    badge: 'Diseno Moderno Responsivo'
                };
            case 'pt':
                return {
                    start: 'Começar',
                    demo: 'Ver Demo',
                    badge: 'Design Moderno Responsivo'
                };
            case 'it':
                return {
                    start: 'Iniziare',
                    demo: 'Guarda la demo',
                    badge: 'Design moderno e reattivo'
                };
            default:
                return {
                    start: 'Get Started',
                    demo: 'Watch Demo',
                    badge: 'Modern Responsive Design'
                };
        }
    };
    const getStats = () => {
        switch (currentLang) {
            case 'ar':
                return [
                    { number: "50K+", label: "مستخدمين راضين" },
                    { number: "120+", label: "بلدان" },
                    { number: "99%", label: "دعم العملاء" }
                ];
            case 'es':
                return [
                    { number: "50K+", label: "Usuarios Satisfechos" },
                    { number: "120+", label: "Proyectos Completados" },
                    { number: "99%", label: "Satisfacción " }
                ];
            case 'pt':
                return [
                    { number: "50K+", label: "Clientes Satisfeitos" },
                    { number: "120+", label: "Projetos Concluídos" },
                    { number: "99%", label: "Satisfação" }
                ];
            case 'it':
                return [
                    { number: "50K+", label: "Clienti Soddisfatti" },
                    { number: "120+", label: "Progetti Completati" },
                    { number: "99%", label: "Soddisfazione" }
                ];
            default:
                return [
                    { number: "50K+", label: "Satisfied Users" },
                    { number: "120+", label: "Projects Completed" },
                    { number: "99%", label: "Customer Satisfaction" }
                ];
        };
    };
    const buttonTexts = getButtonTexts();
    const stats = getStats();

    return (
        <section className="min-h-screen flex items-center 
    justify-center bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 ">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                {/* Main Content */}
                <div className={`space-y-8 ${currentLang === 'ar' ? 'rtl' : 'ltr'}`}>
                    {/* badge */}
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 border border-white/20">
                        <span className="text-sm font-medium text-white/80">
                            {buttonTexts.badge}
                        </span>
                    </div>
                    {/* Main Title */}
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold 
                    text-white tracking-light">
                        <span className="block bg-linear-to-r from-white to-gray-300 bg-clip-text text-transparent">
                            {t('hero.title')}
                        </span>
                    </h1>
                    {/* Subtitle */}
                    <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        {t('hero.subtitle')}
                    </p>
                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
                        <button className="inline-flex items-center justify-center px-8 py-4
                        text-lg font-bold text-white bg-linear-to-r from-indigo-600 to-purle-600 rounded-xl 
                        shadow-lg hover:from-indigo-700 hover:to-purple-700 transition-colors duration-200 ">
                            <span>{buttonTexts.start}</span>
                            <ArrowRight className={`w-5 h-5 ml-3
                            ${currentLang === 'ar' ? 'mr-3 ml-0 rotate-180' : ''}`} />
                        </button>
                        <button className="inline-flex items-center justify-center px-8 py-4 
                        text-lg font-semibold text-white bg-white/10 border border-white/20 
                        rounded-xl hover:bg-white/20 hover:border-white/30 transition-colors duration-200">
                            <PlayCircle className={`w-5 h-5 ${currentLang === 'ar' ? 'ml-3 mr-0' : 'me-3'}`} />
                            <span>{buttonTexts.demo}</span>
                        </button>
                    </div>
                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-16 max-w-2xl mx-auto">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="text-2xl md:text-3xl font-bold text-white mb-2">
                                    {stat.number}
                                </div>
                                <div className="text-sm text-gray-400 font-medium">
                                    {stat.label}
                                </div>
                            </div>  
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
};
export default Hero;