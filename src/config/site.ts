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
  },
  advantages: {
    title: "Преимущества",
  }
};
