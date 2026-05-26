import { JWTDecoderApp } from "@/components/jwt-decoder"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <JWTDecoderApp />
      </main>
      <Footer />
    </div>
  )
}
