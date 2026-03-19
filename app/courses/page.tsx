import CategoriesSection from "@/components/categories-section"
import CoursesSection from "@/components/courses-section"
import Footer from "@/components/footer"
import Header from "@/components/header"
import PageHeader from "@/components/page-header"

function page() {
  return (
    <main>
      <Header />
      <PageHeader pageKey="courses" />
      <CategoriesSection />
      <CoursesSection />
      <Footer />
    </main>
  )
}

export default page