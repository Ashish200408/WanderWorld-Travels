import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DestinationCard } from '@/components/travel/cards';
import { PageIntro, TripCTA } from '@/components/travel/page-parts';
import { destinations, pageHead } from '@/lib/travel-data';
export const Route = createFileRoute('/destinations')({ head: () => pageHead('Destinations', 'Explore Bali, Switzerland, Dubai, the Maldives, Paris, Kerala and Singapore.'), component: Destinations });
function Destinations() { const [filter, setFilter] = useState<'All'|'Domestic'|'International'>('All'); const list = destinations.filter(d => filter === 'All' || d.category === filter);
 return <><PageIntro eyebrow="DESTINATIONS" title="Where will you go next?" description="From calm island lagoons to Alpine peaks and vibrant city streets, explore places chosen for their beauty, culture and character."/><section className="section"><div className="container"><div className="filter-bar"><div className="filter-tabs">{(['All','International','Domestic'] as const).map(f => <Button key={f} variant={filter === f ? 'default' : 'outline'} onClick={() => setFilter(f)}>{f}</Button>)}</div><span className="result-count">{list.length} destinations</span></div><div className="catalogue-grid">{list.map(d => <article className="catalogue-item" key={d.slug}><DestinationCard destination={d}/><p>{d.description}</p><Link to="/destination/$slug" params={{ slug: d.slug }} className="text-link">VIEW DETAILS <ArrowRight size={14}/></Link></article>)}</div></div></section><TripCTA/></>; }
