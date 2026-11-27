import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin, Calendar, Users, ChevronDown, Wheat, Fish, Milk,
  Map, Route, Clock, Star, ArrowRight, Phone, Mail,
  Mountain, UtensilsCrossed, Camera, TreePine, Menu, X
} from 'lucide-react';

// ============ DATA ============
const routePoints = [
  {
    id: 'krasnoyarsk',
    name: 'Красноярск',
    subtitle: 'Точка сбора',
    description: 'Место начала путешествия. Сбор группы, инструктаж, знакомство с гидом.',
    icon: '🏙️',
    details: ['Сбор группы в 07:30', 'Инструктаж по безопасности', 'Знакомство с программой'],
    x: 62, y: 42,
    color: '#2d5016'
  },
  {
    id: 'nazarovskoe',
    name: 'ЗАО «Назаровское»',
    subtitle: 'Молочное хозяйство',
    description: 'Индустриальное молочное хозяйство и растениеводство. Экскурсия по ферме, дегустация молочной продукции, «обед с фермером».',
    icon: '🐄',
    details: ['Молочная ферма', 'Растениеводство', 'Дегустация', 'Обед с фермером'],
    x: 32, y: 48,
    color: '#d4a017'
  },
  {
    id: 'pomestye',
    name: '«Поместье Предгорное»',
    subtitle: 'Крафтовая сыроварня',
    description: 'Сыроварня крафтового типа в предгорной зоне. Мастер-класс по сыроварению, дегустация сыров, обед из локальных продуктов.',
    icon: '🧀',
    details: ['Экскурсия по сыроварне', 'Мастер-класс', 'Дегустация сыров', 'Локальная кухня'],
    x: 40, y: 68,
    color: '#c4723a'
  },
  {
    id: 'forel',
    name: 'Форелевое хозяйство',
    subtitle: 'Район Саяно-Шушенской ГЭС',
    description: 'Аквакультура в уникальных природных условиях. Экскурсия, рыбалка, дегустация форели, ужин и ночёвка.',
    icon: '🐟',
    details: ['Экскурсия по хозяйству', 'Рыбалка', 'Дегустация форели', 'Ночёвка у водохранилища'],
    x: 35, y: 82,
    color: '#1a6b8a'
  }
];

const routePath = "M 370,231 C 320,238 260,248 192,264 C 175,290 195,340 240,374 C 250,400 230,430 210,451";

const programDays = [
  {
    day: 'День 1',
    title: 'От поля до сыроварни',
    events: [
      { time: '07:30', text: 'Сбор группы, инструктаж, выезд из Красноярска', icon: '🚌' },
      { time: '11:00–13:30', text: 'ЗАО «Назаровское»: экскурсия, дегустация, обед с фермером', icon: '🐄' },
      { time: '13:30–18:30', text: 'Переезд через живописные пейзажи', icon: '🛤️' },
      { time: '18:30–20:00', text: '«Поместье Предгорное»: экскурсия, мастер-класс, дегустация сыров', icon: '🧀' },
      { time: '21:00', text: 'Ужин, свободное время, ночёвка', icon: '🌙' },
    ]
  },
  {
    day: 'День 2',
    title: 'Форель и Саяны',
    events: [
      { time: '08:00–09:00', text: 'Завтрак с видом на предгорья', icon: '☀️' },
      { time: '09:30–12:30', text: 'Форелевое хозяйство: экскурсия, рыбалка, дегустация', icon: '🐟' },
      { time: '12:30–14:00', text: 'Обед: уха и блюда из свежей форели', icon: '🍽️' },
      { time: '14:00–15:00', text: 'Покупка продукции, сувениры, свободное время', icon: '🛍️' },
      { time: '15:00–20:00', text: 'Возвращение в Красноярск', icon: '🏙️' },
    ]
  }
];

const features = [
  { icon: <Wheat className="w-6 h-6" />, title: 'От фермы до стола', desc: 'Проследите путь продукта от выращивания до готового блюда' },
  { icon: <UtensilsCrossed className="w-6 h-6" />, title: 'Гастрономия', desc: 'Дегустации, мастер-классы, обед из локальных продуктов' },
  { icon: <Mountain className="w-6 h-6" />, title: 'Природа Саян', desc: 'Виды гор, водохранилище, предгорные пейзажи' },
  { icon: <Camera className="w-6 h-6" />, title: 'Интерактив', desc: 'Рыбалка, кормление животных, фотосессии' },
  { icon: <TreePine className="w-6 h-6" />, title: '3 типа производств', desc: 'Молочная ферма, сыроварня, форелевое хозяйство' },
  { icon: <Users className="w-6 h-6" />, title: 'Семейный формат', desc: 'Подходит для семей с детьми и корпоративных групп' },
];

// ============ COMPONENTS ============

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/90 backdrop-blur-lg shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2">
          <span className="text-2xl">🌾</span>
          <span className={`font-bold text-lg transition-colors ${scrolled ? 'text-primary' : 'text-white'}`}>
            От фермы до стола
          </span>
        </a>
        
        <div className="hidden md:flex items-center gap-8">
          {['О проекте', 'Карта', 'Программа', 'Участники'].map((item, i) => (
            <a
              key={i}
              href={`#${['about', 'map', 'program', 'participants'][i]}`}
              className={`text-sm font-medium transition-all hover:opacity-80 ${
                scrolled ? 'text-gray-700 hover:text-primary' : 'text-white/90 hover:text-white'
              }`}
            >
              {item}
            </a>
          ))}
          <a
            href="#booking"
            className="bg-accent text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-accent-light transition-all hover:scale-105 shadow-lg"
          >
            Забронировать
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2"
        >
          {mobileOpen ? <X className={scrolled ? 'text-gray-800' : 'text-white'} /> : <Menu className={scrolled ? 'text-gray-800' : 'text-white'} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-lg border-t"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {['О проекте', 'Карта', 'Программа', 'Участники'].map((item, i) => (
                <a
                  key={i}
                  href={`#${['about', 'map', 'program', 'participants'][i]}`}
                  onClick={() => setMobileOpen(false)}
                  className="text-gray-700 font-medium py-2"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 hero-gradient animate-gradient" />
      
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/3 rounded-full blur-3xl" />
      </div>

      {/* Floating icons */}
      <motion.div
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-32 right-20 text-5xl opacity-20 hidden lg:block select-none pointer-events-none"
      >
        🧀
      </motion.div>
      <motion.div
        animate={{ y: [10, -10, 10] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-40 left-20 text-5xl opacity-20 hidden lg:block select-none pointer-events-none"
      >
        🐟
      </motion.div>
      <motion.div
        animate={{ y: [-8, 8, -8] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-48 left-40 text-4xl opacity-15 hidden lg:block select-none pointer-events-none"
      >
        🌾
      </motion.div>



      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block bg-white/10 backdrop-blur-sm text-white/90 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-white/20">
            🌿 Гастрономический агротур по Красноярскому краю
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
        >
          От фермы
          <br />
          <span className="text-accent-light">до стола</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Двухдневное путешествие по Красноярскому краю: молочные фермы, крафтовые сыроварни,
          форелевые хозяйства и величие Саян
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#map"
            className="bg-accent hover:bg-accent-light text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:scale-105 shadow-xl shadow-accent/30 flex items-center gap-2"
          >
            <Map className="w-5 h-5" />
            Смотреть маршрут
          </a>
          <a
            href="#about"
            className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all border border-white/30 backdrop-blur-sm flex items-center gap-2"
          >
            Узнать больше
            <ChevronDown className="w-5 h-5" />
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
        >
          {[
            { value: '2', label: 'дня' },
            { value: '4', label: 'локации' },
            { value: '3', label: 'производства' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white">{stat.value}</div>
              <div className="text-white/60 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="w-8 h-8 text-white/50" />
      </motion.div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 bg-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">О проекте</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6">
            Гастрономический агротур
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
            Уникальный маршрут по Красноярскому краю, объединяющий посещение действующих сельхозпредприятий,
            фермерских хозяйств и перерабатывающих производств с дегустациями, мастер-классами
            и погружением в сельский быт.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 mb-4">
                {feature.icon}
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Key info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Ключевая идея</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Проследить путь продукта «от фермы до стола»: от выращивания/вылова сырья
                до готового блюда в ресторане или на фермерской кухне. Три типа агропроизводств
                в одном маршруте — индустриальное молочное хозяйство, крафтовая сыроварня
                и аквакультура в уникальных природных условиях.
              </p>
              <div className="flex flex-wrap gap-3">
                {['Гастрономия', 'Природа', 'Образование', 'Интерактив'].map((tag, i) => (
                  <span key={i} className="bg-sage-light/30 text-primary px-4 py-2 rounded-full text-sm font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: <Calendar className="w-5 h-5" />, value: '2 дня', label: 'Продолжительность' },
                { icon: <Users className="w-5 h-5" />, value: '15–25', label: 'Человек в группе' },
                { icon: <Route className="w-5 h-5" />, value: '~800 км', label: 'Протяжённость' },
                { icon: <Star className="w-5 h-5" />, value: '4', label: 'Ключевые точки' },
              ].map((item, i) => (
                <div key={i} className="bg-cream rounded-2xl p-5 text-center">
                  <div className="text-primary mb-2 flex justify-center">{item.icon}</div>
                  <div className="text-xl font-bold text-gray-900">{item.value}</div>
                  <div className="text-gray-500 text-xs mt-1">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function InteractiveMap() {
  const [activePoint, setActivePoint] = useState<string | null>(null);
  const [hoveredPoint, setHoveredPoint] = useState<string | null>(null);

  return (
    <section id="map" className="py-24 px-6 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-sage/5 rounded-full" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/5 rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Интерактивная карта</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6">
            Маршрут путешествия
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Наведите на точки на карте, чтобы узнать подробнее о каждом объекте маршрута
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative bg-gradient-to-br from-sage/5 to-cream rounded-3xl p-4 md:p-8 shadow-sm border border-gray-100"
        >
          {/* Map SVG */}
          <div className="relative w-full max-w-4xl mx-auto">
            <svg
              viewBox="0 0 600 550"
              className="w-full h-auto"
              style={{ filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.05))' }}
            >
              {/* Krasnoyarsk Krai outline */}
              <defs>
                <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#e8f0e0" />
                  <stop offset="50%" stopColor="#dde9d2" />
                  <stop offset="100%" stopColor="#d4e4c8" />
                </linearGradient>
                <linearGradient id="borderGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7a9e7e" />
                  <stop offset="100%" stopColor="#4a7c23" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <pattern id="terrainPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="10" cy="10" r="0.5" fill="#7a9e7e" opacity="0.15" />
                </pattern>
              </defs>

              {/* Krai territory - more detailed shape resembling Krasnoyarsk Krai */}
              <path
                d="M 100,50 C 130,38 180,32 230,30 C 280,28 330,32 380,40 C 430,48 470,60 500,80 C 520,95 540,115 550,140 C 558,165 555,195 545,220 C 535,250 520,275 500,300 C 485,320 465,345 445,365 C 425,385 400,405 375,420 C 350,435 320,450 290,460 C 260,470 230,478 200,480 C 170,482 145,475 125,460 C 105,445 90,425 80,400 C 70,375 62,345 58,315 C 54,285 55,255 60,225 C 65,195 72,165 78,140 C 84,115 90,90 95,70 C 97,60 100,50 100,50 Z"
                fill="url(#mapGradient)"
                stroke="url(#borderGradient)"
                strokeWidth="2.5"
                opacity="0.9"
              />
              {/* Terrain texture overlay */}
              <path
                d="M 100,50 C 130,38 180,32 230,30 C 280,28 330,32 380,40 C 430,48 470,60 500,80 C 520,95 540,115 550,140 C 558,165 555,195 545,220 C 535,250 520,275 500,300 C 485,320 465,345 445,365 C 425,385 400,405 375,420 C 350,435 320,450 290,460 C 260,470 230,478 200,480 C 170,482 145,475 125,460 C 105,445 90,425 80,400 C 70,375 62,345 58,315 C 54,285 55,255 60,225 C 65,195 72,165 78,140 C 84,115 90,90 95,70 C 97,60 100,50 100,50 Z"
                fill="url(#terrainPattern)"
              />

              {/* Yenisei river */}
              <path
                d="M 320,55 C 330,90 340,130 350,170 C 355,200 358,230 360,260 C 362,290 360,320 355,350 C 350,380 340,410 330,440"
                fill="none"
                stroke="#7ab3cc"
                strokeWidth="2.5"
                opacity="0.4"
                strokeLinecap="round"
              />
              {/* Tributary */}
              <path
                d="M 200,180 C 230,200 260,220 290,240 C 310,252 330,260 350,265"
                fill="none"
                stroke="#7ab3cc"
                strokeWidth="1.5"
                opacity="0.3"
                strokeLinecap="round"
              />

              {/* Mountain symbols in south (Sayan mountains) */}
              <g opacity="0.25" fill="#4a7c23">
                <path d="M 140,440 l 12,-24 l 12,24 Z" />
                <path d="M 165,445 l 10,-20 l 10,20 Z" />
                <path d="M 190,450 l 14,-28 l 14,28 Z" />
                <path d="M 220,448 l 11,-22 l 11,22 Z" />
                <path d="M 248,452 l 9,-18 l 9,18 Z" />
                <path d="M 270,455 l 12,-24 l 12,24 Z" />
                <path d="M 300,450 l 10,-20 l 10,20 Z" />
                <path d="M 325,445 l 8,-16 l 8,16 Z" />
              </g>

              {/* Forest symbols */}
              <g opacity="0.12" fill="#2d5016">
                <circle cx="150" cy="200" r="4" />
                <circle cx="170" cy="220" r="3" />
                <circle cx="200" cy="190" r="5" />
                <circle cx="250" cy="150" r="4" />
                <circle cx="400" cy="180" r="3" />
                <circle cx="420" cy="200" r="4" />
                <circle cx="450" cy="160" r="3" />
                <circle cx="130" cy="300" r="4" />
                <circle cx="160" cy="320" r="3" />
                <circle cx="430" cy="280" r="3" />
              </g>

              {/* Label: КРАСНОЯРСКИЙ КРАЙ */}
              <text x="300" y="140" textAnchor="middle" fontSize="14" fill="#4a7c23" opacity="0.3" fontWeight="700" letterSpacing="3">
                КРАСНОЯРСКИЙ КРАЙ
              </text>

              {/* Route dashed line */}
              <path
                d={routePath}
                fill="none"
                stroke="#d4a017"
                strokeWidth="3"
                strokeDasharray="10,8"
                strokeLinecap="round"
                className="animate-dash"
                opacity="0.8"
              />

              {/* Route direction arrows */}
              <g fill="#d4a017" opacity="0.6">
                <circle cx="280" cy="270" r="3" />
                <circle cx="240" cy="330" r="3" />
                <circle cx="220" cy="400" r="3" />
              </g>

              {/* Map points */}
              {routePoints.map((point) => {
                const cx = point.x * 6;
                const cy = point.y * 5.5;
                const isActive = hoveredPoint === point.id || activePoint === point.id;

                return (
                  <g key={point.id} className="map-point">
                    {/* Fixed invisible hit area — always the same size, never moves */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={28}
                      fill="transparent"
                      className="hit-area"
                      style={{ cursor: 'pointer' }}
                      onMouseEnter={() => setHoveredPoint(point.id)}
                      onMouseLeave={() => setHoveredPoint(null)}
                      onClick={() => setActivePoint(activePoint === point.id ? null : point.id)}
                    />
                    {/* Pulse ring — visual only, grows on hover */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isActive ? 24 : 18}
                      fill={point.color}
                      opacity={isActive ? 0.15 : 0.08}
                      className="pulse-ring pointer-events-none"
                    />
                    {/* Main circle — visual only, grows on hover */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isActive ? 16 : 12}
                      fill={point.color}
                      stroke="white"
                      strokeWidth="3"
                      className="visual-circle pointer-events-none"
                      filter={isActive ? 'url(#glow)' : ''}
                    />
                    {/* Icon text */}
                    <text
                      x={cx}
                      y={cy + 1}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="12"
                      className="pointer-events-none"
                    >
                      {point.icon}
                    </text>
                    {/* Label */}
                    <text
                      x={cx}
                      y={cy + 28}
                      textAnchor="middle"
                      fontSize="10"
                      fill="#374151"
                      fontWeight="600"
                      className="pointer-events-none"
                    >
                      {point.name.length > 20 ? point.name.substring(0, 18) + '…' : point.name}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Tooltip Cards */}
            <AnimatePresence>
              {(hoveredPoint || activePoint) && (() => {
                const pointId = activePoint || hoveredPoint;
                const point = routePoints.find(p => p.id === pointId);
                if (!point) return null;
                
                const left = `${point.x}%`;
                const top = `${point.y * 0.92}%`;

                return (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="tooltip-card absolute z-20 rounded-2xl p-5 w-72 pointer-events-none"
                    style={{
                      left: point.x > 50 ? `calc(${left} - 300px)` : `calc(${left} + 30px)`,
                      top: `calc(${top} - 60px)`,
                    }}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <span className="text-3xl">{point.icon}</span>
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm">{point.name}</h4>
                        <p className="text-xs text-primary font-medium">{point.subtitle}</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-xs leading-relaxed mb-3">{point.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {point.details.map((detail, i) => (
                        <span
                          key={i}
                          className="bg-primary/8 text-primary text-xs px-2 py-1 rounded-md"
                        >
                          {detail}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })()}
            </AnimatePresence>
          </div>

          {/* Legend */}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {routePoints.map((point, i) => (
              <div
                key={point.id}
                className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
                onMouseEnter={() => setHoveredPoint(point.id)}
                onMouseLeave={() => setHoveredPoint(null)}
                onClick={() => setActivePoint(activePoint === point.id ? null : point.id)}
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: point.color }}
                />
                <span className="text-sm text-gray-600 font-medium">
                  {i + 1}. {point.name}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProgramSection() {
  const [activeDay, setActiveDay] = useState(0);

  return (
    <section id="program" className="py-24 px-6 bg-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Программа</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6">
            Расписание тура
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Насыщенная программа с дегустациями, мастер-классами и незабываемыми впечатлениями
          </p>
        </motion.div>

        {/* Day tabs */}
        <div className="flex justify-center gap-4 mb-12">
          {programDays.map((day, i) => (
            <button
              key={i}
              onClick={() => setActiveDay(i)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeDay === i
                  ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-105'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {day.day}
            </button>
          ))}
        </div>

        {/* Timeline */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDay}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl mx-auto"
          >
            <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
              {programDays[activeDay].title}
            </h3>
            <div className="space-y-4">
              {programDays[activeDay].events.map((event, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex gap-4 items-start group"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-xl shadow-sm border border-gray-100 group-hover:scale-110 transition-transform">
                      {event.icon}
                    </div>
                    {i < programDays[activeDay].events.length - 1 && (
                      <div className="w-0.5 h-8 bg-gray-200 mt-2" />
                    )}
                  </div>
                  <div className="bg-white rounded-xl p-4 flex-1 shadow-sm border border-gray-100 group-hover:shadow-md transition-all">
                    <span className="text-primary font-semibold text-sm">{event.time}</span>
                    <p className="text-gray-700 mt-1">{event.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function ImpressionsSection() {
  const impressions = [
    { emoji: '🌅', title: 'Рассвет над Саянами', desc: 'Незабываемые виды горного хребта на рассвете' },
    { emoji: '🧀', title: 'Свежий сыр', desc: 'Дегустация крафтовых сыров прямо на сыроварне' },
    { emoji: '🐟', title: 'Свежая форель', desc: 'Рыбалка и приготовление на берегу водохранилища' },
    { emoji: '🐄', title: 'Жизнь фермы', desc: 'Погружение в атмосферу настоящего сельского хозяйства' },
    { emoji: '🏔️', title: 'Величие природы', desc: 'Водохранилище Саяно-Шушенской ГЭС и предгорья' },
    { emoji: '👨‍🍳', title: 'Мастер-классы', desc: 'Учимся готовить из фермерских продуктов' },
  ];

  return (
    <section className="py-24 px-6 bg-cream-dark">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Впечатления</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6">
            Что вас ждёт
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Каждый момент тура — это новые открытия, вкусы и впечатления
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {impressions.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 md:p-8 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group cursor-default"
            >
              <span className="text-4xl md:text-5xl mb-4 block group-hover:scale-125 transition-transform duration-300">
                {item.emoji}
              </span>
              <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 px-6 bg-cream">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-primary to-primary-light rounded-3xl p-10 md:p-16 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-60 h-60 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Готовы к путешествию?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
              Забронируйте место в следующем туре и откройте для себя вкус Красноярского края
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#booking"
                className="bg-accent hover:bg-accent-light text-white px-8 py-4 rounded-full font-semibold transition-all hover:scale-105 shadow-lg inline-flex items-center justify-center gap-2"
              >
                Забронировать тур
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#map"
                className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-full font-semibold transition-all border border-white/30 inline-flex items-center justify-center gap-2"
              >
                <Clock className="w-5 h-5" />
                Ближайшие даты
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ParticipantsSection() {
  const participants = [
    {
      name: 'ЗАО «Назаровское»',
      type: 'Молочное хозяйство',
      icon: '🐄',
      color: 'from-amber-50 to-amber-100',
      borderColor: 'border-amber-200',
      description: 'Индустриальное молочное хозяйство и растениеводство. Экскурсия по ферме, знакомство с технологиями производства, дегустация свежей молочной продукции.',
      features: ['Молочная ферма', 'Растениеводство', 'Дегустация']
    },
    {
      name: '«Поместье Предгорное»',
      type: 'Крафтовая сыроварня',
      icon: '🧀',
      color: 'from-orange-50 to-orange-100',
      borderColor: 'border-orange-200',
      description: 'Сыроварня крафтового типа в предгорной зоне. Мастер-класс по сыроварению, дегустация авторских сыров, обед из локальных продуктов.',
      features: ['Мастер-класс', 'Дегустация сыров', 'Локальная кухня']
    },
    {
      name: 'Форелевое хозяйство',
      type: 'Аквакультура',
      icon: '🐟',
      color: 'from-blue-50 to-blue-100',
      borderColor: 'border-blue-200',
      description: 'Аквакультура в уникальных природных условиях района Саяно-Шушенской ГЭС. Экскурсия, рыбалка, дегустация свежей форели.',
      features: ['Рыбалка', 'Дегустация форели', 'Виды Саян']
    }
  ];

  return (
    <section id="participants" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Участники маршрута</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6">
            Наши партнёры
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Три уникальных производства, объединённых одной идеей — показать путь продукта от сырья до блюда
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {participants.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`bg-gradient-to-br ${p.color} rounded-3xl p-8 border ${p.borderColor} hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group`}
            >
              <span className="text-5xl mb-4 block group-hover:scale-110 transition-transform duration-300">
                {p.icon}
              </span>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{p.name}</h3>
              <p className="text-primary font-medium text-sm mb-4">{p.type}</p>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">{p.description}</p>
              <div className="flex flex-wrap gap-2">
                {p.features.map((f, j) => (
                  <span key={j} className="bg-white/70 text-gray-700 text-xs px-3 py-1.5 rounded-full font-medium">
                    {f}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section id="booking" className="py-24 px-6 bg-gradient-to-br from-primary-dark via-primary to-primary-light relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-accent-light font-semibold text-sm uppercase tracking-wider">Стоимость</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6">
            Выберите свой тур
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            Прозрачное ценообразование без скрытых платежей. Всё включено: транспорт, питание, экскурсии, ночёвка.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Standard */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:bg-white/15 transition-all"
          >
            <h3 className="text-xl font-bold text-white mb-2">Стандарт</h3>
            <p className="text-white/60 text-sm mb-6">Групповой тур, 2 дня / 1 ночь</p>
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-4xl font-bold text-white">8 000</span>
              <span className="text-white/60">₽ / чел.</span>
            </div>
            <ul className="space-y-3 mb-8">
              {['Трансфер из Красноярска', 'Все экскурсии и дегустации', 'Обеды и ужины', 'Ночёвка в гостевом доме', 'Сопровождение гида'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-white/80 text-sm">
                  <span className="text-accent-light">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <button className="w-full bg-white/20 hover:bg-white/30 text-white py-3 rounded-xl font-semibold transition-all border border-white/20">
              Выбрать
            </button>
          </motion.div>

          {/* Premium */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border-2 border-accent relative hover:bg-white/15 transition-all"
          >
            <span className="absolute -top-3 right-6 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">
              ПОПУЛЯРНЫЙ
            </span>
            <h3 className="text-xl font-bold text-white mb-2">Премиум</h3>
            <p className="text-white/60 text-sm mb-6">Малая группа, расширенная программа</p>
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-4xl font-bold text-accent-light">14 000</span>
              <span className="text-white/60">₽ / чел.</span>
            </div>
            <ul className="space-y-3 mb-8">
              {['Всё из тарифа «Стандарт»', 'Расширенные дегустации', 'Индивидуальный гид', 'Мастер-класс по сыроварению', 'Подарочный набор продукции', 'Фотосессия на маршруте'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-white/80 text-sm">
                  <span className="text-accent-light">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <button className="w-full bg-accent hover:bg-accent-light text-white py-3 rounded-xl font-semibold transition-all shadow-lg shadow-accent/30">
              Выбрать
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🌾</span>
              <span className="font-bold text-lg">От фермы до стола</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              Гастрономический агротур по Красноярскому краю. Путешествие, объединяющее
              молочные фермы, крафтовые сыроварни и форелевые хозяйства в уникальных
              природных условиях Саян.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Навигация</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#about" className="hover:text-white transition-colors">О проекте</a></li>
              <li><a href="#map" className="hover:text-white transition-colors">Карта маршрута</a></li>
              <li><a href="#program" className="hover:text-white transition-colors">Программа</a></li>
              <li><a href="#participants" className="hover:text-white transition-colors">Участники</a></li>
              <li><a href="#booking" className="hover:text-white transition-colors">Стоимость</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Контакты</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                +7 (391) 000-00-00
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                info@farmtotable.ru
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                г. Красноярск
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2024 «От фермы до стола». Гастрономический агротур по Красноярскому краю.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors text-sm">VK</a>
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors text-sm">TG</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============ MAIN APP ============

export default function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <InteractiveMap />
      <ProgramSection />
      <ImpressionsSection />
      <ParticipantsSection />
      <CTASection />
      <PricingSection />
      <Footer />
    </div>
  );
}
