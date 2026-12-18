import { advantagesItems } from "@/data/advantages-items";
import { contactsGroups, contactsLinks, phones } from "@/data/contacts";
import { processItems } from "@/data/process-items";
import { servicesItems } from "@/data/services-items";
import { termsItems } from "@/data/terms-items";

const contacts = {
  phone: "+79118981938",
  mail: "narek.rafikovich@yandex.ru",
};

export const siteConfig = {
  hero: {
    title: "Автомобильные перевозки грузов",
    label:
      "Безопасная и оперативная доставка с учётом особенностей вашего груза. Разработаем маршрут, оформим сопроводительные документы и доставим в согласованное место и время.",
    links: [
      { label: "Позвонить нам", href: `tel:${contacts.phone}` },
      {
        label: "Написать на почту",
        href: `mailto:${contacts.mail}`,
        variant: "ghost",
      },
    ],
  },
  services: {
    title: "Услуги",
    label: "Полный комплекс услуг по доставке и хранению груза.",
    items: servicesItems,
    text: "Не нашли нужную услугу? Опишите задачу, менеджер подберёт решение.",
    link: {
      label: "Обсудить задачу",
      href: "#contacts",
    },
  },
  advantages: {
    title: "Преимущества",
    items: advantagesItems,
  },
  logisticsBand: {
    title:
      "Мы можем заменить отдел логистики вашей компании или взять на себя часть его функций.",
    link: {
      title: "Обсудить сотрудничество",
      href: "#contacts",
    },
  },
  process: {
    title: "Как проходит перевозка",
    label:
      "Опытные менеджеры рассчитают варианты перевозки, сообщат, где находится груз и когда он будет доставлен. Гарантируем оперативность и качество.",
    items: processItems,
  },
  terms: {
    title: "Условия работы",
    items: termsItems,
    ctaPanel: {
      title:
        "Уточните, возможна ли перевозка вашего груза по нужному направлению.",
      link: {
        href: "#contacts",
        label: "Узнать условия",
      },
    },
  },
  contacts: {
    title: "Контакты",
    groups: contactsGroups,
    cta: {
      title: "Рассчитать перевозку",
      text: "Расскажите менеджеру, что и куда нужно доставить. Позвоните или напишите в мессенджер.",
      links: contactsLinks,
    },
  },
};
