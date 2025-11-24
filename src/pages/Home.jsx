import Hero from '../components/home/Hero'
import FeaturedBrands from '../components/home/FeaturedBrands'
import CategoryShowcase from '../components/home/CategoryShowcase'
import Features from '../components/home/Features'

const Home = () => {
  return (
    <div>
      <Hero />
      <FeaturedBrands />
      <CategoryShowcase />
      <Features />
    </div>
  )
}

export default Home