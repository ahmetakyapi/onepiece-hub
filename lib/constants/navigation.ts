import {
  Compass, Users, BookOpen, Map, BrainCircuit,
  Cherry, Shield, Globe, Anchor, Swords,
  Trophy, Clock, Scroll, Zap, Award,
} from 'lucide-react'

export const MAIN_LINKS = [
  { label: 'Keşfet', href: '/explore', icon: Compass },
  { label: 'Sagalar', href: '/sagas', icon: BookOpen },
  { label: 'Arc\'lar', href: '/arcs', icon: Scroll },
  { label: 'Karakterler', href: '/characters', icon: Users },
  { label: 'Rehber', href: '/guide', icon: Map },
] as const

export const WIKI_LINKS = [
  { label: 'Şeytan Meyveleri', href: '/devil-fruits', icon: Cherry, desc: 'Tüm meyveler ve güçleri' },
  { label: 'Haki Rehberi', href: '/haki', icon: Shield, desc: 'Üç tür ve ustaları' },
  { label: 'Dünya Haritası', href: '/world', icon: Globe, desc: 'Denizler ve lokasyonlar' },
  { label: 'Mürettebatlar', href: '/crews', icon: Anchor, desc: 'Bayraklar ve üyeleri' },
  { label: 'Efsanevi Savaşlar', href: '/battles', icon: Swords, desc: 'İkonik dövüşler' },
  { label: 'Ödül Sıralaması', href: '/bounties', icon: Trophy, desc: 'En yüksekten en düşüğe' },
  { label: 'Güç Sıralaması', href: '/power', icon: Swords, desc: 'Karakter güç seviyeleri' },
  { label: 'Teknikler', href: '/techniques', icon: Zap, desc: 'Haki, meyve ve özel saldırılar' },
  { label: 'Karşılaştır', href: '/vs', icon: Swords, desc: 'İki karakteri yan yana kıyasla' },
  { label: 'Zaman Çizelgesi', href: '/timeline', icon: Clock, desc: 'Kayıp yüzyıldan bugüne' },
  { label: 'Quiz', href: '/quiz', icon: BrainCircuit, desc: 'Arc arc bilgini sına' },
  { label: 'Başarımlar', href: '/achievements', icon: Award, desc: 'İzledikçe açılan rozetler' },
] as const

export const FOOTER_SECTIONS = [
  {
    title: 'Keşfet',
    links: [
      { label: 'Keşfet Sayfası', href: '/explore', icon: Compass },
      { label: 'Sagalar', href: '/sagas', icon: BookOpen },
      { label: 'Arc\'lar', href: '/arcs', icon: Scroll },
      { label: 'Karakterler', href: '/characters', icon: Users },
      { label: 'İzleme Rehberi', href: '/guide', icon: Map },
      { label: 'Ödül Sıralaması', href: '/bounties', icon: Trophy },
    ],
  },
  {
    title: 'Ansiklopedi',
    links: [
      { label: 'Şeytan Meyveleri', href: '/devil-fruits', icon: Cherry },
      { label: 'Haki Rehberi', href: '/haki', icon: Shield },
      { label: 'Teknikler', href: '/techniques', icon: Zap },
      { label: 'Güç Sıralaması', href: '/power', icon: Swords },
      { label: 'Dünya Haritası', href: '/world', icon: Globe },
      { label: 'Mürettebatlar', href: '/crews', icon: Anchor },
    ],
  },
  {
    title: 'Daha Fazla',
    links: [
      { label: 'Karşılaştır', href: '/vs', icon: Swords },
      { label: 'Quiz', href: '/quiz', icon: BrainCircuit },
      { label: 'Başarımlar', href: '/achievements', icon: Award },
      { label: 'Zaman Çizelgesi', href: '/timeline', icon: Clock },
      { label: 'Afişini Yap', href: '/wanted-poster', icon: Scroll },
      { label: 'Hakkında', href: '/about', icon: BookOpen },
    ],
  },
] as const
