import React from 'react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased overflow-x-hidden scroll-smooth">
      
      {/* 1. NAV BAR */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-slate-900 bg-slate-950/80">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent hover:opacity-90 transition-opacity">
            <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
            <span>Nova.ai</span>
          </Link>

          {/* Kengaytirilgan Menyu Navigatsiyasi */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Xususiyatlar</a>
            <a href="#steps" className="hover:text-white transition-colors">Bosqichlar</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Fikrlar</a>
            <a href="#pricing" className="hover:text-white transition-colors">Tariflar</a>
            <a href="#faq" className="hover:text-white transition-colors">Savollar</a>
          </nav>

          {/* Kirish tugmasi */}
          <Link 
            href="/register" 
            className="px-5 py-2 text-sm font-medium rounded-full bg-indigo-600 hover:bg-indigo-500 transition-all text-white shadow-md shadow-indigo-600/20"
          >
            Boshlash
          </Link>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative pt-36 pb-24 md:pt-44 md:pb-32 flex flex-col items-center justify-center text-center px-6">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[500px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold mb-6">
          ✨ Kengaytirilgan Enterprise nashri (2026)
        </div>

        <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight max-w-5xl leading-[1.15] text-white">
          G'oyalaringizni real <br />
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Biznes va Mahsulotga
          </span> aylantiring
        </h1>

        <p className="mt-6 text-base md:text-xl text-slate-400 max-w-2xl leading-relaxed">
          Hech qanday ortiqcha yuklamalarsiz ishlovchi, yuqori konversiyali va tezkor Next.js bosh sahifa andozasi.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link 
            href="/get-started" 
            className="px-8 py-4 rounded-full bg-indigo-600 hover:bg-indigo-500 font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all hover:-translate-y-0.5 text-center"
          >
            Loyihani boshlash
          </Link>
          <a 
            href="#features" 
            className="px-8 py-4 rounded-full border border-slate-800 bg-slate-900/40 hover:bg-slate-900 font-semibold text-slate-300 hover:text-white transition-all text-center"
          >
            Imkoniyatlar bilan tanishish
          </a>
        </div>
      </section>

      {/* 3. XUSUSIYATLAR SECTION */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-24 border-t border-slate-900 scroll-mt-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Nega aynan Nova.ai texnologiyasi?</h2>
          <p className="mt-4 text-slate-400">Biznesingizni keyingi bosqichga olib chiquvchi eng so'nggi imkoniyatlar jamlanmasi.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl border border-slate-900 bg-slate-950/40 hover:border-indigo-500/20 transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="mt-6 text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">Maksimal Tezkorlik</h3>
            <p className="mt-3 text-slate-400 leading-relaxed">
              Vercel Serverless platformasi yordamida sahifalar butun dunyo bo'ylab millisoniyalarda ochiladi.
            </p>
          </div>

          <div className="p-8 rounded-3xl border border-slate-900 bg-slate-950/40 hover:border-cyan-500/20 transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="mt-6 text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">Ishonchli Himoya</h3>
            <p className="mt-3 text-slate-400 leading-relaxed">
              Ma'lumotlar to'liq shifrlangan va eng so'nggi xavfsizlik protokollari bilan himoyalangan.
            </p>
          </div>

          <div className="p-8 rounded-3xl border border-slate-900 bg-slate-950/40 hover:border-purple-500/20 transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="mt-6 text-xl font-bold text-white group-hover:text-purple-400 transition-colors">Chuqur Analitika</h3>
            <p className="mt-3 text-slate-400 leading-relaxed">
              Foydalanuvchilaringiz harakatlarini tushunarli va batafsil hisobotlar orqali kuzatib boring.
            </p>
          </div>
        </div>
      </section>

      {/* 4. YANGI BO'LIM: BOSQICHLAR (HOW IT WORKS) */}
      <section id="steps" className="max-w-7xl mx-auto px-6 py-24 border-t border-slate-900 scroll-mt-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Ishlash Tizimi Juda Oddiy</h2>
          <p className="mt-4 text-slate-400">Atigi 3 qadamda to'liq tayyor tizimga ega bo'ling.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Qadam 1 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-2xl font-bold text-indigo-400 mb-6 shadow-inner">
              01
            </div>
            <h3 className="text-xl font-bold text-white">Ro'yxatdan o'ting</h3>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-xs">
              Sizga mos bo'lgan tarifni tanlab, o'z hisobingizni yarating.
            </p>
          </div>

          {/* Qadam 2 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-2xl font-bold text-cyan-400 mb-6 shadow-inner">
              02
            </div>
            <h3 className="text-xl font-bold text-white">Loyihani sozlang</h3>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-xs">
              O'zingizga qulay boshqaruv paneli orqali ma'lumotlarni kiriting.
            </p>
          </div>

          {/* Qadam 3 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-2xl font-bold text-purple-400 mb-6 shadow-inner">
              03
            </div>
            <h3 className="text-xl font-bold text-white">Natijani oling</h3>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-xs">
              Loyihangiz bir zumda internet tarmog'ida muvaffaqiyatli ishga tushadi.
            </p>
          </div>
        </div>
      </section>

      {/* 5. STATISTIKA SECTION */}
      <section id="stats" className="border-t border-slate-900 bg-slate-950/20 py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl md:text-5xl font-extrabold text-white">99.9%</div>
            <p className="mt-2 text-xs md:text-sm text-slate-500 uppercase tracking-wider font-semibold">Uptime</p>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-extrabold text-white">15K+</div>
            <p className="mt-2 text-xs md:text-sm text-slate-500 uppercase tracking-wider font-semibold">Mijozlar</p>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-extrabold text-white">&lt; 30ms</div>
            <p className="mt-2 text-xs md:text-sm text-slate-500 uppercase tracking-wider font-semibold">Kechikish</p>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-extrabold text-white">24/7</div>
            <p className="mt-2 text-xs md:text-sm text-slate-500 uppercase tracking-wider font-semibold">Yordam</p>
          </div>
        </div>
      </section>

      {/* 6. YANGI BO'LIM: MIJOZLAR FIKRLARI (TESTIMONIALS) */}
      <section id="testimonials" className="max-w-7xl mx-auto px-6 py-24 border-t border-slate-900 scroll-mt-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Mijozlarimiz Biz Haqimizda</h2>
          <p className="mt-4 text-slate-400">Bizga ishonch bildirgan va muvaffaqiyatga erishgan insonlar fikri.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Fikr 1 */}
          <div className="p-8 rounded-3xl border border-slate-900 bg-slate-950/40 flex flex-col justify-between">
            <p className="text-slate-300 italic leading-relaxed">
              "Ushbu andoza yordamida loyihamizni ishga tushirganimizdan so'ng yuklanish tezligimiz 3 barobar oshdi. Next.js va TSX arxitekturasi juda ideal ishlangan."
            </p>
            <div className="mt-6 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center font-bold text-indigo-400">
                SD
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Sardor Daminov</h4>
                <p className="text-xs text-slate-500">SaaS asoschisi</p>
              </div>
            </div>
          </div>

          {/* Fikr 2 */}
          <div className="p-8 rounded-3xl border border-slate-900 bg-slate-950/40 flex flex-col justify-between">
            <p className="text-slate-300 italic leading-relaxed">
              "Hech qanday qo'shimcha kod yozishga ehtiyoj qolmadi. Hamma narsa juda tushunarli, tez va asosiysi mobil qurilmalarda ham juda chiroyli ko'rinadi."
            </p>
            <div className="mt-6 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center font-bold text-cyan-400">
                NM
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Nargiza Mahmudova</h4>
                <p className="text-xs text-slate-500">UI/UX Dizayner</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TARIFLAR (PRICING) SECTION */}
      <section id="pricing" className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-900 scroll-mt-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Moslashuvchan Tariflar</h2>
          <p className="mt-4 text-slate-400">O'zingizga mos tarifni tanlang va hoziroq boshlang.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Tarif 1 */}
          <div className="p-8 rounded-3xl border border-slate-900 bg-slate-950/40 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-300">Boshlang'ich</h3>
              <p className="mt-4 text-4xl font-extrabold text-white">$0</p>
              <p className="mt-2 text-sm text-slate-500">Abadiy bepul sinov versiyasi</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-400">
                <li className="flex items-center gap-2">✓ Asosiy funksiyalar</li>
                <li className="flex items-center gap-2">✓ Jamiyat ko'magi</li>
              </ul>
            </div>
            <Link 
              href="/register" 
              className="mt-8 block w-full py-3 px-4 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-900 text-center text-sm font-semibold text-white transition-all"
            >
              Bepul boshlash
            </Link>
          </div>

          {/* Tarif 2 */}
          <div className="p-8 rounded-3xl border border-indigo-500/30 bg-indigo-500/5 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl">Ommabop</div>
            <div>
              <h3 className="text-lg font-bold text-indigo-300">Professional</h3>
              <p className="mt-4 text-4xl font-extrabold text-white">$19<span className="text-sm font-normal text-slate-500">/oy</span></p>
              <p className="mt-2 text-sm text-slate-500">Cheksiz imkoniyatlar bilan</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-400">
                <li className="flex items-center gap-2 text-indigo-300">✓ Cheksiz loyihalar</li>
                <li className="flex items-center gap-2 text-indigo-300">✓ 24/7 Premium yordam</li>
                <li className="flex items-center gap-2 text-indigo-300">✓ API ulash imkoniyati</li>
              </ul>
            </div>
            <Link 
              href="/checkout" 
              className="mt-8 block w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-center text-sm font-semibold text-white transition-all shadow-md shadow-indigo-600/20"
            >
              Hozir xarid qilish
            </Link>
          </div>
        </div>
      </section>

      {/* 8. YANGI BO'LIM: FAQ SECTION */}
      <section id="faq" className="max-w-4xl mx-auto px-6 py-24 border-t border-slate-900 scroll-mt-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white">Ko'p Beriladigan Savollar</h2>
          <p className="mt-4 text-slate-400">Loyihaga oid eng asosiy savollarga javoblar.</p>
        </div>

        <div className="space-y-6">
          {/* Savol 1 */}
          <div className="p-6 rounded-2xl border border-slate-900 bg-slate-950/40">
            <h4 className="text-md font-bold text-white">Sinflarni o'zgartirish osonmi?</h4>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              Ha, sahifada faqat standart Tailwind CSS ishlatilganligi sababli istalgan rang yoki o'lchamlarni sinflar nomini o'zgartirish orqali tezda sozlay olasiz.
            </p>
          </div>

          {/* Savol 2 */}
          <div className="p-6 rounded-2xl border border-slate-900 bg-slate-950/40">
            <h4 className="text-md font-bold text-white">Loyiha TypeScript bilan to'liq mos keladimi?</h4>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              Albatta, andoza to'liq TypeScript (TSX) formatida va hech qanday tip xatoliklarisiz ishlaydi.
            </p>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="border-t border-slate-900 bg-slate-950 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-sm text-slate-500">
            © 2026 Nova.ai. Barcha huquqlar himoyalangan.
          </div>
          <div className="flex gap-6 text-sm text-slate-500">
            <Link href="/privacy" className="hover:text-slate-300 transition-colors">Maxfiylik siyosati</Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">Foydalanish shartlari</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}