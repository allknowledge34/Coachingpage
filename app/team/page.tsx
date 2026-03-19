import Footer from "@/components/footer"
import Header from "@/components/header"
import PageHeader from "@/components/page-header"
import TeamSection from "@/components/team-section"

function page() {
  return (
    <main>
      <Header />
      <PageHeader pageKey="team" />
      <TeamSection />
      <Footer />
    </main>
  )
}

export default page