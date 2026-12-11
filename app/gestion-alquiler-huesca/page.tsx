import type { Metadata } from 'next'
import LandingPropietario from '@/components/LandingPropietario'

export const metadata: Metadata = {
  title: { absolute: 'Gestión de alquiler en Huesca: cobra cada mes | Renttia' },
  description:
    'Gestión de alquiler en Huesca: renta garantizada cada mes, sin impagos ni llamadas. Ponemos tu piso a punto a nuestro cargo. Pide tu valoración gratuita.',
  alternates: { canonical: '/gestion-alquiler-huesca' },
  openGraph: {
    title: 'Gestión de alquiler en Huesca: cobra cada mes | Renttia',
    description:
      'Gestión de alquiler en Huesca: renta garantizada cada mes, sin impagos ni llamadas. Ponemos tu piso a punto a nuestro cargo. Pide tu valoración gratuita.',
    url: '/gestion-alquiler-huesca',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Renttia · Gestión de alquiler garantizado' }],
  },
}

export default function HuescaPage() {
  return (
    <LandingPropietario
      ciudad="Huesca"
      slug="huesca"
      heroImagen="/hab-3.jpg"
      eyebrow="Huesca · desde Jaca, no de paso"
      h1="Gestión de alquiler en Huesca con renta garantizada"
      heroSubtitulo="Somos un equipo aragonés: conocemos la ciudad y a sus inquilinos, estudiantes del campus y profesionales que llegan a trabajar. Te alquilamos el piso, aunque lleve meses cerrado o venga de una herencia, y cobras del 1 al 5 de cada mes."
      bullets={[
        'Si el piso lleva cerrado, lo abrimos nosotros',
        'Un lavado de cara si lo necesita, sin adelantar dinero',
        'Cobras del 1 al 5 de cada mes',
        'Mínimo: 3 habitaciones, más el salón',
      ]}
      formTexto="Cerrado, heredado o ya alquilado. Te llamamos en menos de 24 horas."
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
      solucionTexto="No es una oficina que visita Huesca de vez en cuando. Nacimos en Jaca. El contrato es con nosotros, la renta entra cada mes y el día a día del piso lo llevamos nosotros."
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
          texto: 'Cobras del 1 al 5 de cada mes, aunque todavía quede una habitación por ocupar.',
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
      mercadoH2="El mercado del alquiler en Huesca (datos 2026)"
      mercadoTexto="El alquiler en Huesca ciudad estaba en 9,4 €/m² en junio de 2026, un 5,0 % más que un año antes, tras tocar 9,9 €/m² en marzo. Es más barato que Zaragoza, y por eso el alquiler por habitaciones marca más diferencia frente al alquiler del piso entero. Igual que en Zaragoza, en Aragón no hay zonas tensionadas declaradas."
      mercadoCierre="Campus, el San Jorge y quien baja del Pirineo a vivir en la ciudad: la habitación se pide. Lo que suele faltar es quien se ocupe del piso. Hacen falta 3 habitaciones y el salón. Si lleva tiempo cerrado, lo vemos igual."
      mercadoFuente="idealista, informe de precios de alquiler de junio de 2026."
      comparativaH2="Renttia frente a otras opciones en Huesca"
      comparativaIntro="En Huesca la alternativa habitual es alquilar tú mismo o a través de una inmobiliaria que cobra una comisión y no garantiza la renta. Con Renttia, la renta está garantizada y la gestión es nuestra."
      faqsCiudad={[
        { pregunta: '¿Trabajáis solo en Huesca capital?', respuesta: 'Sí, de momento solo trabajamos en Huesca capital.' },
        { pregunta: '¿Hay demanda de habitaciones en Huesca?', respuesta: 'Sí: estudiantes del campus de Huesca y profesionales con contrato temporal.' },
        { pregunta: '¿Cuánto se paga por un piso en Huesca?', respuesta: 'La media de oferta está en 9,4 €/m² (idealista, junio de 2026). Para tu piso concreto, te damos cifra en 24 horas.' },
        { pregunta: '¿Hay tope al precio del alquiler en Huesca?', respuesta: 'No por zona tensionada: Aragón no ha declarado ninguna. Sí se aplican los límites generales de actualización de la renta.' },
        { pregunta: '¿Qué pasa si un inquilino no paga?', respuesta: 'Tu renta no cambia: el contrato es con Renttia y somos nosotros quienes reclamamos.' },
        { pregunta: '¿Quién pone los muebles?', respuesta: 'Renttia, a su cargo, igual que la pintura, el wifi y los suministros.' },
      ]}
      faqExtra={{
        pregunta: '¿Y si el piso es de un familiar que ya no está?',
        respuesta: 'Lo vemos igual. Heredado o cerrado encaja si tiene 3 habitaciones y salón.',
      }}
    />
  )
}
