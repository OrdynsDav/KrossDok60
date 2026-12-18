import { advantagesItems } from "@/data/advantages-items";
import { contactsGroups, contactsLinks, phones } from "@/data/contacts";
import { email, hrefs } from "@/data/contacts";
import { processItems } from "@/data/process-items";
import { servicesItems } from "@/data/services-items";
import { termsItems } from "@/data/terms-items";
import { sectionHref } from "@/data/routes";

export const siteConfig = {
  hero: {
    title: "Автомобильные перевозки грузов",
    label:
      "Безопасная и оперативная доставка с учётом особенностей вашего груза. Разработаем маршрут, оформим сопроводительные документы и доставим в согласованное место и время.",
    links: [
      { label: "Позвонить нам", href: hrefs.phone(phones[0]) },
      {
        label: "Написать на почту",
        href: hrefs.email(email),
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
      href: sectionHref("contacts"),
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
      href: sectionHref("contacts"),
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
        href: sectionHref("contacts"),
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
