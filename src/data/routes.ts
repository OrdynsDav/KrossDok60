type SectionRoute = {
  id: string;
  label: string;
  nav: boolean;
};

export const sectionRoutes = {
  home: { id: "top", label: "Главная", nav: false },
  services: { id: "services", label: "Услуги", nav: true },
  advantages: { id: "advantages", label: "Преимущества", nav: true },
  logisticsBand: { id: "logistics-band", label: "Сотрудничество", nav: false },
  process: { id: "process", label: "Процесс перевозки", nav: true },
  terms: { id: "terms", label: "Условия", nav: true },
  contacts: { id: "contacts", label: "Контакты", nav: true },
} satisfies Record<string, SectionRoute>;

export const headerRoutes = Object.values(sectionRoutes).filter(
  (route) => route.nav,
);

export const sectionHref = (key: keyof typeof sectionRoutes) =>
  `#${sectionRoutes[key].id}`;
