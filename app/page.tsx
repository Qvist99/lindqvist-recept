import { Suspense } from "react";
import MainPageServer from "./_components/mainPageServer";

export default function Home() {

  return (
    <div className="px-1 overflow-hidden">
      <Suspense fallback={null}>
        <MainPageServer />
      </Suspense>
    </div>
  );
}
