// app/work/page.tsx
'use client'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const slides = [
  { t: 'Porto Nave', d: 'Redesign com foco em a11y', img: 'https://images.unsplash.com/photo-1522199710521-72d69614c702?q=80&w=1600' },
  { t: 'Oacy Veronesi', d: 'Cursos e SEO', img: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600' },
  { t: 'Cuidado Global', d: 'Comunidade RTA', img: 'https://images.unsplash.com/photo-1552581234-26160f608093?q=80&w=1600' },
]

export default function Page() {
  return (
    <section className="mx-auto max-w-7xl px-0 md:px-4 py-16">
      <h1 className="px-4 text-4xl font-semibold">Projetos</h1>
      <div className="mt-8 rounded-2xl overflow-hidden border border-white/10">
        <Swiper modules={[Navigation, Pagination, Autoplay]} navigation pagination={{ clickable: true }}
                autoplay={{ delay: 3200, disableOnInteraction: false }}>
          {slides.map((s) => (
            <SwiperSlide key={s.t}>
              <div className="relative h-[60vh]">
                <img src={s.img} alt={s.t} className="object-cover w-full h-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 p-6">
                  <h3 className="text-2xl font-medium">{s.t}</h3>
                  <p className="text-neutral-300">{s.d}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="mt-10 grid md:grid-cols-3 gap-6 px-4">
        {slides.map((s) => (
          <div key={s.t} className="rounded-2xl overflow-hidden border border-white/10 bg-white/5">
            <img src={s.img} alt="" className="aspect-video object-cover w-full" />
            <div className="p-4">
              <h4 className="font-medium">{s.t}</h4>
              <p className="text-sm text-neutral-400">{s.d}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}