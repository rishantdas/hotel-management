import Link from 'next/link';
import Header from '@/components/Header';

export default function RoomsPage() {
  return (
    <div className="flex flex-col w-full font-body-md text-on-surface bg-background min-h-screen">
      <Header />

      <main className="w-full pt-32 pb-section-gap px-margin-mobile md:px-margin-desktop bg-surface relative">
        <div className="max-w-[container-max] mx-auto">
          <div className="mb-16">
            <h1 className="font-headline-md text-display-lg text-primary mb-6">Our Rooms & Suites</h1>
            <p className="text-on-surface-variant font-body-lg max-w-3xl">Experience the pinnacle of luxury and comfort in our meticulously designed rooms, offering breathtaking views and unparalleled amenities.</p>
          </div>

          <div className="grid grid-cols-1 gap-12">
            {/* Room Card 1 - Featured */}
            <article className="group flex flex-col md:flex-row bg-surface-container rounded-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5">
              <div className="relative h-96 md:w-1/2 overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" data-alt="Spacious luxury suite" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida/AP1WRLudt54FPF8Cv7lmtWFq-ihPODYEYxkZsIe73R6vN8sZ9PAyLzQyB78BaZcqf7eEIIisKx0fIVz7jn_aiwWJpClVJZToNGyj9R6oUVSSytUTUvZXi9be46YBNY-BS6iEwKpBy4-KnWKCxLL6oSNtUmGMygztbCgb5qY5KZziLcOBC3VXbfEWljVM1oEMT565hLpQXaeo4BrW11efpd8_DfD7tJYAY3mgYajlX2BRqWALMLRAxUxpLpHPJg')"}}></div>
              </div>
              <div className="p-12 md:w-1/2 flex flex-col justify-center">
                <h3 className="font-headline-sm text-headline-md text-primary mb-4">The Majestic Suite</h3>
                <p className="text-on-surface-variant text-body-lg mb-8">Suspended amongst the treeline, offering panoramic views of the valley and a private wrap-around terrace.</p>
                <div className="flex items-center gap-6 text-on-surface-variant/70 text-base mb-10">
                  <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[20px]">king_bed</span> 1 King</span>
                  <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[20px]">bathtub</span> Soaking Tub</span>
                  <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[20px]">fireplace</span> Fireplace</span>
                </div>
                <div className="mt-auto flex items-center justify-between border-t border-outline-variant/30 pt-8">
                  <span className="font-headline-sm text-headline-md text-primary">$850 <span className="text-base font-body-md text-on-surface-variant font-normal">/ night</span></span>
                  <button className="px-8 py-3 bg-secondary text-on-secondary font-label-caps text-label-caps tracking-widest hover:bg-secondary-fixed-dim transition-all">RESERVE</button>
                </div>
              </div>
            </article>

            {/* Room Card 2 */}
             <article className="group flex flex-col md:flex-row-reverse bg-surface-container rounded-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5">
              <div className="relative h-96 md:w-1/2 overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" data-alt="Elegant corner suite" style={{backgroundImage: "url('https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')"}}></div>
              </div>
              <div className="p-12 md:w-1/2 flex flex-col justify-center">
                <h3 className="font-headline-sm text-headline-md text-primary mb-4">Corner Vista Retreat</h3>
                <p className="text-on-surface-variant text-body-lg mb-8">Dual-aspect floor-to-ceiling windows flooding the space with natural light and breathtaking twilight vistas.</p>
                <div className="flex items-center gap-6 text-on-surface-variant/70 text-base mb-10">
                  <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[20px]">weekend</span> Lounge</span>
                  <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[20px]">balcony</span> Terrace</span>
                  <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[20px]">room_service</span> 24/7 Service</span>
                </div>
                <div className="mt-auto flex items-center justify-between border-t border-outline-variant/30 pt-8">
                  <span className="font-headline-sm text-headline-md text-primary">$1,200 <span className="text-base font-body-md text-on-surface-variant font-normal">/ night</span></span>
                  <button className="px-8 py-3 bg-secondary text-on-secondary font-label-caps text-label-caps tracking-widest hover:bg-secondary-fixed-dim transition-all">RESERVE</button>
                </div>
              </div>
            </article>

            {/* Room Card 3 */}
            <article className="group flex flex-col md:flex-row bg-surface-container rounded-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5">
              <div className="relative h-96 md:w-1/2 overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" data-alt="Penthouse" style={{backgroundImage: "url('https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')"}}></div>
              </div>
              <div className="p-12 md:w-1/2 flex flex-col justify-center">
                <h3 className="font-headline-sm text-headline-md text-primary mb-4">The Grand Penthouse</h3>
                <p className="text-on-surface-variant text-body-lg mb-8">The pinnacle of luxury. Features a private plunge pool, dedicated butler service, and exclusive access to the wellness roof.</p>
                <div className="flex items-center gap-6 text-on-surface-variant/70 text-base mb-10">
                  <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[20px]">pool</span> Plunge Pool</span>
                  <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[20px]">local_bar</span> Private Bar</span>
                  <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[20px]">spa</span> Wellness Access</span>
                </div>
                <div className="mt-auto flex items-center justify-between border-t border-outline-variant/30 pt-8">
                  <span className="font-headline-sm text-headline-md text-primary">$2,500 <span className="text-base font-body-md text-on-surface-variant font-normal">/ night</span></span>
                  <button className="px-8 py-3 bg-secondary text-on-secondary font-label-caps text-label-caps tracking-widest hover:bg-secondary-fixed-dim transition-all">RESERVE</button>
                </div>
              </div>
            </article>

          </div>
        </div>
      </main>
    </div>
  );
}
