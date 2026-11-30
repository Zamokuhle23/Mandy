import Desktop from "@/components/desktop";
import { ContentProvider } from "@/lib/content-context";

export const instant = false;

export default function Home() {
  return (
    <ContentProvider>
      <Desktop />
    </ContentProvider>
  );
}
