import { ArrowLeft, ArrowRight, ICON } from "@/components/icons";

export function Arrow({ back = false }: { back?: boolean }) {
  const Icon = back ? ArrowLeft : ArrowRight;
  return <Icon className={back ? "arrow arrow-back" : "arrow"} {...ICON} />;
}
