import box from "@/assets/icons/box.svg?raw";
import contract from "@/assets/icons/contract.svg?raw";
import compas from "@/assets/icons/compas.svg?raw";

type TermsItem = {
  title: string;
  label: string;
  icon: string;
};

export const termsItems = [
  {
    title: "Грузы любого типа",
    label: "Кроме всех опасных грузов.",
    icon: box,
  },
  {
    title: "Работаем по договору",
    label: "Каждый груз везём по заключённому договору.",
    icon: contract,
  },
  {
    title: "Основные направления",
    label: "Северо-Западный, Центральный и другие федеральные округа.",
    icon: compas,
  },
] satisfies TermsItem[];