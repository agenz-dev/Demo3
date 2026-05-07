import { Hero }            from './components/Hero'
import { LatestDispatch }  from './components/LatestDispatch'
import { FromTheJournal }  from './components/FromTheJournal'
import { APlaceWeLove }    from './components/APlaceWeLove'
import { TheMap }          from './components/TheMap'
import { Letters }         from './components/Letters'
import { Subscribe }       from './components/Subscribe'
import { Footer }          from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-brand-dark font-sans">
      <Hero />
      <LatestDispatch />
      <FromTheJournal />
      <APlaceWeLove />
      <TheMap />
      <Letters />
      <Subscribe />
      <Footer />
    </div>
  )
}
