import Header from "@/components/Header";

export default function Home() {
  return (
    <>
      <Header transparent />
      <main className="w-full"><div className="flex flex-col w-full font-body-md text-on-surface bg-background">
{/* Hero Section */}
<section className="relative w-full h-[1024px] min-h-[600px] flex items-center justify-center -mt-20 overflow-hidden" data-stitch-vh="h-[1024px]===h-[100vh]">
<div className="absolute inset-0 w-full h-full bg-cover bg-center" data-alt="Breathtaking wide-angle view of a luxury hotel room interior looking out floor-to-ceiling windows to a majestic sunset over a serene lake and pine forest mountains. Elegant dark green furnishings, soft golden ambient lighting, and high-end finishes." style={{"backgroundImage":"url('https"}}></div>
{/* Scrim for text readability */}
<div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/30 to-primary/80"></div>
<div className="relative z-10 flex flex-col items-center justify-center text-center px-margin-mobile md:px-margin-desktop w-full max-w-[container-max] mx-auto pt-20">
<div className="backdrop-blur-[20px] bg-surface-container-lowest/10 border border-secondary/15 p-12 md:p-16 rounded-xl shadow-2xl flex flex-col items-center transform transition-all duration-1000 translate-y-0 opacity-100">
<span className="font-label-caps text-label-caps text-secondary uppercase tracking-[0.2em] mb-4">Welcome to Sanctuary</span>
<h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-primary mb-6 drop-shadow-lg">Majestic Verdure</h1>
<p className="font-body-lg text-body-lg text-on-primary-container max-w-xl mx-auto mb-10">Redefining elegance in nature. A secluded retreat where architectural precision meets the untamed beauty of the wilderness.</p>
<button className="group relative px-10 py-4 bg-secondary text-on-secondary font-label-caps text-label-caps tracking-widest overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-secondary/20">
<span className="relative z-10 flex items-center gap-2">
            EXPLORE SUITES
            <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">east</span>
</span>
<div className="absolute inset-0 bg-secondary-fixed-dim transform scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100"></div>
</button>
</div>
</div>
</section>
{/* Accommodations Section */}
<section className="w-full py-section-gap px-margin-mobile md:px-margin-desktop bg-surface relative">
<div className="max-w-[container-max] mx-auto">
<div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
<div className="max-w-2xl">
<h2 className="font-headline-md text-headline-md text-primary mb-4">Curated Sanctuaries</h2>
<p className="text-on-surface-variant font-body-md">Each suite is meticulously designed to frame the natural world, offering a private haven of silence and unparalleled comfort.</p>
</div>
<button className="flex items-center gap-2 text-secondary font-label-caps text-label-caps uppercase hover:text-secondary-fixed-dim transition-colors pb-1 border-b border-secondary/30 hover:border-secondary">
          View All Rooms <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
</button>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
{/* Room Card 1 */}
<article className="group flex flex-col bg-surface-container rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/5">
<div className="relative h-72 overflow-hidden">
<div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" data-alt="Spacious luxury suite with a king-sized bed, crisp white linens, dark wood paneling, and a large window overlooking a misty pine forest. Warm, inviting lighting." style={{"backgroundImage":"url('https"}}></div>
<div className="absolute top-4 right-4 backdrop-blur-md bg-primary/40 text-on-primary px-3 py-1 text-xs font-label-caps rounded-full border border-on-primary/20">1,200 SQ FT</div>
</div>
<div className="p-8 flex flex-col flex-grow">
<h3 className="font-headline-sm text-headline-sm text-primary mb-2">The Canopy Suite</h3>
<p className="text-on-surface-variant text-body-md mb-6 line-clamp-2">Suspended amongst the treeline, offering panoramic views of the valley and a private wrap-around terrace.</p>
<div className="flex items-center gap-4 text-on-surface-variant/70 text-sm mb-8">
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">king_bed</span> 1 King</span>
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">bathtub</span> Soaking Tub</span>
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">fireplace</span> Fireplace</span>
</div>
<div className="mt-auto flex items-center justify-between border-t border-outline-variant/30 pt-6">
<span className="font-headline-sm text-headline-sm text-primary">$850 <span className="text-sm font-body-md text-on-surface-variant font-normal">/ night</span></span>
<button className="text-secondary hover:text-secondary-fixed-dim transition-colors">
<span className="material-symbols-outlined">arrow_forward</span>
</button>
</div>
</div>
</article>
{/* Room Card 2 */}
<article className="group flex flex-col bg-surface-container rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/5">
<div className="relative h-72 overflow-hidden">
<div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" data-alt="Elegant corner suite living area with plush velvet seating, a marble coffee table, and expansive views of a twilight lake. Sophisticated dark green and gold accents." style={{"backgroundImage":"url('https"}}></div>
<div className="absolute top-4 right-4 backdrop-blur-md bg-primary/40 text-on-primary px-3 py-1 text-xs font-label-caps rounded-full border border-on-primary/20">1,800 SQ FT</div>
</div>
<div className="p-8 flex flex-col flex-grow">
<h3 className="font-headline-sm text-headline-sm text-primary mb-2">Corner Vista Retreat</h3>
<p className="text-on-surface-variant text-body-md mb-6 line-clamp-2">Dual-aspect floor-to-ceiling windows flooding the space with natural light and breathtaking twilight vistas.</p>
<div className="flex items-center gap-4 text-on-surface-variant/70 text-sm mb-8">
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">weekend</span> Lounge</span>
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">balcony</span> Terrace</span>
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">room_service</span> 24/7 Service</span>
</div>
<div className="mt-auto flex items-center justify-between border-t border-outline-variant/30 pt-6">
<span className="font-headline-sm text-headline-sm text-primary">$1,200 <span className="text-sm font-body-md text-on-surface-variant font-normal">/ night</span></span>
<button className="text-secondary hover:text-secondary-fixed-dim transition-colors">
<span className="material-symbols-outlined">arrow_forward</span>
</button>
</div>
</div>
</article>
{/* Room Card 3 */}
<article className="group flex flex-col bg-surface-container rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/5">
<div className="relative h-72 overflow-hidden">
<div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" data-alt="Ultra-luxury penthouse bedroom with dark moody lighting, a massive bed, and a private indoor plunge pool overlooking a starlit mountain range." style={{"backgroundImage":"url('https"}}></div>
<div className="absolute top-4 right-4 backdrop-blur-md bg-primary/40 text-on-primary px-3 py-1 text-xs font-label-caps rounded-full border border-on-primary/20">2,500 SQ FT</div>
</div>
<div className="p-8 flex flex-col flex-grow">
<h3 className="font-headline-sm text-headline-sm text-primary mb-2">The Grand Penthouse</h3>
<p className="text-on-surface-variant text-body-md mb-6 line-clamp-2">The pinnacle of luxury. Features a private plunge pool, dedicated butler service, and exclusive access to the wellness roof.</p>
<div className="flex items-center gap-4 text-on-surface-variant/70 text-sm mb-8">
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">pool</span> Plunge Pool</span>
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">person</span> Butler</span>
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">local_bar</span> Wet Bar</span>
</div>
<div className="mt-auto flex items-center justify-between border-t border-outline-variant/30 pt-6">
<span className="font-headline-sm text-headline-sm text-primary">$3,500 <span className="text-sm font-body-md text-on-surface-variant font-normal">/ night</span></span>
<button className="text-secondary hover:text-secondary-fixed-dim transition-colors">
<span className="material-symbols-outlined">arrow_forward</span>
</button>
</div>
</div>
</article>
</div>
</div>
</section>
{/* Amenities Section (Dark Mode aesthetic within section) */}
<section className="w-full py-section-gap px-margin-mobile md:px-margin-desktop bg-primary text-on-primary relative overflow-hidden">
{/* Decorative element */}
<div className="absolute top-0 right-0 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
<div className="max-w-[container-max] mx-auto relative z-10">
<div className="text-center mb-16">
<h2 className="font-headline-md text-headline-md text-secondary-fixed mb-4">Beyond the Suite</h2>
<p className="text-on-primary-container font-body-md max-w-2xl mx-auto">Immerse yourself in experiences designed to rejuvenate the body and inspire the mind.</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
{/* Amenity 1 */}
<div className="relative group h-96 rounded-2xl overflow-hidden cursor-pointer">
<div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" data-alt="A serene infinity pool extending towards a lush green mountain valley under a dramatic sky. Sun loungers line the wooden deck." style={{"backgroundImage":"url('https"}}></div>
<div className="absolute inset-0 bg-primary/40 group-hover:bg-primary/20 transition-colors duration-500"></div>
<div className="absolute inset-0 p-8 flex flex-col justify-end">
<div className="backdrop-blur-md bg-surface-container-lowest/10 border border-secondary/20 p-6 rounded-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
<div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4 text-secondary-fixed">
<span className="material-symbols-outlined">pool</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-primary mb-2">Infinity Edge Pool</h3>
<p className="text-on-primary-container text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 h-0 group-hover:h-auto overflow-hidden">Heated year-round, blurring the lines between water and the valley below.</p>
</div>
</div>
</div>
{/* Amenity 2 */}
<div className="relative group h-96 rounded-2xl overflow-hidden cursor-pointer mt-0 md:mt-12">
<div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" data-alt="A dimly lit, intimate fine dining restaurant with dark oak paneling, gold accents, and a chef plating a beautiful dish in an open kitchen." style={{"backgroundImage":"url('https"}}></div>
<div className="absolute inset-0 bg-primary/40 group-hover:bg-primary/20 transition-colors duration-500"></div>
<div className="absolute inset-0 p-8 flex flex-col justify-end">
<div className="backdrop-blur-md bg-surface-container-lowest/10 border border-secondary/20 p-6 rounded-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
<div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4 text-secondary-fixed">
<span className="material-symbols-outlined">restaurant</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-primary mb-2">Forage &amp; Hearth</h3>
<p className="text-on-primary-container text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 h-0 group-hover:h-auto overflow-hidden">Michelin-starred dining focusing on hyper-local ingredients and ancient fire techniques.</p>
</div>
</div>
</div>
{/* Amenity 3 */}
<div className="relative group h-96 rounded-2xl overflow-hidden cursor-pointer mt-0 md:mt-24">
<div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" data-alt="A tranquil wellness spa interior with natural stone walls, soft candlelight, and a minimalist massage table overlooking a bamboo garden." style={{"backgroundImage":"url('https"}}></div>
<div className="absolute inset-0 bg-primary/40 group-hover:bg-primary/20 transition-colors duration-500"></div>
<div className="absolute inset-0 p-8 flex flex-col justify-end">
<div className="backdrop-blur-md bg-surface-container-lowest/10 border border-secondary/20 p-6 rounded-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
<div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4 text-secondary-fixed">
<span className="material-symbols-outlined">spa</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-primary mb-2">The Silence Spa</h3>
<p className="text-on-primary-container text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 h-0 group-hover:h-auto overflow-hidden">Holistic treatments inspired by the forest, designed to restore absolute balance.</p>
</div>
</div>
</div>
</div>
</div>
</section>
{/* Masonry Gallery */}
<section className="w-full py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-container-low">
<div className="max-w-[container-max] mx-auto">
<div className="flex items-center justify-between mb-12">
<h2 className="font-headline-md text-headline-md text-primary">Visual Journey</h2>
<div className="hidden md:flex gap-4">
<button className="w-10 h-10 rounded-full border border-secondary text-secondary flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-colors"><span className="material-symbols-outlined">arrow_back</span></button>
<button className="w-10 h-10 rounded-full border border-secondary text-secondary flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-colors"><span className="material-symbols-outlined">arrow_forward</span></button>
</div>
</div>
<div className="columns-1 md:columns-3 gap-6 space-y-6">
<div className="relative overflow-hidden rounded-lg group break-inside-avoid">
<img className="w-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Close up of a perfectly poured cocktail on a dark marble bar top, with a roaring fireplace blurred in the background." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlL6Anu8D8uPPe-bP76oSfqfUaeHLuk9nDhUOGPQ0OKJCT2W1imi_GdPPll2dvs2LpIR2aN8XmD8h0hCfxf5EKyZ86Fo07cE9J1HxodY8icA8ypiKLDWAZ9b_X9B-Frg5Xex05ssqY5FrJXtAZ0BI5vv-ygxiwcNaX2FbKXOFmg1p1zbNMl1qiHnCmYNg04LsFtMQ6dWferVn-2c5FixKfr5ToAMMSaSbwk5wuwTrcfIXM2NRAoa01" />
<div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
</div>
<div className="relative overflow-hidden rounded-lg group break-inside-avoid">
<img className="w-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="A couple walking away down a misty, pine-lined path in the early morning, wearing thick knit sweaters." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1PRzo6dzfYi0JLVUmcNYaMaJjgrs2K3XBOgB-sGSecAzgU9cKBVh9V8acQVBx8f5rLhf9WC8UnG1FdqDHGbJw73QSEvcSxYl5KvvnE4JWVsNMzcFILV0V45G_KgdXek_Jss3jgOkHppMKzl-McOlk3_dpE3X2wjcijQA8zBsaY6iIaOiNPH9SKH30yG4E2RDWAJvLEmHBXImHBnfFb434GXdVeo-dmahMzNkhyMKu1dbNkGfwnmOb" />
<div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
</div>
<div className="relative overflow-hidden rounded-lg group break-inside-avoid">
<img className="w-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Detail shot of luxurious textured bedding, a small bedside lamp, and an open book." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0CSHPhQabMC4eQtKPW3FuJTve0Q0R_DCqZCHttbikCvzGZrcRWrZAzF1b_Lw4VhaS-ZwMdQNtEEd07Zx2eG9NRwCyrJ31d7xEnRPX9VDFtphP9rmmgacx6URaRoTflmi6EgW6MJiXlZXtHrKBmX-SYblJF1qFt_EkZPOko0deGLuIibdBA__LUQtuxCfeehYJl6K5DIMjhvy4_UbI1_ctEEjV3ryef7r3Bpll22EYIQ0lJDclAjad" />
<div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
</div>
<div className="relative overflow-hidden rounded-lg group break-inside-avoid">
<img className="w-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Wide shot of the hotel exterior at night, glowing warmly against the dark silhouette of the mountain." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB36CN-uhQaQwN0SJx1AfJ06uvdVmYMDU8l0Je0EBbqGKnT0uj9N6s2oOzXcc-T-xJpCahbubOvaHs-cjB4CEIGYBjn5ScDjcheoJsoqnkVz9bB6jy_qEfG2Mjkh6X0KlYYcnrUKdOEiwwgluGFoj_LMEKwSRkVhcn-dVAI2IBS9utsAj2McxyCxPzMJKP0BQP3v6hQ502VW0z7cUwC9Z4Ocj0AwBr19jpGD69lEYltoXN0O4W0PoVd" />
<div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
</div>
<div className="relative overflow-hidden rounded-lg group break-inside-avoid">
<img className="w-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="A plate of exquisite culinary art, featuring seared scallops with foraging greens and a delicate foam." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCu5lmxHE4I0H0Mh-PZH2JV8pu4ZoThfz-k5HoVEq8pCm9SnZE33OPx4tgjcc4YBa327f7lM9vRjzJLuhEeoR5z9_6y6Nugaklqg9wakso3u7jkIOE-l_vPK8A3xg001jAnmBMVC-Eue0vg0TcUfgZe48I2iElm9DFYKQkyWHY1lgVImjuDILYnAnE7hZAf-_uVJ8BY_RD7MfbJs85LxH5Nn4rMCZSBZi4al-3blOFtmNz1CfYXnhkd" />
<div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
</div>
<div className="relative overflow-hidden rounded-lg group break-inside-avoid">
<img className="w-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="A steaming cup of tea resting on the balcony ledge overlooking a serene, mirror-like lake at dawn." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhclJxgZVofLSq8r3EsZkV4I10qKLB_RwvYBadBFDtiYGBiw6W7AsuMavoJRErDuIm2whN9ovXINgpfxdYg53r5qyzLjVT8WaoG7e9ysbygM-8CWc2Kr8frJlpKMwonHTeDFtWNzLC0iTZDpmF8B-TSbbt6tki10TmSibzFnd0RhnfONhihunBAJNXfTPGJVx6v6F1_FgJ5NcR5THJi_TsqAK_1q79eat6DHMjJZsxye2u9mhIrlME" />
<div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
</div>
</div>
</div>
</section>
</div></main><footer className="w-full bg-primary py-section-gap border-t border-secondary/20"><div className="max-w-[container-max] mx-auto px-margin-desktop grid grid-cols-1 md:grid-cols-4 gap-gutter"><div className="col-span-1"><div className="mb-8 text-secondary font-display-lg text-headline-sm">H</div><p className="text-on-primary-container text-body-md opacity-80">A sanctuary of silence and precision in the heart of the forest.</p></div><div className="col-span-1 flex flex-col gap-4"><h4 className="font-label-caps text-label-caps text-secondary mb-2 uppercase">Location</h4><p className="text-on-primary-container text-body-md">1200 Pine Forest Ridge,<br />Aspen, Colorado 81611</p></div><div className="col-span-1 flex flex-col gap-4"><h4 className="font-label-caps text-label-caps text-secondary mb-2 uppercase">Social</h4><div className="flex gap-6"><span className="material-symbols-outlined text-on-primary hover:text-secondary transition-colors cursor-pointer">public</span><span className="material-symbols-outlined text-on-primary hover:text-secondary transition-colors cursor-pointer">share</span><span className="material-symbols-outlined text-on-primary hover:text-secondary transition-colors cursor-pointer">contact_mail</span></div></div><div className="col-span-1 flex flex-col gap-4"><h4 className="font-label-caps text-label-caps text-secondary mb-2 uppercase">Newsletter</h4><div className="relative border-b border-secondary-fixed-dim pb-2"><input className="bg-transparent border-none text-on-primary font-body-md focus:ring-0 w-full placeholder:text-on-primary/40" placeholder="Email Address" type="email" /><button className="absolute right-0 top-0 text-secondary hover:text-secondary-fixed transition-colors"><span className="material-symbols-outlined">arrow_forward</span></button></div></div></div><div className="max-w-[container-max] mx-auto px-margin-desktop mt-20 pt-8 border-t border-on-primary/10 flex justify-between items-center text-on-primary/40 text-label-caps"><p>© 2024 H HOTEL COLLECTION</p><p>PRIVACY POLICY | TERMS OF SERVICE</p></div></footer>
    </>
  );
}
