import Link from 'next/link';
import { experiences } from '@/lib/data';
import { ArtScene, Tilt, Reveal, Icon, icons } from '@/components/ui';
import { PageHero } from '@/components/Chrome';

const scenes=['fountain','lobby','pool','dining','resort','night'];
export default function ExperiencesPage(){
  return (
    <>
      <PageHero kicker="Experiences" title="Days that unfold like scenes" sub="Dawn yoga, emerald-stone spa rituals, a boat at golden hour and telescopes after dark — pick your scene, we will set the light."/>
      <section className="section">
        <div className="grid grid-3">
          {experiences.map((e,i)=>(
            <Reveal key={e.name} delay={(i%3)*110}>
              <Tilt><article className="card">
                <div className="card-art"><ArtScene scene={scenes[i]} frame={e.frame} title={e.name}/><span className="card-tag">{e.kind}</span></div>
                <div className="card-body">
                  <span className="card-kind">{e.kind}</span>
                  <h3>{e.name}</h3><p>{e.desc}</p>
                  <div className="price-row">
                    <span className="meta-row"><span><Icon d={icons.clock} size={16}/>{e.dur}</span></span>
                    <Link href="/reserve" className="btn btn-outline btn-sm">Plan My Stay</Link>
                  </div>
                </div>
              </article></Tilt>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="cta-band">
        <Reveal>
          <p className="kicker">One Day, Every Scene</p>
          <h2>Sunrise to star deck, <em>without leaving</em></h2>
          <p>Stay two nights or more and the golden-hour boat ride is on us — demo offer, see all offers.</p>
          <div className="film-cta">
            <Link href="/offers" className="btn btn-gold">See Demo Offers <Icon d={icons.arrow} size={16}/></Link>
            <Link href="/gallery" className="btn btn-ghost">View Gallery</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
