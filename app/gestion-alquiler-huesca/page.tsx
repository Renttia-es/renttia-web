import type { Metadata } from 'next'
import LandingPropietario from '@/components/LandingPropietario'

export const metadata: Metadata = {
  title: { absolute: 'Gestión de alquiler en Huesca: cobra cada mes | Renttia' },
  description:
    'Piso cerrado o heredado en Huesca: lo vemos desde aquí, lo ponemos al día si hace falta y cobras el día 1.',
  alternates: { canonical: '/gestion-alquiler-huesca' },
  openGraph: {
    title: 'Gestión de alquiler en Huesca: cobra cada mes | Renttia',
    description: 'Un piso cerrado o heredado en Huesca también cobra el día 1. Lo vemos desde aquí.',
    url: '/gestion-alquiler-huesca',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Renttia · Gestión de alquiler garantizado' }],
  },
}

export default function HuescaPage() {
  return (
    <LandingPropietario
      ciudad="Huesca"
      slug="huesca"
      eyebrow="Huesca · desde Jaca, no de paso"
      h1="En Huesca, un piso cerrado también cobra el día 1"
      heroSubtitulo="Muchos llevan meses sin abrirse o vienen de una herencia. Nacimos en Jaca. Lo vemos, lo ponemos al día si hace falta y firmamos nosotros."
      bullets={[
        'Si el piso lleva cerrado, lo abrimos nosotros',
        'Un lavado de cara si lo necesita, sin adelantar dinero',
        'La renta entra el día 1',
        'Mínimo: 3 habitaciones, más el salón',
      ]}
      formTitulo="Si está en Huesca, lo vemos"
      formTexto="Cerrado, heredado o ya alquilado. Te llamamos en menos de 24 horas."
      dolorH2="Un piso quieto en Huesca tampoco se cuida solo"
      dolorTexto="Ciudad pequeña no quiere decir problema pequeño. El piso cerrado, heredado o alquilado a quien conoces de toda la vida tiene los mismos tres finales."
      dolores={[
        {
          titulo: 'El mes que no entra',
          texto: 'Heredado o vacío, el piso sigue costando aunque no haya nadie dentro.',
        },
        {
          titulo: 'El inquilino que no se va',
          texto: 'En una ciudad donde todo el mundo se conoce, recuperar el piso es más incómodo, no más fácil.',
        },
        {
          titulo: 'Lo que se estropea cerrado',
          texto: 'Humedad, muebles viejos, una cocina que ya no se puede enseñar.',
        },
      ]}
      solucionH2="Lo llevamos desde cerca"
      solucionTexto="No es una oficina que visita Huesca de vez en cuando. El piso lo tratamos como los que ya llevamos en Aragón: contrato con nosotros, renta el día 1, y tú fuera del día a día."
      ventajasCopy={[
        {
          titulo: 'Aunque lleve meses cerrado',
          texto: 'Lo abrimos, vemos en qué estado está y, si hace falta un lavado de cara, lo hacemos nosotros.',
        },
        {
          titulo: 'Heredado o de la familia',
          texto: 'El piso puede estar a nombre de quien ya no lo usa. El contrato nuevo es con Renttia.',
        },
        {
          titulo: 'La renta no espera a llenarlo',
          texto: 'El día 1 cobras, aunque todavía quede una habitación por ocupar.',
        },
        {
          titulo: 'Desde cerca, no de paso',
          texto: 'Nacimos en Jaca. Huesca no es una ciudad que visitemos: es casa.',
        },
        {
          titulo: 'Averías y vecinos',
          texto: 'La llamada del piso no te llega a ti.',
        },
        {
          titulo: 'Suministros a nuestro nombre',
          texto: 'Luz, agua, gas e internet, desde la firma.',
        },
      ]}
      mercadoH2="Quién busca habitación en Huesca"
      mercadoTexto="Campus, el San Jorge y quien baja del Pirineo a vivir en la ciudad. La habitación se pide. Lo que suele faltar es quien se ocupe del piso. Hacen falta 3 habitaciones y el salón. Si lleva tiempo cerrado, lo vemos igual."
      comparativaH2="Alquilarlo tú, asegurarlo, o dejárnoslo"
      comparativaIntro="En Huesca mucha gente alquila a alguien conocido y se queda sin red. Un seguro cubre una parte, tarde. Con nosotros el contrato es directo y la renta entra el día 1."
      faqExtra={{
        pregunta: '¿Y si el piso es de un familiar que ya no está?',
        respuesta: 'Lo vemos igual. Heredado o cerrado encaja si tiene 3 habitaciones y salón.',
      }}
      rentaMedia="580€"
      pisosActivos={8}
    />
  )
}
