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

    pt: {
      translation: {
        navbar: {
          home: "Inicio",
          about: "Sobre",
          contact: "Contato",
        },
        hero: {
          title: "Olá, eu sou Caio",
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
});

export default i18n;