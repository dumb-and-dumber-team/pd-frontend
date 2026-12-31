import HomeHero from '@/features/home/components/HomeHero'
import HomeIntroduction from '@/features/home/components/HomeIntroduction'
import RiotIdSearchForm from '@/features/search/components/RiotIdSearchForm'

export default function Home() {
  return (
    <>
      <HomeHero>
        <RiotIdSearchForm />
      </HomeHero>
      <HomeIntroduction />
    </>
  )
}
