import Link from 'next/link';
import { dining } from '@/lib/data';
import { ArtScene, Tilt, Reveal, Icon, icons } from '@/components/ui';
import { PageHero } from '@/components/Chrome';

const scenes=['dining','pool','night','cafe'];
export default function DiningPage(){
  return (
    <>
      <PageHero kicker="Dining" title="Four tables, one golden hour" sub="From a seven-course tasting menu to chai in the quietest courtyard — every meal at Emerald Aurelia is timed to the light."/>
      <section className="section">
        <div className="grid grid-2">
          {dining.map((d,i)=>(
            <Reveal key={d.name} delay={(i%2)*110}>
              <Tilt><article className="card">
                <div className="card-art"><ArtScene scene={scenes[i]} frame={d.frame} title={d.name}/><span className="card-tag">{d.kind}</span></div>
                <div className="card-body">
                  <span className="card-kind">{d.kind}</span>
                  <h3>{d.name}</h3><p>{d.desc}</p>
                  <div className="price-row">
                    <span className="meta-row"><span><Icon d={icons.clock} size={16}/>{d.time}</span></span>
                    <Link href="/reserve" className="btn btn-outline btn-sm">Book a Stay</Link>
                  </div>
                </div>
              </article></Tilt>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="cta-band" style={{borderRadius:30,marginTop:64,padding:'72px 28px'}}>
            <p className="kicker">Chef’s Promise</p>
            <h2 style={{fontSize:'clamp(1.9rem,4.5vw,3rem)'}}>Dinner begins when the <em>windows light up</em></h2>
            <p>Reserve a room and your first evening’s table at The Emerald Table is held for you — demo concept, real appetite.</p>
            <Link href="/reserve" className="btn btn-gold">Reserve Your Stay <Icon d={icons.arrow} size={16}/></Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
