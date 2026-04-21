"use client";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        navbar: {
          home: "Home",
          about: "About",
          contact: "Contact",
        },
        hero: {
          title: "Welcome to Our Website,",
          subtitle: "We bring your ideas to life with modern design",
        },
      },
    },
    ar: {
      translation: {
      navbar: {
        home: "الرئيسية",
        about: "حول",
        contact: "اتصل",
      },
      hero: {
        title: "مرحبًا بكم في موقعنا،",
        subtitle: "نحول أفكارك إلى واقع بتصميم حديث",}
      },
    },
    it: {
      translation: {
        navbar: {
          home: "Pagina principale",
          about: "Chi siamo",
          contact: "Contatti",
      },
      hero: {
        title: "Bienvenue sur notre site Web,",
        subtitle: "Nous donnons vie à vos idées avec un design moderne"} 
    },  
  },
    pt: {
      translation: {
        navbar: {
          home: "Inicio",
          about: "Sobre",
          contact: "Contato",
        },
        hero: {
          title: "Bem-vindo ao nosso site",
          subtitle: "Vamos transformar suas ideias em realidade com design moderno",
        },
      },
    },
  },

  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
  },
);

export default i18n;