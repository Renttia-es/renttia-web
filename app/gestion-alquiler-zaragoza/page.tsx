import type { Metadata } from 'next'
import LandingPropietario from '@/components/LandingPropietario'

export const metadata: Metadata = {
  title: { absolute: 'Gestión de alquiler en Zaragoza: cobra cada mes | Renttia' },
  description:
    'Tu piso en Zaragoza no tiene que ser otro trabajo. Cobras el día 1. Las visitas, las averías y los portales los llevamos nosotros.',
  alternates: { canonical: '/gestion-alquiler-zaragoza' },
  openGraph: {
    title: 'Gestión de alquiler en Zaragoza: cobra cada mes | Renttia',
    description: 'En Zaragoza el piso no debería ser un segundo trabajo. Cobras el día 1 y el día a día lo llevamos nosotros.',
    url: '/gestion-alquiler-zaragoza',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Renttia · Gestión de alquiler garantizado' }],
  },
}

export default function ZaragozaPage() {
  return (
    <LandingPropietario
      ciudad="Zaragoza"
      slug="zaragoza"
      eyebrow="Zaragoza · el piso no es un segundo trabajo"
      h1="En Zaragoza, el piso no debería ser otro trabajo"
      heroSubtitulo="Si está en un portal, en un grupo o cerrado, el mes corre igual. Lo alquilamos nosotros y cobras el día 1."
      bullets={[
        'Cobras el día 1, haya habitaciones libres o no',
        'Un solo contrato, el de Renttia',
        'Las visitas y los portales se acaban',
        'La puesta a punto corre de nuestra cuenta',
      ]}
      formTitulo="Cuéntanos el piso"
      formTexto="Dinos cómo está. Te llamamos en menos de 24 horas."
      dolorH2="Anunciarlo y esperar no te quita el teléfono"
      dolorTexto="En una ciudad de este tamaño el piso se anuncia, se enseña y se vuelve a anunciar. El riesgo, mientras tanto, sigue siendo tuyo."
      dolores={[
        {
          titulo: 'El impago en un piso grande',
          texto: 'Deja de entrar la renta y el piso sigue con comunidad, suministros y el mes perdido.',
        },
        {
          titulo: 'Un contrato de piso entero',
          texto: 'Es el que más cuesta recuperar si quien entra deja de pagar y no se va.',
        },
        {
          titulo: 'Cada salida, una obra',
          texto: 'Pintura y muebles salen de tu bolsillo cada vez que se marcha alguien.',
        },
      ]}
      solucionH2="En una ciudad grande, el casero no puedes ser tú"
      solucionTexto="Zaragoza da para llenar el piso y, a la vez, para no enterarte de nada. El contrato es con Renttia. Las habitaciones, las averías y los vecinos los llevamos nosotros. Cobras el día 1."
      ventajasCopy={[
        {
          titulo: 'Cobras el día 1',
          texto: 'Te paga una empresa, no la persona que vive en el Actur o en Delicias. La renta entra el día 1, haya habitaciones libres o no.',
        },
        {
          titulo: 'Okupación fuera de tu contrato',
          texto: 'Quien entra lo hace por habitación y de paso. El acceso es a las zonas comunes.',
        },
        {
          titulo: 'El piso se pone al día',
          texto: 'Pintura, muebles y lo que falte lo ponemos nosotros antes de entrar. No adelantas el dinero.',
        },
        {
          titulo: 'El teléfono deja de ser tuyo',
          texto: 'Visitas, portales y el mensaje del domingo los llevamos nosotros.',
        },
        {
          titulo: 'Un contrato, el de Renttia',
          texto: 'Tú y nosotros. Quien vive en la habitación no aparece en tu contrato.',
        },
        {
          titulo: 'Los suministros cambian de nombre',
          texto: 'Luz, agua, gas e internet pasan a Renttia el día de la firma.',
        },
      ]}
      mercadoH2="Dónde encaja un piso en Zaragoza"
      mercadoTexto="Actur, Delicias, Universidad y Centro concentran a quien busca habitación: campus, hospitales y oficinas. El piso tiene que tener 3 habitaciones y el salón. Si ya está listo, entramos antes. Si necesita un lavado de cara, lo hacemos nosotros."
      mercadoCierre="Esa renta media es la de la zona. La de tu piso la vemos cuando nos lo cuentas."
      comparativaH2="Renttia frente a otras opciones en Zaragoza (programa ALZA)"
      comparativaIntro="En Zaragoza el anuncio, el seguro y la inmobiliaria te dejan a ti al otro lado del teléfono. El contrato con Renttia no."
      faqExtra={{
        pregunta: '¿Tiene que estar en el centro?',
        respuesta: 'No. Actur, Delicias, Universidad o Centro: lo que importa es que tenga 3 habitaciones y salón.',
      }}
      rentaMedia="900€"
      pisosActivos={40}
    />
  )
}
