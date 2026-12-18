import type { ProcessIcon } from "./process-icons";

type ProcessStep = {
  title: string;
  icon: ProcessIcon;
};

export const processItems = [
  { title: "Заявка", icon: "request" },
  { title: "Расчёт", icon: "calculation" },
  { title: "Приёмка", icon: "acceptance" },
  { title: "Сортировка", icon: "sorting" },
  { title: "Отгрузка", icon: "shipment" },
  { title: "Доставка", icon: "delivery" },
] satisfies ProcessStep[];
