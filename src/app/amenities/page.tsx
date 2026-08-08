import Link from 'next/link';
import Header from '@/components/Header';

export default function AmenitiesPage() {
  return (
    <div className="flex flex-col w-full font-body-md text-on-surface bg-background min-h-screen">
      <Header />

      <main className="w-full">
        <div className="flex flex-col w-full">
          {/* Hero Section */}
          <section className="relative w-full h-[716px] min-h-[600px] flex items-center justify-center -mt-20 overflow-hidden">
            <div className="absolute inset-0 z-0">
              <div className="w-full h-full bg-cover bg-center" data-alt="A cinematic, wide-angle shot of a luxurious spa entrance" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAcMqrEfgf0K1wym6Csa4vpXYUPIySTeXBbckWJ7EN92HC0YeaYsUQF84CfO5F-Jor7lEbdMMaxCORJSQxEA6A-gfHjWum8i6cAH-snzw6bT3HqmdIBliolthUHevVO5j9F6FloxtWKAO8SjHCruP1-wDGLvMZdZbfjAR_ejgHx7ddzHGJe4ZGP6rZl-E5jdvXakCDEt3ODezEwfZDwLMYrF4AWOeZhRejc2MTF56tEWxV2jg0h7GVf')"}}></div>
              <div className="absolute inset-0 bg-primary/60 backdrop-blur-[2px]"></div>
            </div>
            <div className="relative z-10 max-w-[container-max] w-full mx-auto px-margin-mobile md:px-margin-desktop text-center pt-20">
              <span className="block font-label-caps text-label-caps text-secondary tracking-[0.2em] uppercase mb-6 drop-shadow-md">Curated Experiences</span>
              <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-primary mb-8 drop-shadow-lg">World-Class<br/>Amenities</h1>
              <p className="font-body-lg text-body-lg text-on-primary-container max-w-2xl mx-auto">Beyond the comfort of your suite, a realm of refined leisure awaits. Every detail is crafted to elevate your senses and restore your spirit.</p>
            </div>
          </section>
          
          {/* Featured Amenities - Asymmetric Layout */}
          <section className="w-full py-section-gap bg-background relative overflow-hidden">
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-fixed/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
            <div className="max-w-[container-max] mx-auto px-margin-mobile md:px-margin-desktop flex flex-col gap-32">
              
              {/* Feature 1: The Silence Spa (Image Left, Text Right) */}
              <div className="flex flex-col md:flex-row gap-gutter items-center relative z-10">
                <div className="w-full md:w-7/12 relative group">
                  <div className="absolute inset-0 bg-secondary/10 translate-x-4 translate-y-4 rounded-lg transition-transform duration-500 group-hover:translate-x-6 group-hover:translate-y-6"></div>
                  <div className="w-full aspect-[4/3] bg-cover bg-center rounded-lg shadow-xl relative z-10" data-alt="Interior view of a serene luxury spa" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDDT4W8rMcwzE-qazFoLOfVqYKJrzeYBZCFUj7-ji0sasYGmeqCBw55NUGekF1ZIbXkx_-f-etRqbPSzTgKm_E_GntXjk7enDO6aqLcpMpxf8yxxGvOAaCt9PpveGmR6wVu4bz-7KgrqrFI2kyZPHPENY6jvoovJj5xX47DxBZTqoZoz_RTW4pqllCPsUFa4clsPhlvx_bF89LM6F6-e07qvTlM31tKifFF17-YooxU78JN3dTNjHLj')"}}></div>
                </div>
                <div className="w-full md:w-5/12 flex flex-col items-start pl-0 md:pl-12 mt-8 md:mt-0">
                  <div className="w-12 h-[1px] bg-secondary mb-8"></div>
                  <h2 className="font-headline-md text-headline-md text-on-surface mb-6">The Silence Spa</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-8">A sanctuary designed for absolute sensory reset. Our signature thermal pools and bespoke massage therapies are rooted in ancient practices, delivered with modern precision to melt away the modern world.</p>
                  <a className="font-label-caps text-label-caps text-secondary uppercase tracking-widest border-b border-secondary/30 hover:border-secondary transition-colors pb-1 flex items-center gap-2 group" href="#">
                    Explore Treatments
                    <span className="material-symbols-outlined text-[16px] transition-transform duration-300 group-hover:translate-x-1">arrow_right_alt</span>
                  </a>
                </div>
              </div>
              
              {/* Feature 2: Forage & Hearth (Text Left, Image Right) */}
              <div className="flex flex-col md:flex-row-reverse gap-gutter items-center relative z-10">
                <div className="w-full md:w-7/12 relative group">
                  <div className="absolute inset-0 bg-primary/10 -translate-x-4 translate-y-4 rounded-lg transition-transform duration-500 group-hover:-translate-x-6 group-hover:translate-y-6"></div>
                  <div className="w-full aspect-[4/3] bg-cover bg-center rounded-lg shadow-xl relative z-10" data-alt="A dimly lit, highly atmospheric fine dining restaurant interior" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCb5p6FH-wpZuRBGo5bMONyiAuKIJU2xd9Pj_LGpTWlJino3joAgnnvbyIcaa-ZpIDVJBGLCrUrKmQayYgSJ-CU71SOmvq5uxci6XF1mrdUVTlqj0s48MJ5T_kpAqXQcx04ycKcIadc9V98vW7rQPv4Kleg9LaNTYYtLOXF0NoKYxTrHsRlIBgTqLJB5VzjdaVL8idNYYxBd8AacL5jGcS7A2VG2EJFUXW3k9EZ5Rv2ErbK3hmmsZN0')"}}></div>
                </div>
                <div className="w-full md:w-5/12 flex flex-col items-start pr-0 md:pr-12 mt-8 md:mt-0">
                  <div className="w-12 h-[1px] bg-secondary mb-8"></div>
                  <h2 className="font-headline-md text-headline-md text-on-surface mb-6">Forage & Hearth</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-8">Culinary artistry meets primal instinct. Our Michelin-starred kitchen focuses on hyper-local foraging, farm-to-table integrity, and the transformative power of open-fire cooking, paired with an award-winning cellar.</p>
                  <a className="font-label-caps text-label-caps text-secondary uppercase tracking-widest border-b border-secondary/30 hover:border-secondary transition-colors pb-1 flex items-center gap-2 group" href="#">
                    View Menus
                    <span className="material-symbols-outlined text-[16px] transition-transform duration-300 group-hover:translate-x-1">arrow_right_alt</span>
                  </a>
                </div>
              </div>
              
              {/* Feature 3: Infinity Edge Pool (Full Width Splinter) */}
              <div className="w-full relative z-10 pt-16">
                <div className="relative w-full h-[600px] rounded-xl overflow-hidden shadow-2xl group">
                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" data-alt="A breathtaking infinity edge pool extending towards a misty mountain range" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC61d0-bqONi2viP0yYCBNx73PNyElIs-5j9FawQah2C59ROIx9L8NfG2JoPYZmzz5-DBEextE5WoVBUHUoJllFzIU97oD64nakxP278YdpaNwmKzw5u0TM2sw1LR4mvo740s0lqHqcWHhcFaY-Na-4eM9hpMeu44H6a7mk6AdbTygIMKI9aDGZFaSSvDjKlkvgSGlGiEjJoo4OcVh-TRn5cGXQAGb4YUzgkp9nZLE59RAe2zXayBDr')"}}></div>
                  {/* Glassmorphic Info Panel */}
                  <div className="absolute bottom-8 left-8 right-8 md:left-12 md:bottom-12 md:w-[400px] bg-surface/80 backdrop-blur-[20px] p-8 rounded-lg border border-secondary/20 shadow-lg">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface mb-4">Infinity Edge Pool</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mb-6">Heated year-round, our outdoor infinity pool offers an illusion of merging directly into the alpine valley below. A truly transcendent swimming experience.</p>
                    <div className="flex items-center gap-4 font-label-caps text-label-caps text-primary uppercase">
                      <span className="material-symbols-outlined text-[18px]">thermostat</span>
                      Maintained at 32°C
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          
          {/* At Your Service - Icon Grid */}
          <section className="w-full py-section-gap bg-surface-container-low border-t border-outline-variant/30">
            <div className="max-w-[container-max] mx-auto px-margin-mobile md:px-margin-desktop">
              <div className="text-center mb-20">
                <h2 className="font-display-lg text-display-lg-mobile md:text-headline-md text-on-surface mb-4">Uncompromising Service</h2>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mx-auto">Anticipatory attention to detail, ensuring your stay is perfectly seamless.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
                {/* Service Card 1 */}
                <div className="bg-surface p-8 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 -translate-y-0 hover:-translate-y-2 border border-outline-variant/20 flex flex-col items-center text-center group">
                  <div className="w-16 h-16 rounded-full bg-primary-fixed/30 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300">
                    <span className="material-symbols-outlined text-[28px]">concierge</span>
                  </div>
                  <h4 className="font-headline-sm text-headline-sm text-on-surface mb-3">24/7 Butler</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant text-sm">Dedicated, discreet assistance available at any hour to fulfill your requests.</p>
                </div>
                {/* Service Card 2 */}
                <div className="bg-surface p-8 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 -translate-y-0 hover:-translate-y-2 border border-outline-variant/20 flex flex-col items-center text-center group">
                  <div className="w-16 h-16 rounded-full bg-primary-fixed/30 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300">
                    <span className="material-symbols-outlined text-[28px]">flight_takeoff</span>
                  </div>
                  <h4 className="font-headline-sm text-headline-sm text-on-surface mb-3">Private Helipad</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant text-sm">Arrive in absolute privacy and comfort with direct aerial access to the estate.</p>
                </div>
                {/* Service Card 3 */}
                <div className="bg-surface p-8 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 -translate-y-0 hover:-translate-y-2 border border-outline-variant/20 flex flex-col items-center text-center group">
                  <div className="w-16 h-16 rounded-full bg-primary-fixed/30 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300">
                    <span className="material-symbols-outlined text-[28px]">hiking</span>
                  </div>
                  <h4 className="font-headline-sm text-headline-sm text-on-surface mb-3">Guided Treks</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant text-sm">Expert-led excursions into the surrounding ancient forests and hidden trails.</p>
                </div>
                {/* Service Card 4 */}
                <div className="bg-surface p-8 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 -translate-y-0 hover:-translate-y-2 border border-outline-variant/20 flex flex-col items-center text-center group">
                  <div className="w-16 h-16 rounded-full bg-primary-fixed/30 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300">
                    <span className="material-symbols-outlined text-[28px]">search_music_note</span>
                  </div>
                  <h4 className="font-headline-sm text-headline-sm text-on-surface mb-3">Valet Parking</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant text-sm">Secure, complimentary vehicle care and staging upon your arrival and departure.</p>
                </div>
              </div>
            </div>
          </section>
          
          {/* CTA Section */}
          <section className="w-full py-section-gap bg-primary relative overflow-hidden">
            {/* Subtle background texture/gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-container via-primary to-primary z-0"></div>
            <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] z-0 pointer-events-none"></div>
            <div className="relative z-10 max-w-4xl mx-auto px-margin-mobile md:px-margin-desktop text-center flex flex-col items-center">
              <span className="font-label-caps text-label-caps text-secondary uppercase tracking-[0.2em] mb-6">Plan Your Experience</span>
              <h2 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-primary mb-8">Enhance Your Stay</h2>
              <p className="font-body-lg text-body-lg text-on-primary-container mb-12 max-w-2xl">To ensure availability, we recommend reserving spa treatments, dining experiences, and guided tours prior to your arrival.</p>
              <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto justify-center">
                <button className="px-10 py-4 bg-secondary text-on-secondary font-label-caps text-label-caps tracking-widest hover:bg-secondary-fixed-dim transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-xl">
                  BOOK A TREATMENT
                </button>
                <button className="px-10 py-4 bg-transparent border border-secondary text-secondary font-label-caps text-label-caps tracking-widest hover:bg-secondary/10 transition-all duration-300 hover:-translate-y-1">
                  DINING RESERVATIONS
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
