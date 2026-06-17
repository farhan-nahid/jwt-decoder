import { JWTDecoderApp } from "@/components/jwt-decoder";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function Page() {
  return (
    <div className="flex h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 overflow-hidden">
        <JWTDecoderApp />
      </main>
      <Footer />
    </div>
  );
}
