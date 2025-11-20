import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, ArrowLeft, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import NavegacionPublica from '@/componentes/NavegacionPublica';
import PiePagina from '@/componentes/PiePagina';

const articulos: Record<
  string,
  {
    titulo: string;
    imagen: string;
    fecha: string;
    autor: string;
    contenido: string[];
  }
> = {
  '1': {
    titulo: 'Beneficios de las Frutas de Temporada',
    imagen: '/frutas-frescas-naturales.jpg',
    fecha: '15 de Enero, 2025',
    autor: 'Equipo Huerto Hogar',
    contenido: [
      'Las frutas de temporada son aquellas que se cosechan en su momento óptimo de maduración, cuando las condiciones climáticas son ideales para su desarrollo. Consumir frutas de temporada no solo es beneficioso para tu salud, sino también para el medio ambiente y la economía local.',
      'Uno de los principales beneficios es el sabor. Las frutas de temporada tienen un sabor más intenso y auténtico porque maduran naturalmente en la planta. Además, son más nutritivas ya que contienen mayores niveles de vitaminas, minerales y antioxidantes.',
      'Desde el punto de vista económico, las frutas de temporada suelen ser más económicas porque hay mayor disponibilidad en el mercado. Esto también reduce los costos de transporte y almacenamiento.',
      'El impacto ambiental es otro factor importante. Al consumir frutas locales de temporada, reduces la huella de carbono asociada al transporte de alimentos desde lugares lejanos. También apoyas a los agricultores locales y contribuyes a la economía de tu región.',
      'En Huerto Hogar, nos aseguramos de ofrecerte siempre las mejores frutas de temporada, frescas y de la más alta calidad. Visita nuestra tienda y descubre los sabores auténticos de cada estación.',
    ],
  },
  '2': {
    titulo: 'Cómo Conservar tus Verduras Frescas por Más Tiempo',
    imagen: '/verduras-frescas.jpg',
    fecha: '10 de Enero, 2025',
    autor: 'Equipo Huerto Hogar',
    contenido: [
      'Conservar las verduras frescas puede ser todo un desafío, pero con los métodos adecuados puedes prolongar significativamente su vida útil y mantener su calidad nutricional.',
      'La temperatura es clave. La mayoría de las verduras se conservan mejor en el refrigerador, pero algunas como los tomates, cebollas y papas prefieren temperaturas ambiente. Mantén tu refrigerador entre 1-4°C para resultados óptimos.',
      'La humedad también juega un papel importante. Las verduras de hoja verde necesitan alta humedad, por eso es recomendable guardarlas en bolsas perforadas o en el cajón de verduras del refrigerador. Las zanahorias y el apio se mantienen crujientes si se guardan en agua.',
      'Evita lavar las verduras antes de guardarlas, ya que la humedad excesiva puede acelerar su deterioro. Lávalas justo antes de consumirlas. Si compras verduras ya lavadas, asegúrate de secarlas bien antes de refrigerarlas.',
      'Separa las verduras que producen etileno (como tomates y pimientos) de las que son sensibles a este gas (como lechugas y brócoli). El etileno acelera la maduración y puede hacer que algunas verduras se echen a perder más rápido.',
      'En Huerto Hogar, te ofrecemos verduras ultra frescas que durarán más tiempo en tu hogar. Sigue estos consejos y disfruta de productos de calidad por más tiempo.',
    ],
  },
};

export default function PaginaArticuloBlog({
  params,
}: {
  params: { id: string };
}) {
  const articulo = articulos[params.id];

  if (!articulo) {
    notFound();
  }

  return (
    <>
      <NavegacionPublica />
      <main className="min-h-screen py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/blog">
            <Button variant="ghost" className="mb-6 gap-2">
              <ArrowLeft className="h-4 w-4" /> Volver al Blog
            </Button>
          </Link>

          <article>
            <div className="relative h-[400px] rounded-lg overflow-hidden mb-8">
              <Image
                src={articulo.imagen || "/placeholder.svg"}
                alt={articulo.titulo}
                fill
                className="object-cover"
              />
            </div>

            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{articulo.fecha}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{articulo.autor}</span>
              </div>
            </div>

            <h1 className="text-4xl font-bold text-foreground mb-8">
              {articulo.titulo}
            </h1>

            <div className="prose prose-lg max-w-none">
              {articulo.contenido.map((parrafo, index) => (
                <p
                  key={index}
                  className="text-muted-foreground mb-4 leading-relaxed"
                >
                  {parrafo}
                </p>
              ))}
            </div>
          </article>
        </div>
      </main>
      <PiePagina />
    </>
  );
}
