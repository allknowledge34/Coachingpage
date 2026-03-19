import AboutSection from '@/components/about-section'
import Footer from '@/components/footer'
import Header from '@/components/header'
import PageHeader from '@/components/page-header'
import TeamSection from '@/components/team-section'
import React from 'react'

function page() {
  return (
    <main>
      <Header />
      <PageHeader pageKey="about" />
      <AboutSection />
      <TeamSection />
      <Footer />
    </main>
  )
}

export default page