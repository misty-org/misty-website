import { MidnightHome } from "./midnight/MidnightHome";
import { useSectionRoute } from "./useSectionRoute";

export default function Home() {
  useSectionRoute();

  return <MidnightHome />;
}
