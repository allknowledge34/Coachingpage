import Footer from "@/components/footer"
import Header from "@/components/header"
import PageHeader from "@/components/page-header"
import TestimonialsSection from "@/components/testimonials-section"

function page() {
  return (
    <main>
      <Header />
      <PageHeader pageKey="testimonial" />
      <TestimonialsSection />
      <Footer />
    </main>
  )
}

export default page