import Header from "@/components/Header";

export default function Reviews() {
  return (
    <>
      <Header transparent />
      <main className="w-full"><div className="flex flex-col w-full bg-background min-h-screen">
{/* Hero Section */}
<section className="relative w-full h-[60vh] flex items-center justify-center overflow-hidden -mt-20 pt-20">
<div className="absolute inset-0 z-0">
<img className="w-full h-full object-cover object-center" data-alt="A luxurious hotel room with a breathtaking view of a serene lake and mountains at sunset. Dark green paneled walls, a plush bed with crisp white linens, and large floor-to-ceiling windows leading to a balcony. Ambient warm lighting creates a cozy, elegant atmosphere." src="https://lh3.googleusercontent.com/aida/AP1WRLvXSB9KgqeHUisNNontUGfLKME8z7hATpYcylO7_JtCnF3CI9k3V6sGvKA9c8iaJ-J2cFoaaWYrYJlEoPqb7iQBb_VvEVTVbCCeeBHYD-MAdLQUFiyAWbs8X-PYf2McVdn3NAy67WwuNSw-1Xt6w56byV2Kb87x5JSe0YrftMwXr6aqGu4lzICq1qw00sYXvZ9SbOhdxgiLuVnAEbsfcnYvjZC0Sg9mqOJBNfGw9wBUSyXOnTy5J2c4zw"/>
<div className="absolute inset-0 bg-primary/60 mix-blend-multiply"></div>
<div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>
</div>
<div className="relative z-10 max-w-[container-max] w-full mx-auto px-margin-mobile md:px-margin-desktop text-center flex flex-col items-center">
<h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-primary mb-6">Guest Experiences</h1>
<p className="font-body-lg text-body-lg text-on-primary/80 max-w-2xl mx-auto">Discover the serene moments and impeccable service that define a stay at our sanctuary. Read authentic stories from our esteemed guests.</p>
</div>
</section>
{/* Overview Section */}
<section className="max-w-[container-max] w-full mx-auto px-margin-mobile md:px-margin-desktop py-section-gap">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
{/* Overall Rating */}
<div className="col-span-1 lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left mb-12 lg:mb-0">
<h2 className="font-label-caps text-label-caps text-secondary mb-4 uppercase">Overall Excellence</h2>
<div className="font-display-lg text-display-lg text-on-surface mb-2">4.9<span className="text-headline-md text-on-surface-variant">/5</span></div>
<div className="flex gap-1 mb-4 text-secondary">
<span className="material-symbols-outlined" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="material-symbols-outlined" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="material-symbols-outlined" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="material-symbols-outlined" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="material-symbols-outlined" style={{"fontVariationSettings":"'FILL' 1"}}>star_half</span>
</div>
<p className="font-body-md text-body-md text-on-surface-variant">Based on 342 verified stays</p>
</div>
{/* Category Ratings */}
<div className="col-span-1 lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 pl-0 lg:pl-12 lg:border-l border-outline-variant/30">
<div className="flex flex-col gap-2">
<div className="flex justify-between items-end">
<span className="font-headline-sm text-body-lg text-on-surface">Service</span>
<span className="font-label-caps text-label-caps text-secondary">5.0</span>
</div>
<div className="w-full h-1 bg-surface-variant rounded-full overflow-hidden">
<div className="h-full bg-secondary w-full rounded-full"></div>
</div>
</div>
<div className="flex flex-col gap-2">
<div className="flex justify-between items-end">
<span className="font-headline-sm text-body-lg text-on-surface">Cleanliness</span>
<span className="font-label-caps text-label-caps text-secondary">4.9</span>
</div>
<div className="w-full h-1 bg-surface-variant rounded-full overflow-hidden">
<div className="h-full bg-secondary w-[98%] rounded-full"></div>
</div>
</div>
<div className="flex flex-col gap-2">
<div className="flex justify-between items-end">
<span className="font-headline-sm text-body-lg text-on-surface">Location</span>
<span className="font-label-caps text-label-caps text-secondary">4.8</span>
</div>
<div className="w-full h-1 bg-surface-variant rounded-full overflow-hidden">
<div className="h-full bg-secondary w-[96%] rounded-full"></div>
</div>
</div>
<div className="flex flex-col gap-2">
<div className="flex justify-between items-end">
<span className="font-headline-sm text-body-lg text-on-surface">Dining</span>
<span className="font-label-caps text-label-caps text-secondary">4.9</span>
</div>
<div className="w-full h-1 bg-surface-variant rounded-full overflow-hidden">
<div className="h-full bg-secondary w-[98%] rounded-full"></div>
</div>
</div>
</div>
</div>
</section>
{/* Testimonials & Filters */}
<section className="bg-surface-container py-section-gap">
<div className="max-w-[container-max] mx-auto px-margin-mobile md:px-margin-desktop">
{/* Filtering */}
<div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
<h3 className="font-headline-md text-headline-md text-on-surface">Recent Stories</h3>
<div className="flex flex-wrap justify-center gap-4">
<button className="px-6 py-2 bg-primary text-on-primary font-label-caps text-label-caps rounded-full shadow-md hover:bg-primary-container transition-all">All</button>
<button className="px-6 py-2 bg-transparent border border-outline text-on-surface font-label-caps text-label-caps rounded-full hover:border-secondary hover:text-secondary transition-all">Recent</button>
<button className="px-6 py-2 bg-transparent border border-outline text-on-surface font-label-caps text-label-caps rounded-full hover:border-secondary hover:text-secondary transition-all">Highest Rated</button>
<button className="px-6 py-2 bg-transparent border border-outline text-on-surface font-label-caps text-label-caps rounded-full hover:border-secondary hover:text-secondary transition-all">With Photos</button>
</div>
</div>
{/* Reviews Grid */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
{/* Review Card 1 (Text) */}
<div className="bg-surface p-8 rounded-xl shadow-sm hover:-translate-y-1 transition-transform duration-300 flex flex-col justify-between group relative overflow-hidden">
<div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
<img className="w-16 h-16 object-contain" data-alt="Majestic Verdure gold 'H' logo in a double circle." src="https://lh3.googleusercontent.com/aida/AP1WRLteXnDhhdqdMUHY97iAE-n3tI14qT0snYKA7854O4wCJsexJFh_x-fi5ZmRx4RCS9kUQzVukDg5EpZ4foUp_RTfAadB8RvsB3Mg3bWMq0sLsUEWCParFnM-gJcRGTm1TVE7_qva_nnulehiWvPWaJDS-zUjV5cqeBeoixLYWY6mdW80r3dLb49FE7vnpUrGnBQQ9rdSWtpPRTO00xCnP0peNPho27af0JHc_GGbmJbzd-mnW6wwNxToqFs"/>
</div>
<div>
<div className="flex justify-between items-start mb-6">
<div className="flex gap-1 text-secondary">
<span className="material-symbols-outlined text-[20px]" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
</div>
<span className="font-label-caps text-[10px] text-on-surface-variant flex items-center gap-1"><span className="material-symbols-outlined text-[14px] text-primary">check_circle</span> VERIFIED</span>
</div>
<h4 className="font-headline-sm text-headline-sm text-on-surface mb-4">"A profound sense of peace."</h4>
<p className="font-body-md text-body-md text-on-surface-variant mb-8 line-clamp-4">From the moment we arrived, the attention to detail was staggering. The architecture perfectly frames the natural surroundings, and the silence is truly golden. The culinary experience at the main restaurant was a journey in itself.</p>
</div>
<div className="flex items-center gap-4">
<div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-headline-sm text-primary">E</div>
<div>
<div className="font-label-caps text-label-caps text-on-surface">Eleanor V.</div>
<div className="font-body-md text-[12px] text-on-surface-variant">Stayed October 2023</div>
</div>
</div>
</div>
{/* Review Card 2 (Photo) */}
<div className="bg-surface rounded-xl shadow-sm hover:-translate-y-1 transition-transform duration-300 flex flex-col group overflow-hidden">
<div className="h-48 w-full relative">
<div className="w-full h-full bg-cover bg-center" data-alt="A beautifully plated fine dining dish featuring seared scallops with a vibrant green puree and delicate microgreens, set against a dark, moody table setting." style={{"backgroundImage":"url('https"}}></div>
<div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
<div className="absolute bottom-4 left-4 flex gap-1 text-secondary">
<span className="material-symbols-outlined text-[20px]" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
</div>
</div>
<div className="p-8 flex-1 flex flex-col justify-between">
<div>
<h4 className="font-headline-sm text-body-lg text-on-surface mb-3">"Culinary Perfection"</h4>
<p className="font-body-md text-body-md text-on-surface-variant mb-6 line-clamp-3">The tasting menu was an absolute revelation. Every dish was a work of art, perfectly paired with selections from the sommelier. A truly memorable evening.</p>
</div>
<div className="flex items-center gap-4 mt-auto">
<div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-headline-sm text-primary">M</div>
<div>
<div className="font-label-caps text-label-caps text-on-surface">Marcus T.</div>
<div className="font-body-md text-[12px] text-on-surface-variant">Stayed September 2023</div>
</div>
</div>
</div>
</div>
{/* Review Card 3 (Text) */}
<div className="bg-surface p-8 rounded-xl shadow-sm hover:-translate-y-1 transition-transform duration-300 flex flex-col justify-between group relative overflow-hidden">
<div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
<img className="w-16 h-16 object-contain" data-alt="Majestic Verdure gold 'H' logo in a double circle." src="https://lh3.googleusercontent.com/aida/AP1WRLteXnDhhdqdMUHY97iAE-n3tI14qT0snYKA7854O4wCJsexJFh_x-fi5ZmRx4RCS9kUQzVukDg5EpZ4foUp_RTfAadB8RvsB3Mg3bWMq0sLsUEWCParFnM-gJcRGTm1TVE7_qva_nnulehiWvPWaJDS-zUjV5cqeBeoixLYWY6mdW80r3dLb49FE7vnpUrGnBQQ9rdSWtpPRTO00xCnP0peNPho27af0JHc_GGbmJbzd-mnW6wwNxToqFs"/>
</div>
<div>
<div className="flex justify-between items-start mb-6">
<div className="flex gap-1 text-secondary">
<span className="material-symbols-outlined text-[20px]" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px] text-outline-variant" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
</div>
<span className="font-label-caps text-[10px] text-on-surface-variant flex items-center gap-1"><span className="material-symbols-outlined text-[14px] text-primary">check_circle</span> VERIFIED</span>
</div>
<h4 className="font-headline-sm text-headline-sm text-on-surface mb-4">"Exceptional Spa"</h4>
<p className="font-body-md text-body-md text-on-surface-variant mb-8 line-clamp-4">The wellness facilities are unmatched. Waking up to the mist over the pines before a massage was exactly the reset I needed. Only giving 4 stars because the pool area got a bit crowded on Saturday.</p>
</div>
<div className="flex items-center gap-4">
<div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-headline-sm text-primary">S</div>
<div>
<div className="font-label-caps text-label-caps text-on-surface">Sarah J.</div>
<div className="font-body-md text-[12px] text-on-surface-variant">Stayed August 2023</div>
</div>
</div>
</div>
</div>
<div className="mt-12 text-center">
<button className="px-8 py-3 bg-transparent border border-secondary text-secondary font-label-caps text-label-caps tracking-widest hover:bg-secondary hover:text-on-secondary transition-all">LOAD MORE STORIES</button>
</div>
</div>
</section>
{/* Share Your Story Form */}
<section className="max-w-[container-max] w-full mx-auto px-margin-mobile md:px-margin-desktop py-section-gap">
<div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter items-center">
{/* Visual Side */}
<div className="relative h-[500px] rounded-xl overflow-hidden shadow-xl hidden lg:block">
<div className="w-full h-full bg-cover bg-center" data-alt="A tranquil corner of a luxurious hotel lounge, featuring a plush velvet armchair, a sleek brass reading lamp, and a small side table with a glass of red wine, overlooking a misty forest through a large window." style={{"backgroundImage":"url('https"}}></div>
<div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px]"></div>
<div className="absolute bottom-12 left-12 right-12 p-8 bg-surface/90 backdrop-blur-md rounded-lg border border-secondary/20">
<h3 className="font-headline-md text-headline-sm text-primary mb-2">Your legacy is our narrative.</h3>
<p className="font-body-md text-body-md text-on-surface-variant">We value the reflections of our guests. Share your moments of tranquility and refinement.</p>
</div>
</div>
{/* Form Side */}
<div className="lg:pl-12">
<h2 className="font-display-lg text-headline-md md:text-display-lg-mobile text-on-surface mb-8">Share Your Experience</h2>
<form className="flex flex-col gap-8">
{/* Rating Selection */}
<div>
<label className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-4 block">Overall Rating</label>
<div className="flex gap-2 text-outline-variant cursor-pointer">
<span className="material-symbols-outlined text-[32px] hover:text-secondary transition-colors" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[32px] hover:text-secondary transition-colors" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[32px] hover:text-secondary transition-colors" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[32px] hover:text-secondary transition-colors" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[32px] hover:text-secondary transition-colors" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
<div className="relative border-b border-surface-variant focus-within:border-secondary transition-colors pb-2">
<input className="w-full bg-transparent border-none focus:ring-0 font-body-md text-on-surface placeholder:text-on-surface/40 p-0" placeholder="First Name" type="text"/>
</div>
<div className="relative border-b border-surface-variant focus-within:border-secondary transition-colors pb-2">
<input className="w-full bg-transparent border-none focus:ring-0 font-body-md text-on-surface placeholder:text-on-surface/40 p-0" placeholder="Last Initial" type="text"/>
</div>
</div>
<div className="relative border-b border-surface-variant focus-within:border-secondary transition-colors pb-2">
<input className="w-full bg-transparent border-none focus:ring-0 font-headline-sm text-on-surface placeholder:text-on-surface/40 p-0" placeholder="Title of your review" type="text"/>
</div>
<div className="relative border-b border-surface-variant focus-within:border-secondary transition-colors pb-2">
<textarea className="w-full bg-transparent border-none focus:ring-0 font-body-md text-on-surface placeholder:text-on-surface/40 p-0 resize-none" placeholder="Tell us about your stay..." rows={4}></textarea>
</div>
{/* Image Upload Mock */}
<div className="border border-dashed border-outline-variant rounded-lg p-8 flex flex-col items-center justify-center gap-4 hover:border-secondary transition-colors cursor-pointer bg-surface-container/50">
<span className="material-symbols-outlined text-secondary text-[32px]">add_a_photo</span>
<span className="font-label-caps text-label-caps text-on-surface-variant">Add Photos (Optional)</span>
</div>
<button className="px-8 py-4 bg-primary text-on-primary font-label-caps text-label-caps tracking-widest hover:bg-secondary transition-colors mt-4 self-start shadow-md hover:-translate-y-1" type="button">SUBMIT REVIEW</button>
</form>
</div>
</div>
</section>
</div></main><footer className="w-full bg-primary py-section-gap border-t border-secondary/20"><div className="max-w-[container-max] mx-auto px-margin-desktop grid grid-cols-1 md:grid-cols-4 gap-gutter"><div className="col-span-1"><div className="mb-8 text-secondary font-display-lg text-headline-sm">H</div><p className="text-on-primary-container text-body-md opacity-80">A sanctuary of silence and precision in the heart of the forest.</p></div><div className="col-span-1 flex flex-col gap-4"><h4 className="font-label-caps text-label-caps text-secondary mb-2 uppercase">Location</h4><p className="text-on-primary-container text-body-md">1200 Pine Forest Ridge,<br/>Aspen, Colorado 81611</p></div><div className="col-span-1 flex flex-col gap-4"><h4 className="font-label-caps text-label-caps text-secondary mb-2 uppercase">Social</h4><div className="flex gap-6"><span className="material-symbols-outlined text-on-primary hover:text-secondary transition-colors cursor-pointer">public</span><span className="material-symbols-outlined text-on-primary hover:text-secondary transition-colors cursor-pointer">share</span><span className="material-symbols-outlined text-on-primary hover:text-secondary transition-colors cursor-pointer">contact_mail</span></div></div><div className="col-span-1 flex flex-col gap-4"><h4 className="font-label-caps text-label-caps text-secondary mb-2 uppercase">Newsletter</h4><div className="relative border-b border-secondary-fixed-dim pb-2"><input className="bg-transparent border-none text-on-primary font-body-md focus:ring-0 w-full placeholder:text-on-primary/40" placeholder="Email Address" type="email"/><button className="absolute right-0 top-0 text-secondary hover:text-secondary-fixed transition-colors"><span className="material-symbols-outlined">arrow_forward</span></button></div></div></div><div className="max-w-[container-max] mx-auto px-margin-desktop mt-20 pt-8 border-t border-on-primary/10 flex justify-between items-center text-on-primary/40 text-label-caps"><p>© 2024 H HOTEL COLLECTION</p><p>PRIVACY POLICY | TERMS OF SERVICE</p></div></footer>
    </>
  );
}
