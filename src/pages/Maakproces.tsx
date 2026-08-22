import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import Hero from '../components/Hero';
import SEOHead from '../components/SEOHead';
import { bronzeSculptures } from '../data/artworks';

const steps = [
  {
    title: '1. Het ontwerp en de schets',
    text: 'Elk beeld begint met een idee: een schets, een gevonden vorm of een beweging die blijft hangen. In deze fase bepaal ik de houding, de verhoudingen en het uiteindelijke formaat van het werk.',
  },
  {
    title: '2. Het wasmodel boetseren',
    text: 'Van het ontwerp maak ik een model in was of klei. De was wordt met verwarmde gereedschappen bijgewerkt tot elk detail klopt — het wasmodel is exact het beeld dat straks in brons ontstaat.',
  },
  {
    title: '3. De gietmal opbouwen',
    text: 'Het wasmodel wordt voorzien van gietkanalen en laag voor laag ingebed in een keramische of gipsmassa. Deze mantel vormt de mal en moet volledig doorharden voordat er verder gewerkt kan worden.',
  },
  {
    title: '4. Was uitsmelten (cire perdue)',
    text: 'De mal gaat in de oven. De was smelt weg en laat een holle ruimte achter met precies de vorm van het beeld. Vandaar de naam "cire perdue" — verloren was: het wasmodel bestaat na deze stap niet meer.',
  },
  {
    title: '5. Brons gieten',
    text: 'Brons wordt verhit tot ongeveer 1100 °C en in de gloeiend hete mal gegoten. Het vloeibare metaal vult de holte volledig en neemt elk detail van het oorspronkelijke wasmodel over.',
  },
  {
    title: '6. Uitbikken en ciseleren',
    text: 'Na afkoeling wordt de mal weggebroken. De gietkanalen worden afgezaagd, naden weggewerkt en het oppervlak wordt geciseleerd tot het beeld weer helemaal klopt.',
  },
  {
    title: '7. Patineren en afwerken',
    text: 'Met warmte en chemische oplossingen breng ik de patina aan: van diep bruin en zwart tot groene of goudachtige tinten. Een laag was beschermt het oppervlak en geeft het beeld zijn uiteindelijke diepte.',
  },
  {
    title: '8. Montage op sokkel',
    text: 'Tot slot wordt het beeld gemonteerd op graniet, hardsteen of staal. Buitenbeelden krijgen een verankering die bestand is tegen weer en wind.',
  },
];

const Maakproces = () => {
  const showcase = bronzeSculptures.slice(0, 3);

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Hoe wordt een bronzen beeld gemaakt?',
    description:
      'Stap voor stap uitleg van het cire perdue (verloren was) proces waarmee Jan Voorendt zijn bronzen beelden maakt.',
    totalTime: 'P8W',
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title.replace(/^\d+\.\s*/, ''),
      text: step.text,
    })),
  };

  return (
    <Layout>
      <SEOHead
        title="Maakproces: hoe wordt een bronzen beeld gemaakt?"
        description="Stap voor stap: hoe maak je een bronzen beeld? Jan Voorendt legt het cire perdue (verloren was) proces uit, van wasmodel tot patina."
        url="https://kunstportfolio-van-jan.lovable.app/maakproces"
        type="article"
        keywords="hoe wordt een bronzen beeld gemaakt, hoe maak je een bronzen beeld, cire perdue, verloren was methode, bronsgieten, patina, Jan Voorendt"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
      </Helmet>

      <Hero
        title="Het maakproces"
        subtitle="Van wasmodel tot patina — hoe een bronzen beeld ontstaat"
      />

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-6">
          <motion.div
            className="max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gray-600 leading-relaxed mb-6">
              Een bronzen beeld maken is handwerk dat weken tot maanden duurt. Ik werk met de
              eeuwenoude <strong>cire perdue</strong>-methode, in het Nederlands de{' '}
              <strong>verloren wasmethode</strong>. Daarbij wordt een model in was gemaakt, ingebed
              in een mal en vervolgens uitgesmolten, zodat vloeibaar brons exact de plek van de was
              inneemt. Hieronder loop ik alle stappen langs.
            </p>

            <ol className="space-y-8 mt-12">
              {steps.map((step) => (
                <li key={step.title}>
                  <h2 className="font-serif text-xl text-bronze-dark mb-2">{step.title}</h2>
                  <p className="text-gray-600 leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>

            <h2 className="font-serif text-2xl text-bronze-dark mt-16 mb-4">
              Waarom brons?
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Brons is sterk, weerbestendig en houdt fijne details vast. Een goed gepatineerd beeld
              kan generaties buiten staan en wordt met de jaren alleen maar mooier: de patina leeft
              mee met het weer. Voor grotere buitenwerken combineer ik brons soms met cortenstaal of
              RVS — zie de{' '}
              <Link to="/buitenbeelden" className="text-bronze hover:underline">
                buitenbeelden
              </Link>
              .
            </p>

            <h2 className="font-serif text-2xl text-bronze-dark mt-12 mb-4">
              Een beeld in opdracht
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Wilt u een beeld in opdracht laten maken? Neem gerust contact op via{' '}
              <a href="mailto:voorever12@gmail.com" className="text-bronze hover:underline">
                voorever12@gmail.com
              </a>
              . Bekijk ook de{' '}
              <Link to="/bronzen-beelden" className="text-bronze hover:underline">
                bronzen beelden
              </Link>{' '}
              en lees meer{' '}
              <Link to="/over-jan" className="text-bronze hover:underline">
                over Jan Voorendt
              </Link>
              .
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16">
            {showcase.map((artwork) => (
              <figure key={artwork.id} className="overflow-hidden rounded-lg bg-cream">
                <img
                  src={artwork.image}
                  alt={`Bronzen beeld "${artwork.title}" van Jan Voorendt, gemaakt met de verloren wasmethode`}
                  loading="lazy"
                  className="w-full h-64 object-cover"
                />
                <figcaption className="p-3 text-sm text-gray-600">{artwork.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Maakproces;
