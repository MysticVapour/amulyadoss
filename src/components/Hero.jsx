import Typewriter from './Typewriter.jsx'
import './Hero.css'

export default function Hero() {
  return (
    <section id="about" className="hero">
      <div className="hero__inner container">
        <p className="hero__bio">
          Amulya Doss is a <Typewriter /> from{' '}
          <strong>Bangalore</strong> &amp; based in{' '}
          <strong>New York City</strong>. A student at{' '}
          <strong>Parsons School of Design</strong>, her work largely revolves
          around creating meaningful experiences through storytelling &amp;
          interaction.
        </p>
      </div>
    </section>
  )
}
