import type { ButtonVariants } from "@/components/shared/Button/Button.astro";

// ===== Единственное место, где записаны контакты =====
export const phones = [
  "+79118981938 - Саргсян Нарек Рафикович",
  "+79532409832 - Полянский Максим Константинович",
];
export const email = "narek.rafikovich@yandex.ru";
export const telegram = "narek_sargsyan"; // без @

// ===== Построение ссылок =====
const digits = (value: string) => value.replace(/\D/g, "");

export const hrefs = {
  phone: (phone: string) => `tel:+${digits(phone)}`,
  email: (value: string) => `mailto:${value}`,
  telegram: (username: string) => `https://t.me/${username}`,
};

// ===== Данные для блока =====
type ContactLine = { text: string; href?: string };
type ContactItem = { term: string; lines: ContactLine[] };
type ContactGroup = { title: string; items: ContactItem[] };

export const contactsGroups: ContactGroup[] = [
  {
    title: "Контакты",
    items: [
      {
        term: "Телефоны",
        lines: phones.map((phone) => ({
          text: phone,
          href: hrefs.phone(phone),
        })),
      },
      {
        term: "Почта",
        lines: [{ text: email, href: hrefs.email(email) }],
      },
      {
        term: "Telegram",
        lines: [{ text: telegram, href: hrefs.telegram(telegram) }],
      },
      { term: "График", lines: [{ text: "Пн–Пт, 9:00–17:00" }] },
    ],
  },
  {
    title: "Реквизиты",
    items: [
      { term: "Организация", lines: [{ text: "ООО «Кросс-док 60»" }] },
      { term: "ИНН / ОГРН", lines: [{ text: "6000015840 / 1266000000958" }] },
      {
        term: "Юр. адрес",
        lines: [
          {
            text: "180006, Псковская область, г. Псков, Старотекстильная ул., д. 28а",
          },
        ],
      },
    ],
  },
];

type ContactLink = { label: string; href: string; variant?: ButtonVariants };

export const contactsLinks: ContactLink[] = [
  { label: "Позвонить", href: hrefs.phone(phones[0]) },
  { label: "Telegram", href: hrefs.telegram(telegram), variant: "ghost" },
];
