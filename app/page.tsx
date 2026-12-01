import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Plans } from "@/components/plans"
/*import { Clients } from "@/components/clientes"*/
import { Contact } from "@/components/contact"
import { SiteFooter } from "@/components/site-footer"
import { FloatingSocial } from "@/components/floating-social"

export default function Page() {
  return (
    <>
      <SiteHeader />

      <main>
        <Hero />

        <Services />

        <Plans />

        <Contact />
      </main>

      <SiteFooter />

      <FloatingSocial />
    </>
  )
}