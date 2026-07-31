import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Splitter } from "@/components/editor/Splitter";

export const metadata = {
  title: "Editor - GridSnap",
  description: "Upload and split your image into an Instagram grid.",
};

export default function EditorPage() {
  return (
    <>
      <Nav />
      <main className="flex-1 bg-surface/30">
        <div className="mx-auto max-w-[1400px] px-6 py-12 md:py-16">
          <Splitter />
        </div>
      </main>
      <Footer />
    </>
  );
}
