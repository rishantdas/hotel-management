import Link from 'next/link';
import Header from '@/components/Header';

export default function GalleryPage() {
  return (
    <div className="flex flex-col w-full font-body-md text-on-surface bg-background min-h-screen">
      <Header />

      <main className="w-full pt-20 bg-surface min-h-screen">
        <div className="flex flex-col w-full">
          {/* Header Section */}
          <section className="w-full pt-section-gap pb-16 px-margin-mobile lg:px-margin-desktop max-w-[container-max] mx-auto text-center relative z-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-fixed/20 blur-[100px] rounded-full -z-10 pointer-events-none"></div>
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6">A Visual Journey</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">Immerse yourself in the quiet luxury of Majestic Verdure. Explore our spaces, designed to foster a deep connection between architectural precision and the serene forest landscape.</p>
          </section>
          
          {/* Filter Bar */}
          <section className="w-full px-margin-mobile lg:px-margin-desktop max-w-[container-max] mx-auto mb-16">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button className="px-6 py-3 rounded-full bg-primary text-on-primary font-label-caps text-label-caps tracking-widest uppercase transition-all duration-300 hover:-translate-y-1 shadow-md">All</button>
              <button className="px-6 py-3 rounded-full bg-surface-container-low text-on-surface border border-outline-variant/30 font-label-caps text-label-caps tracking-widest uppercase transition-all duration-300 hover:border-secondary hover:text-secondary hover:-translate-y-1">Suites</button>
              <button className="px-6 py-3 rounded-full bg-surface-container-low text-on-surface border border-outline-variant/30 font-label-caps text-label-caps tracking-widest uppercase transition-all duration-300 hover:border-secondary hover:text-secondary hover:-translate-y-1">Dining</button>
              <button className="px-6 py-3 rounded-full bg-surface-container-low text-on-surface border border-outline-variant/30 font-label-caps text-label-caps tracking-widest uppercase transition-all duration-300 hover:border-secondary hover:text-secondary hover:-translate-y-1">Wellness</button>
              <button className="px-6 py-3 rounded-full bg-surface-container-low text-on-surface border border-outline-variant/30 font-label-caps text-label-caps tracking-widest uppercase transition-all duration-300 hover:border-secondary hover:text-secondary hover:-translate-y-1">Landscape</button>
            </div>
          </section>
          
          {/* Masonry Gallery Grid */}
          <section className="w-full px-margin-mobile lg:px-margin-desktop max-w-[container-max] mx-auto mb-section-gap">
            <div className="columns-1 md:columns-2 lg:columns-3 gap-gutter space-y-gutter">
              {/* Gallery Item 1: Wide Landscape */}
              <div className="relative group overflow-hidden rounded-xl break-inside-avoid">
                <div className="aspect-[4/3] w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" data-alt="Wide landscape shot of a luxury hotel" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBQmNa1xVeKQYxifQC5Q4AaR3MoCRhVzYjI0mjFZsleofYTsTiPR51BJ4LXmLdV20LNjWWkNlOL6xI95hyxmm884GMa02ejRMhrcOD3QoROyYRhiJthuZskUt8wrrqguI5PuxJcLTKkfuQNKnvcoDZRhPsaGuwm2Ldn3ieyb_Jw1opy7LLdk8qjzlyEqV9WQ-NRFTzI89d1hDj_T9lwINCdfNyHYLcOdfHP8GRgFtjDJVrAP3DV-hUk')"}}>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <div>
                    <p className="text-secondary font-label-caps text-label-caps uppercase tracking-widest mb-2">Landscape</p>
                    <h3 className="text-on-primary font-headline-sm text-headline-sm">The Forest Retreat</h3>
                  </div>
                </div>
              </div>
              
              {/* Gallery Item 2: Vertical Suite Interior */}
              <div className="relative group overflow-hidden rounded-xl break-inside-avoid">
                <div className="aspect-[3/4] w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" data-alt="Close-up of a luxury hotel suite interior" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDuVKdwK5YlB5_41yu81VnTo76r5LwGnOl5I4LJitx-S9d4jHtjlR5q55gTqoZwz0qGNH4-wvag0zisb36VQ-hgDwe6N9_MSrj_4NGczGQpMJb5qOzfbM0x8VNiqorXrgZwEP5IcYIMw001eym8AHN9vMpNbTD-tK_2T5S7EFKS5kShkYuDnNsqYz7ZeoDfRO5bH2g1-5ZkDom2oMo5IRqVcx6hky47pN3yBmegaB4hBQR9qnT4pCeo')"}}>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <div>
                    <p className="text-secondary font-label-caps text-label-caps uppercase tracking-widest mb-2">Suites</p>
                    <h3 className="text-on-primary font-headline-sm text-headline-sm">Verdant Accents</h3>
                  </div>
                </div>
              </div>
              
              {/* Gallery Item 3: Square Dining */}
              <div className="relative group overflow-hidden rounded-xl break-inside-avoid">
                <div className="aspect-square w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" data-alt="Artistic overhead shot of fine dining" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBfHk3uCyIONlyAZ98-wEa06cTBDC74Krzu74UG3TWf3blyYmHWO_nYs-o7pJ_e41kxeInT5JwvuGnQO_ryHGqi4udd1eexrtatCF9alpthknsdXO2XKsihg6jl6W5E0W6eG3jKElDPpUkpWuXF4GijiNju1_tosyI2TpFs_6HuK0-EtpdnZo4cu5DB4VXFtHVe6RpRSvaJ8efwnoWv1rpTiN0yyxVLThBBm4E3B1g35iYTj3LEg1Wr')"}}>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <div>
                    <p className="text-secondary font-label-caps text-label-caps uppercase tracking-widest mb-2">Dining</p>
                    <h3 className="text-on-primary font-headline-sm text-headline-sm">Culinary Art</h3>
                  </div>
                </div>
              </div>
              
              {/* Gallery Item 4: Vertical Spa */}
              <div className="relative group overflow-hidden rounded-xl break-inside-avoid">
                <div className="aspect-[2/3] w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" data-alt="Serene shot of an indoor thermal pool" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCrFdCqOcRc1Aw7rscgwRyyxs6DuOi6Q2bH4irGXfO8RGNCbJbQzMkUW9bsKAM9SfdkogahBSbzM8DBjdO5ZZjhCJpcMI1JwtaEv0C4ZPKHFHVvgGV5pXtfXPnZjVVdWzoxa8Ia9JamZLcEg3VGfOKmTP6dAC4qXso7WdQPC5jpZpaO7PSd1k9VOafdHZem2ds5mElMu1hzGui0jPU_Y7Tvvx9gE0zhI7cEiB2R_hL-wCZRqeQ7FNIb')"}}>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <div>
                    <p className="text-secondary font-label-caps text-label-caps uppercase tracking-widest mb-2">Wellness</p>
                    <h3 className="text-on-primary font-headline-sm text-headline-sm">Thermal Sanctuary</h3>
                  </div>
                </div>
              </div>
              
              {/* Gallery Item 5: Wide Suite View */}
              <div className="relative group overflow-hidden rounded-xl break-inside-avoid">
                <div className="aspect-[16/9] w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" data-alt="Expansive view from a luxury hotel bedroom" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDnaGg6teM2MmbN2cD52JuJ6np0nn8_pLViNlBMlcv81CWfAuBBJnl0dei7GahfGROymTa-A5e2H4ekSWhG3AhyUZ3Uci9jYT5iOn3jwAmHZK_cWFdfvK_pp_RPOvI0kuWmoYCTBCGcY16F2JVQ8ardlcnJSTi-ZzJRYMjTA3D-qghE-qrELOxyLJ5EIVWRczq4zuSKFDH1uAjwNQlFx76nc82NdZ8p2bbYPzGiZZMnR3NUHnUnL6SD')"}}>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <div>
                    <p className="text-secondary font-label-caps text-label-caps uppercase tracking-widest mb-2">Suites</p>
                    <h3 className="text-on-primary font-headline-sm text-headline-sm">Panoramic Awakenings</h3>
                  </div>
                </div>
              </div>
              
              {/* Gallery Item 6: Detail Architecture */}
              <div className="relative group overflow-hidden rounded-xl break-inside-avoid">
                <div className="aspect-[4/5] w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" data-alt="Architectural detail shot of a modern staircase" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB68SlAlru201ECkSd61y0UWPukCxMRq4Aw1VpJZtpsltAotzues3Kt0KjZ7GEV69WeDtuaUwXHC_efCAiFGigm_iE_hXz1Bc0j_RzWUX7WwT1tzU4H812BhYfklcy3_AnHGJh1VJzt4ctisw-k9-gkhAigbOOBPEFmUDfPJNmdttzg8SZZnrnxq3rl24e3cOOqSwKlVftg5bgh0mcBac0dNrF5qYMclpUYckDWTU2ib2HhBo3G51Kn')"}}>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <div>
                    <p className="text-secondary font-label-caps text-label-caps uppercase tracking-widest mb-2">Architecture</p>
                    <h3 className="text-on-primary font-headline-sm text-headline-sm">Structural Elegance</h3>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Load More Button */}
            <div className="mt-16 flex justify-center">
              <button className="px-8 py-4 border border-secondary text-secondary font-headline-sm text-headline-sm bg-transparent hover:bg-secondary/5 transition-colors duration-300 rounded-sm">
                View Full Gallery
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
