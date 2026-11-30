import type { Metadata } from 'next'
import LandingPropietario from '@/components/LandingPropietario'

export const metadata: Metadata = {
  title: { absolute: 'Gestión de alquiler en Zaragoza: cobra cada mes | Renttia' },
  description:
    'Gestión de alquiler en Zaragoza: Renttia firma el contrato, te paga cada mes y se ocupa de inquilinos, averías y papeleo. Pide tu valoración gratuita.',
  alternates: { canonical: '/gestion-alquiler-zaragoza' },
  openGraph: {
    title: 'Gestión de alquiler en Zaragoza: cobra cada mes | Renttia',
    description:
      'Gestión de alquiler en Zaragoza: Renttia firma el contrato, te paga cada mes y se ocupa de inquilinos, averías y papeleo. Pide tu valoración gratuita.',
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
      h1="Gestión de alquiler en Zaragoza con renta garantizada"
      heroSubtitulo="El alquiler en Zaragoza está en máximos, pero un solo impago te deja meses sin cobrar y con un juicio por delante. Renttia te alquila el piso, te paga la renta del 1 al 5 de cada mes y se encarga de los inquilinos."
      bullets={[
        'Cobras del 1 al 5, haya habitaciones libres o no',
        'Un solo contrato, el de Renttia',
        'Las visitas y los portales se acaban',
        'La puesta a punto corre de nuestra cuenta',
      ]}
      formTexto="Dinos cómo está. Te llamamos en menos de 24 horas."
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
      solucionTexto="Zaragoza da para llenar el piso y, a la vez, para no enterarte de nada. El contrato es con Renttia. Las habitaciones, las averías y los vecinos los llevamos nosotros. Tú cobras cada mes."
      ventajasCopy={[
        {
          titulo: 'Cobras del 1 al 5',
          texto: 'Te paga una empresa, no la persona que vive en el Actur o en Delicias. La renta entra cada mes, haya habitaciones libres o no.',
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
      mercadoH2="El mercado del alquiler en Zaragoza (datos 2026)"
      mercadoTexto="El alquiler en Zaragoza ciudad estaba en 12,0 €/m² en junio de 2026, un 11,3 % más que un año antes y en su máximo histórico. En Aragón no hay zonas tensionadas: el Gobierno autonómico no admite a trámite las peticiones, y la Delegación del Gobierno lo ha llevado al TSJA en septiembre de 2026. Hoy no hay tope de renta por esa vía, pero puede cambiar: lo vigilamos por ti."
      mercadoCierre="Actur, Delicias, Universidad y Centro concentran a quien busca habitación: campus, hospitales y oficinas. El piso tiene que tener 3 habitaciones y el salón. Si ya está listo, entramos antes; si necesita un lavado de cara, lo hacemos nosotros."
      mercadoFuente="idealista, informe de precios de alquiler de junio de 2026."
      comparativaH2="Renttia frente a otras opciones en Zaragoza (programa ALZA)"
      comparativaIntro="El programa municipal Alquila Zaragoza (ALZA) también garantiza el cobro, pero con otras condiciones."
      comparativaTabla={{
        columnas: ['Alquila Zaragoza (ALZA)', 'Renttia'],
        filas: [
          { criterio: 'Renta', valores: ['Un 20 % por debajo del precio de mercado', 'Según el precio de mercado para las características y la ubicación del piso'] },
          { criterio: 'Coste de gestión', valores: ['5 % de la renta más IVA', 'Sin coste para ti'] },
          { criterio: 'Duración mínima', valores: ['5 años (persona física)', '5 años (hasta 10)'] },
          { criterio: 'Puesta a punto', valores: ['Ayudas de hasta 8.000 € para rehabilitar', 'A cargo de Renttia'] },
        ],
      }}
      faqsCiudad={[
        { pregunta: '¿En qué barrios de Zaragoza trabajáis?', respuesta: 'En toda Zaragoza capital, siempre que el piso tenga 3 habitaciones más salón como mínimo.' },
        { pregunta: '¿Hay tope al precio del alquiler en Zaragoza?', respuesta: 'No por zona tensionada, porque Aragón no ha declarado ninguna. Sí se aplican los límites generales de actualización de la renta.' },
        { pregunta: '¿Me conviene más ALZA o Renttia?', respuesta: 'ALZA rebaja la renta un 20 % a cambio de un inquilino asequible; con Renttia cobras una renta pactada y nosotros ponemos el piso a punto. Haz la valoración y compara.' },
        { pregunta: '¿Alquiláis a estudiantes de la Universidad de Zaragoza?', respuesta: 'Sí, a estudiantes y a profesionales, en habitaciones individuales o de pareja.' },
        { pregunta: '¿Qué renta media se paga en Zaragoza?', respuesta: 'La oferta estaba en 12,0 €/m² en junio de 2026 (idealista). Para tu piso concreto, te damos una cifra en 24 horas.' },
        { pregunta: '¿Quién atiende las averías en Zaragoza?', respuesta: 'Nosotros: recibimos el aviso, buscamos al profesional y pagamos la reparación.' },
      ]}
      faqExtra={{
        pregunta: '¿Tiene que estar en el centro?',
        respuesta: 'No. Actur, Delicias, Universidad o Centro: lo que importa es que tenga 3 habitaciones y salón.',
      }}
    />
  )
}
