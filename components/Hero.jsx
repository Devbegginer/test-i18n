"use client";
import { useTranslation } from 'react-i18next';
import { ArrowRight, PlayCircle } from 'lucide-react';

const Hero = () => {
    const { t, i18n: i18next } = useTranslation();
    const currentLang = i18next.language;

    const getButtonTexts = () => {
        switch (currentLang) {
            case 'pt':
                return {
                    start: "Comece sua jornada",
                    demo: "Assistir demonstracao",
                    badge: "Designe responsivo moderno"
                }
            default:
                return {
                    start: "Start your journey",
                    demo: "Watch demo",
                    badge: "Modern responsive design"
                }
        }

    }
    const getStats = () => {
        switch (currentLang) {
            case 'pt':
                return [
                    { value: '100+', label: 'Projetos Concluídos' },
                    { value: '50+', label: 'Clientes Satisfeitos' },
                    { value: '10+', label: 'Anos de Experiência' }
                ]
            default:
                return [
                    { value: '100+', label: 'Projects Completed' },
                    { value: '50+', label: 'Satisfied Clients' },
                    { value: '10+', label: 'Years of Experience' }
                ]
        }
    };
    const buttonTexts = getButtonTexts();
    const stats = getStats();

    return (
    <section className='min-h-screen flex-items justify-center bg-linear-to-br 
    from-slate-900 via-purple-900 to-slate-900 '>
        {/* Main Content */}
        <div className={`space-y-8 ${currentLang === 'pt' ? "rtl": "ltr"}`}>
        {/* badge */}
        <div className='inline-flex items-center px-4 py-2 rounded-full bg-white/10 border border-white/20'>
            <span className='text-sm font-medium text-white/80'>
                {buttonTexts.badge}
            </span>
        </div>
        {/* Main Title */}
        <h1 className='text-4xl md:text-6xl lg:text-78xl font-extrabold text-white tracking-light'>
            <span className='block bg-linear-to-r from-white to-gray-300 bg-clip text text-transparent'>
                {t('hero.title')}
            </span>
        </h1>
        {/* subtitle */}
        <p className='text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed'>
            {t('hero.subtitle')}
        </p>
        {/* CTA buttons */}
        <div className='flex flex-col sm:flex-row gap-4 justify-center items-center pt-8'>
            <button className='inline-flex items-center justify-center px-8 py-4 
            text-lg font-bold text-white bg-linear-to-r from-indigo-600 hover:to-purple-700 transition-colors duration-200'> 
            <span>
                {buttonTexts.start}
            </span>
            <ArrowRight className={`w-5 h-5 ml-3
                ${currentLang === 'pt' ? 'mr-3 ml-0 rotate-180' : ''} `}/>
            </button>     
            
            <button className='inline-flex items-center justify-center px-8 py-4 
            text-lg font-semibold text-white bg-white/10 border border-white/20 rounded-xl
            hover:bg-white/20 hover:border-white/30 transition-colors duration-200'>
            <PlayCircle className={`w-5 h-5 ${currentLang === 'pt' ? 'ml03 mr-0' : 'mr-3'}`}/>
            <span>
                {buttonTexts.demo}
            </span>
            </button>
        </div>
        {/* Stats */}
        <div className='grid grid-cols-2 md:grid-cols-3 gap-8 pt-16 max-w-2xl mx-auto'>
            {stats.map((stat, index) => (
                <div key={index} className='text-center'>
                    <div className='text-2xl md:text-3xl font-bold text-white mb-2'>
                        {stat.value}
                    </div>
                    <div className='text-sm text-gray-400 font-medium'>
                        {stat.label}
                    </div>
                </div>
            ))}
            </div>
        </div>
    </section>
    )
}   
export default Hero;