import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { PackageCard } from '@/components/travel/cards';
import { PageIntro, TripCTA } from '@/components/travel/page-parts';
import { destinationFor, packages, pageHead } from '@/lib/travel-data';
export const Route = createFileRoute('/packages')({ head: () => pageHead('Tour Packages', 'Browse domestic and international sample tour packages and itinerary highlights.'), component: Packages });
function Packages() { const [filter, setFilter] = useState<'All'|'Domestic'|'International'>('All'); const list = packages.filter(p => filter === 'All' || destinationFor(p.destination)?.category === filter);
 return <><PageIntro eyebrow="TOUR PACKAGES" title="Journeys, thoughtfully put together." description="Begin with one of our sample itineraries, then make it your own. Prices are clearly marked demonstration starting points."/><section className="section"><div className="container"><div className="filter-bar"><div className="filter-tabs">{(['All','International','Domestic'] as const).map(f => <Button key={f} variant={filter === f ? 'default' : 'outline'} onClick={() => setFilter(f)}>{f}</Button>)}</div><span className="result-count">{list.length} packages · sample prices</span></div><div className="package-grid">{list.map(p => <PackageCard key={p.slug} tour={p}/>)}</div></div></section><TripCTA/></>; }
