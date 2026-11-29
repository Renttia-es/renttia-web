import type { Metadata } from 'next'
import LandingPropietario from '@/components/LandingPropietario'

export const metadata: Metadata = {
  title: { absolute: 'Gestión de alquiler en Logroño: cobra cada mes | Renttia' },
  description:
    'En Logroño puedes dejar de ser el casero. El contrato es con Renttia y la renta entra el día 1.',
  alternates: { canonical: '/gestion-alquiler-logrono' },
  openGraph: {
    title: 'Gestión de alquiler en Logroño: cobra cada mes | Renttia',
    description: 'En Logroño el casero no tienes que ser tú. Firmamos nosotros y cobras el día 1.',
    url: '/gestion-alquiler-logrono',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Renttia · Gestión de alquiler garantizado' }],
  },
}

export default function LogronoPage() {
  return (
    <LandingPropietario
      ciudad="Logroño"
      slug="logrono"
      eyebrow="Logroño · el casero no tienes que ser tú"
      h1="En Logroño puedes dejar de ser el casero"
      heroSubtitulo="La ciudad es corta y el aviso te pilla igual. Firmamos nosotros. La renta entra el día 1 y el teléfono del piso deja de ser el tuyo."
      bullets={[
        'Dejas de enseñar el piso los sábados',
        'El contrato es con Renttia, no con un particular',
        'Averías y vecinos, de nuestra cuenta',
        'Hacen falta 3 habitaciones y el salón',
      ]}
      formTitulo="Deja el teléfono"
      formTexto="Te llamamos nosotros. En menos de 24 horas, sin compromiso."
      dolorH2="Que el piso esté cerca no lo hace más fácil"
      dolorTexto="En Logroño el aviso te pilla porque estás a diez minutos. Enseñar el sábado y contestar el domingo acaba siendo el alquiler."
      dolores={[
        {
          titulo: 'El impago, aunque lo conozcas',
          texto: 'Cercanía no es garantía. Si deja de pagar, el problema es tuyo igual.',
        },
        {
          titulo: 'Okupación en un piso entero',
          texto: 'Un solo contrato sobre el piso completo es el escenario que no queremos para ti.',
        },
        {
          titulo: 'El desgaste de enseñarlo',
          texto: 'Cada visita y cada salida te deja el piso para pintar otra vez.',
        },
      ]}
      solucionH2="Un solo interlocutor, aunque el piso esté a la vuelta"
      solucionTexto="En Logroño la tentación es hacerlo tú porque llegas en diez minutos. No hace falta. Firmamos, cobras el día 1 y el día a día del piso no vuelve a tu teléfono."
      ventajasCopy={[
        {
          titulo: 'Dejas de enseñarlo el sábado',
          texto: 'Las visitas las hacemos nosotros.',
        },
        {
          titulo: 'El aviso no te pilla',
          texto: 'Aunque vivas a diez minutos, el teléfono del piso es el nuestro.',
        },
        {
          titulo: 'Día 1, no cuando se llene',
          texto: 'La renta entra aunque quede una habitación libre.',
        },
        {
          titulo: 'Estancia de paso',
          texto: 'Habitación, no un contrato de piso entero que luego no se va. El acceso es a las zonas comunes.',
        },
        {
          titulo: 'Puesta a punto si hace falta',
          texto: 'Pintar y amueblar corre de nuestra cuenta. Si ya está listo, entramos antes.',
        },
        {
          titulo: 'Un interlocutor',
          texto: 'Tú hablas con Renttia. Nadie más.',
        },
      ]}
      mercadoH2="Un piso en Logroño, no un anuncio eterno"
      mercadoTexto="Universidad de La Rioja, casco y gente que viene a trabajar y se queda el curso. Un piso de 3 habitaciones y salón encaja. Si hay que pintarlo y amueblarlo, lo hacemos antes de entrar. Si ya está listo, no hace falta carencia."
      comparativaH2="Tres formas de alquilar un piso en Logroño"
      comparativaIntro="Puedes seguir enseñándolo tú, puedes pagar un seguro que llega cuando ya ha pasado el mes, o puedes firmar con Renttia y cobrar el día 1."
      faqExtra={{
        pregunta: '¿Hace falta que yo viva en Logroño?',
        respuesta: 'No. El piso puede estar en la ciudad y tú en otro sitio. Las llamadas las cogemos nosotros.',
      }}
      rentaMedia="700€"
      pisosActivos={18}
    />
  )
}
