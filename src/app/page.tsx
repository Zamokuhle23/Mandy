import Desktop from "@/components/desktop";
import Phone from "@/components/phone";
import { ContentProvider } from "@/lib/content-context";

export const instant = false;

export default function Home() {
  return (
    <ContentProvider>
      <div className="lg:hidden">
        <Phone />
      </div>
      <div className="hidden lg:block">
        <Desktop />
      </div>
    </ContentProvider>
  );
}
