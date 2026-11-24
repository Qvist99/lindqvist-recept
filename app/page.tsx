import { HeaderRow } from "@/components/ui/mainPage/headerRow";
import { RecipeBrowser } from "@/components/ui/mainPage/recipeBrowser";

export default function Home() {
  return (
    <div className="mt-8 px-1 overflow-hidden">
      <HeaderRow title="Recept 001200515" itemCount={5} />
      <RecipeBrowser />
    </div>
  );
}
