import { Lora, Montserrat, Baloo_2 } from 'next/font/google'

// Tipografías propias de la guía-ebook (no afectan al resto del sitio).
export const lora = Lora({
  subsets: ['latin'],
  weight: ['600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-lora',
  display: 'swap',
})

export const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
})

export const baloo2 = Baloo_2({
  subsets: ['latin'],
  weight: ['800'],
  variable: '--font-baloo',
  display: 'swap',
})
