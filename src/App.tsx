import { useEffect, useState } from "react";
import { BroadsheetLayout } from "./components/BroadsheetLayout";
import { ALL_SUBCHAPTERS } from "./content/chapters";
import { ChapterPage } from "./pages/ChapterPage";
import { HomePage } from "./pages/HomePage";

function getHashPath(): string {
  const raw = window.location.hash.replace(/^#/, "");
  return raw || "/";
}

export function App() {
  const [path, setPath] = useState<string>(getHashPath);

  useEffect(() => {
    const onHashChange = () => {
      setPath(getHashPath());
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const match = path.match(/^\/cap\/([^/]+)$/);
  const activeSubchapter = match
    ? ALL_SUBCHAPTERS.find((s) => s.slug === match[1])
    : undefined;

  return (
    <BroadsheetLayout
      currentPath={path}
      runningTitle={
        activeSubchapter
          ? `ANATOMY OF COMPUTERS · SEÇÃO ${activeSubchapter.number}`
          : "ANATOMY OF COMPUTERS"
      }
    >
      {activeSubchapter ? (
        <ChapterPage chapter={activeSubchapter} />
      ) : (
        <HomePage />
      )}
    </BroadsheetLayout>
  );
}

export default App;
