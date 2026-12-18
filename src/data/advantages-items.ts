import type { AdvantageIcon } from "./advantage-icons";

type AdvantageItem = {
  title: string;
  label: string;
  icon: AdvantageIcon;
};

export const advantagesItems = [
  {
    title: "Индивидуальный подход",
    label:
      "Подберём наилучший способ доставки, исходя из особенностей именно Вашего груза.",
    icon: "target",
  },
  {
    title: "Оптимизация маршрута",
    label:
      "Ускоряем перевозку и снижаем стоимость доставки. Мы всегда стремимся сохранить деньги клиента.",
    icon: "route",
  },
  {
    title: "Новые логистические решения",
    label:
      "Находим новые пути логистических процессов, что особенно актуально в современных реалиях.",
    icon: "idea",
  },
  {
    title: "Качественный сервис",
    label:
      "Уделяем особое внимание аккуратной загрузке-выгрзке и креплению груза. Гарантируем сохранность и отсутствие повреждений.",
    icon: "shield",
  },
] satisfies AdvantageItem[];
