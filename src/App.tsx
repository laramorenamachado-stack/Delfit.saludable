import React, { useMemo, useState } from 'react';
import { MessageCircle, Minus, Plus } from 'lucide-react';

/**
 * Constante única para editar todos los productos y precios en un solo lugar.
 * Completá cada valor `null` con el dato real (mantener `null` mientras falte).
 */
interface ProductoConfig {
  id: string;
  nombre: string;
  /** Nota opcional para validar afirmaciones en el nombre del producto contra el rotulado */
  notaNombre: string | null;
  /** Ruta dentro de /public/images/ o null si todavía no hay foto */
  foto: string | null;
  /** Precio unitario en pesos argentinos (ej: 4500) o null si falta */
  precio: number | null;
  /** Precio unitario por mayor (ej: 3800) o null si no aplica o falta */
  precioMayor: number | null;
  /** Cantidad mínima de ese mismo producto para aplicar precioMayor (ej: 3) o null */
  cantidadMayor: number | null;
  descripcion: string | null;
  presentacion: string | null;
  ingredientes: string | null;
  alergenos: string | null;
  conservacion: string | null;
  vencimiento: string | null;
}

const WHATSAPP_NUMERO = '5493413477727';
const LOGO_SRC = '/images/logo-delfit.jpg';

const PRODUCTOS: ProductoConfig[] = [
  {
    id: 'barritas-mani-chocolate',
    nombre: 'Barritas proteicas sabor maní y chocolate',
    notaNombre: '[COMPLETAR validar contra el rotulado]',
    foto: '/images/barritas-mani-chocolate.jpg',
    precio: null, // COMPLETAR precio unitario (ej: 4500)
    precioMayor: null, // COMPLETAR precio por mayor si aplica
    cantidadMayor: null, // COMPLETAR cantidad mínima para precio por mayor
    descripcion: null, // COMPLETAR descripción corta
    presentacion: null, // COMPLETAR peso y unidades
    ingredientes: null, // COMPLETAR ingredientes completos
    alergenos: null, // COMPLETAR alérgenos
    conservacion: null, // COMPLETAR forma de conservación
    vencimiento: null, // COMPLETAR vencimiento
  },
  {
    id: 'waffles-vainilla',
    nombre: 'Waffles de vainilla',
    notaNombre: null,
    foto: '/images/waffles-vainilla.jpg',
    precio: null, // COMPLETAR precio unitario
    precioMayor: null, // COMPLETAR precio por mayor si aplica
    cantidadMayor: null, // COMPLETAR cantidad mínima para precio por mayor
    descripcion: null, // COMPLETAR descripción corta
    presentacion: null, // COMPLETAR peso y unidades
    ingredientes: null, // COMPLETAR ingredientes completos
    alergenos: null, // COMPLETAR alérgenos
    conservacion: null, // COMPLETAR forma de conservación
    vencimiento: null, // COMPLETAR vencimiento
  },
  {
    id: 'waffles-avena-banana',
    nombre: 'Waffles de avena y banana',
    notaNombre: null,
    foto: null, // COMPLETAR foto del producto
    precio: null, // COMPLETAR precio unitario
    precioMayor: null, // COMPLETAR precio por mayor si aplica
    cantidadMayor: null, // COMPLETAR cantidad mínima para precio por mayor
    descripcion: null, // COMPLETAR descripción corta
    presentacion: null, // COMPLETAR peso y unidades
    ingredientes: null, // COMPLETAR ingredientes completos
    alergenos: null, // COMPLETAR alérgenos
    conservacion: null, // COMPLETAR forma de conservación
    vencimiento: null, // COMPLETAR vencimiento
  },
  {
    id: 'producto-4',
    nombre: '[COMPLETAR producto 4]',
    notaNombre: null,
    foto: null, // COMPLETAR foto del producto
    precio: null, // COMPLETAR precio unitario
    precioMayor: null, // COMPLETAR precio por mayor si aplica
    cantidadMayor: null, // COMPLETAR cantidad mínima para precio por mayor
    descripcion: null, // COMPLETAR descripción corta
    presentacion: null, // COMPLETAR peso y unidades
    ingredientes: null, // COMPLETAR ingredientes completos
    alergenos: null, // COMPLETAR alérgenos
    conservacion: null, // COMPLETAR forma de conservación
    vencimiento: null, // COMPLETAR vencimiento
  },
  {
    id: 'producto-5',
    nombre: '[COMPLETAR producto 5]',
    notaNombre: null,
    foto: null, // COMPLETAR foto del producto
    precio: null, // COMPLETAR precio unitario
    precioMayor: null, // COMPLETAR precio por mayor si aplica
    cantidadMayor: null, // COMPLETAR cantidad mínima para precio por mayor
    descripcion: null, // COMPLETAR descripción corta
    presentacion: null, // COMPLETAR peso y unidades
    ingredientes: null, // COMPLETAR ingredientes completos
    alergenos: null, // COMPLETAR alérgenos
    conservacion: null, // COMPLETAR forma de conservación
    vencimiento: null, // COMPLETAR vencimiento
  },
];

const monedaFormatter = new Intl.NumberFormat('es-AR', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

function formatearPrecio(valor: number): string {
  return `$ ${monedaFormatter.format(valor)}`;
}

function esMarcadorCompletar(texto: string): boolean {
  return texto.trim().startsWith('[COMPLETAR');
}

function LogoCircular({ sizeClass = 'w-12 h-12' }: { sizeClass?: string }) {
  return (
    <span
      className={`${sizeClass} relative inline-block overflow-hidden rounded-full border-2 border-oliva bg-crema shrink-0`}
    >
      <img
        src={LOGO_SRC}
        alt="Delfit Saludable"
        className="w-full h-full object-cover object-center scale-[1.52]"
        width={96}
        height={96}
      />
    </span>
  );
}

function BotonArmarPedido() {
  return (
    <a
      href="#pedido"
      className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 bg-oliva hover:bg-oliva-oscuro text-crema-claro font-bold text-[1.05rem] rounded-md border-2 border-oliva transition-colors duration-150 whitespace-nowrap"
    >
      Armar mi pedido
    </a>
  );
}

function EspacioFoto({
  etiqueta = 'foto del producto',
  aspecto = 'aspect-[4/3]',
  fondo = 'bg-crema-claro',
}: {
  etiqueta?: string;
  aspecto?: string;
  fondo?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Espacio reservado para ${etiqueta}`}
      className={`w-full ${aspecto} ${fondo} border-2 border-dashed border-oliva rounded-xl flex flex-col items-center justify-center text-center p-4 gap-2`}
    >
      <span className="completar">[COMPLETAR]</span>
      <span className="text-sm font-bold text-cacao-oliva">{etiqueta}</span>
    </div>
  );
}

function EnlaceSiguiente({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <p className="mt-10 pt-5 border-t border-dorado">
      <a
        href={href}
        className="inline-flex items-center min-h-[44px] font-bold text-oliva hover:text-cacao-oliva underline underline-offset-4 decoration-[1.5px]"
      >
        {children}
      </a>
    </p>
  );
}

export default function App() {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [ciudad, setCiudad] = useState('');
  const [observaciones, setObservaciones] = useState('');
  const [cantidades, setCantidades] = useState<Record<string, number>>(() =>
    PRODUCTOS.reduce<Record<string, number>>((acc, p) => {
      acc[p.id] = 0;
      return acc;
    }, {})
  );
  const [errores, setErrores] = useState<{
    nombre?: string;
    telefono?: string;
    productos?: string;
  }>({});

  const productosConMayor = useMemo(
    () => PRODUCTOS.filter((p) => p.precioMayor !== null && p.cantidadMayor !== null),
    []
  );

  const resumenPedido = useMemo(() => {
    const lineas = PRODUCTOS.map((producto) => {
      const cantidad = cantidades[producto.id] ?? 0;
      const aplicaMayor =
        producto.precio !== null &&
        producto.precioMayor !== null &&
        producto.cantidadMayor !== null &&
        cantidad >= producto.cantidadMayor;

      const precioAplicado = aplicaMayor ? producto.precioMayor : producto.precio;
      const subtotal = precioAplicado !== null ? precioAplicado * cantidad : null;

      return {
        producto,
        cantidad,
        aplicaMayor,
        precioAplicado,
        subtotal,
      };
    });

    const total = lineas.reduce((acc, item) => acc + (item.subtotal ?? 0), 0);
    const totalUnidades = lineas.reduce((acc, item) => acc + item.cantidad, 0);
    const haySinPrecio = lineas.some((item) => item.cantidad > 0 && item.producto.precio === null);

    return { lineas, total, totalUnidades, haySinPrecio };
  }, [cantidades]);

  function actualizarCantidad(id: string, nuevaCantidad: number) {
    const limpia = Number.isNaN(nuevaCantidad) ? 0 : Math.max(0, Math.floor(nuevaCantidad));
    setCantidades((prev) => ({ ...prev, [id]: limpia }));
    if (limpia > 0 && errores.productos) {
      setErrores((prev) => ({ ...prev, productos: undefined }));
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const nuevosErrores: { nombre?: string; telefono?: string; productos?: string } = {};
    if (!nombre.trim()) {
      nuevosErrores.nombre = 'Ingresá tu nombre para que sepamos quién hace el pedido.';
    }
    if (!telefono.trim()) {
      nuevosErrores.telefono = 'Ingresá tu número de teléfono o WhatsApp para poder responderte.';
    }
    if (resumenPedido.totalUnidades < 1) {
      nuevosErrores.productos = 'Sumá al menos un producto para armar tu pedido.';
    }

    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) {
      return;
    }

    const detalleProductos = resumenPedido.lineas
      .filter((item) => item.cantidad > 0)
      .map((item) => {
        const notaPrecio = item.producto.precio === null ? ' (precio a confirmar)' : '';
        return `${item.cantidad} x ${item.producto.nombre}${notaPrecio}`;
      })
      .join('\n');

    const totalTexto = resumenPedido.haySinPrecio
      ? `${formatearPrecio(resumenPedido.total)} (más productos con precio a confirmar)`
      : formatearPrecio(resumenPedido.total);

    const mensajeLineas = [
      'Hola, vengo de la web de Delfit y quiero hacer un pedido.',
      `Nombre: ${nombre.trim()}`,
      `Teléfono: ${telefono.trim()}`,
      `Ciudad o barrio: ${ciudad.trim() || 'Sin especificar'}`,
      '',
      'Pedido:',
      detalleProductos,
      '',
      `Total: ${totalTexto}`,
      `Observaciones: ${observaciones.trim() || 'Ninguna'}`,
    ];

    const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensajeLineas.join('\n'))}`;
    const win = window.open(url, '_blank', 'noopener,noreferrer');
    if (win) {
      win.opener = null;
    }
  }

  return (
    <div className="min-h-screen bg-crema-claro text-cacao-oliva">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-oliva focus:text-crema-claro focus:px-4 focus:py-3 focus:rounded-md focus:font-bold"
      >
        Ir al contenido principal
      </a>

      {/* Encabezado */}
      <header className="bg-crema-claro border-b-2 border-dorado">
        <div className="max-w-[1120px] mx-auto px-5 md:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
          <a href="#inicio" className="inline-flex items-center gap-3 min-h-[44px] shrink-0">
            <LogoCircular sizeClass="w-12 h-12" />
            <span className="font-display font-extrabold text-[1.08rem] text-oliva whitespace-nowrap">
              Delfit Saludable
            </span>
          </a>

          <nav aria-label="Navegación principal" className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href="#productos"
              className="min-h-[44px] inline-flex items-center font-bold text-[0.95rem] text-oliva hover:text-cacao-oliva hover:underline underline-offset-4 whitespace-nowrap"
            >
              Productos
            </a>
            <a
              href="#quien-esta-detras"
              className="min-h-[44px] inline-flex items-center font-bold text-[0.95rem] text-oliva hover:text-cacao-oliva hover:underline underline-offset-4 whitespace-nowrap"
            >
              Quién está detrás
            </a>
            <a
              href="#pedido"
              className="min-h-[44px] inline-flex items-center font-bold text-[0.95rem] text-oliva hover:text-cacao-oliva hover:underline underline-offset-4 whitespace-nowrap"
            >
              Armar pedido
            </a>
            <a
              href="#preguntas"
              className="min-h-[44px] inline-flex items-center font-bold text-[0.95rem] text-oliva hover:text-cacao-oliva hover:underline underline-offset-4 whitespace-nowrap"
            >
              Preguntas
            </a>
          </nav>
        </div>
      </header>

      <main id="contenido-principal">
        {/* 1. Hero: ¿Qué es y para quién es? — Solo tipografía sobre #FBF6EE */}
        <section id="inicio" className="bg-crema-claro border-b border-dorado py-14 md:py-20">
          <div className="max-w-[1120px] mx-auto px-5 md:px-8">
            <div className="max-w-2xl">
              <h1 aria-label="Delfit Saludable" className="m-0 mb-8 inline-flex flex-col items-start select-none">
                <span aria-hidden="true" className="hero-stacked-line block">
                  DEL
                </span>
                <span aria-hidden="true" className="inline-flex flex-col items-center">
                  <span className="hero-stacked-line block">FIT</span>
                  <span className="hero-saludable block whitespace-nowrap">SALUDABLE</span>
                </span>
              </h1>

              <p className="text-[1.25rem] md:text-[1.45rem] font-bold text-oliva mb-3 leading-snug">
                Nutrición hecha con intención
              </p>

              <p className="text-[1.05rem] md:text-[1.125rem] leading-relaxed max-w-[60ch] mb-8">
                Barritas proteicas sabor maní y chocolate{' '}
                <span className="completar">[COMPLETAR validar contra el rotulado]</span>, waffles de vainilla,
                waffles de avena y banana y más opciones hechas por una nutricionista para{' '}
                <span className="completar">[COMPLETAR]</span>.
              </p>

              <BotonArmarPedido />
            </div>

            <EnlaceSiguiente href="#problema">
              ¿Te cuesta elegir qué comer entre horas? Seguí leyendo →
            </EnlaceSiguiente>
          </div>
        </section>

        {/* 2. Problema: ¿Entienden lo que me pasa? */}
        <section className="bg-crema border-b border-dorado py-14 md:py-20" aria-labelledby="problema">
          <div className="max-w-[1120px] mx-auto px-5 md:px-8">
            <hr className="w-16 border-t-2 border-dorado mb-5" />
            <h2 id="problema" className="font-extrabold text-[clamp(1.6rem,3.6vw,2.25rem)] leading-tight mb-5">
              Cuando buscás algo para comer entre horas, querés saber qué elegís
            </h2>
            <p className="max-w-[64ch] mb-6">
              <span className="completar">[COMPLETAR]</span>
            </p>

            <ul className="grid grid-cols-1 gap-4 max-w-[70ch] list-none p-0 m-0">
              <li className="bg-crema-claro border border-dorado rounded-xl p-5 md:p-6">
                <span className="block font-bold text-oliva mb-1.5">Tu dolor real al elegir snacks</span>
                <span className="completar">[COMPLETAR]</span>
              </li>
              <li className="bg-crema-claro border border-dorado rounded-xl p-5 md:p-6">
                <span className="block font-bold text-oliva mb-1.5">En tus propias palabras</span>
                <p className="italic m-0">“<span className="completar">[COMPLETAR]</span>”</p>
              </li>
              <li className="bg-crema-claro border border-dorado rounded-xl p-5 md:p-6">
                <span className="block font-bold text-oliva mb-1.5">Qué te impulsa a comprar y qué te frena</span>
                <span className="completar">[COMPLETAR]</span>
              </li>
            </ul>

            <EnlaceSiguiente href="#productos">
              Mirá los cinco productos con sus ingredientes y precios →
            </EnlaceSiguiente>
          </div>
        </section>

        {/* 3. Productos y precios: ¿Qué hay y cuánto cuesta? */}
        <section className="bg-crema-claro border-b border-dorado py-14 md:py-20" aria-labelledby="productos">
          <div className="max-w-[1120px] mx-auto px-5 md:px-8">
            <hr className="w-16 border-t-2 border-dorado mb-5" />
            <h2 id="productos" className="font-extrabold text-[clamp(1.6rem,3.6vw,2.25rem)] leading-tight mb-4">
              Conocé cada producto, sus ingredientes y su precio antes de pedir
            </h2>
            <p className="max-w-[64ch] mb-8">
              Acá tenés las cinco opciones con su presentación, lista completa de ingredientes, alérgenos y forma de
              conservación.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {PRODUCTOS.map((producto) => (
                <article
                  key={producto.id}
                  className="bg-salvia border-[1.5px] border-oliva rounded-xl p-5 flex flex-col gap-4"
                >
                  {producto.foto ? (
                    <div className="w-full aspect-[4/3] overflow-hidden rounded-lg border border-dorado bg-crema-claro">
                      <img
                        src={producto.foto}
                        alt={producto.nombre}
                        className="w-full h-full object-cover object-center"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <EspacioFoto etiqueta="foto del producto" aspecto="aspect-[4/3]" fondo="bg-crema-claro" />
                  )}

                  <div>
                    <h3 className="font-extrabold text-[1.2rem] leading-snug text-oliva mb-2">
                      {esMarcadorCompletar(producto.nombre) ? (
                        <span className="completar">{producto.nombre}</span>
                      ) : (
                        producto.nombre
                      )}
                    </h3>
                    {producto.notaNombre && (
                      <p className="mb-2">
                        <span className="completar">{producto.notaNombre}</span>
                      </p>
                    )}
                    <p className="m-0 text-[0.98rem]">
                      {producto.descripcion ?? <span className="completar">[COMPLETAR]</span>}
                    </p>
                  </div>

                  <dl className="flex flex-col gap-2.5 m-0">
                    <div className="border-t border-dorado pt-2">
                      <dt className="font-bold text-oliva text-[0.92rem]">Presentación (peso y unidades)</dt>
                      <dd className="m-0 text-[0.96rem]">
                        {producto.presentacion ?? <span className="completar">[COMPLETAR]</span>}
                      </dd>
                    </div>
                    <div className="border-t border-dorado pt-2">
                      <dt className="font-bold text-oliva text-[0.92rem]">Ingredientes completos</dt>
                      <dd className="m-0 text-[0.96rem]">
                        {producto.ingredientes ?? <span className="completar">[COMPLETAR]</span>}
                      </dd>
                    </div>
                    <div className="border-t border-dorado pt-2">
                      <dt className="font-bold text-oliva text-[0.92rem]">Conservación y vencimiento</dt>
                      <dd className="m-0 text-[0.96rem]">
                        Conservación: {producto.conservacion ?? <span className="completar">[COMPLETAR]</span>} ·
                        Vencimiento: {producto.vencimiento ?? <span className="completar">[COMPLETAR]</span>}
                      </dd>
                    </div>
                  </dl>

                  <div className="bg-crema-claro border-2 border-oliva rounded-md px-3.5 py-2.5">
                    <span className="block font-display font-extrabold text-[0.82rem] tracking-wide text-oliva mb-1">
                      ALÉRGENOS
                    </span>
                    <span className="text-[0.96rem]">
                      {producto.alergenos ?? <span className="completar">[COMPLETAR]</span>}
                    </span>
                  </div>

                  <div className="mt-auto pt-3 border-t-2 border-dorado flex items-baseline justify-between gap-3">
                    <span className="font-bold text-oliva">Precio</span>
                    <span className="font-display font-extrabold text-[1.15rem] text-terracota tabular-nums">
                      {producto.precio !== null ? (
                        formatearPrecio(producto.precio)
                      ) : (
                        <span className="completar">[COMPLETAR]</span>
                      )}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-9">
              <BotonArmarPedido />
            </div>

            <EnlaceSiguiente href="#beneficios">
              Conocé qué ganás al elegir estas opciones →
            </EnlaceSiguiente>
          </div>
        </section>

        {/* 4. Beneficios: ¿Qué gano yo? */}
        <section className="bg-crema border-b border-dorado py-14 md:py-20" aria-labelledby="beneficios">
          <div className="max-w-[1120px] mx-auto px-5 md:px-8">
            <hr className="w-16 border-t-2 border-dorado mb-5" />
            <h2 id="beneficios" className="font-extrabold text-[clamp(1.6rem,3.6vw,2.25rem)] leading-tight mb-4">
              Practicidad, sabor y claridad en cada porción
            </h2>
            <p className="max-w-[64ch] mb-8">
              Pensado para que sepas qué estás comprando y armes tu pedido en pocos minutos.
            </p>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-5 list-none p-0 m-0">
              <li className="bg-salvia border border-dorado rounded-xl p-6">
                <h3 className="font-extrabold text-[1.18rem] text-oliva mb-2">Practicidad para tu rutina</h3>
                <p className="m-0">
                  Porciones listas para organizar tus momentos del día. <span className="completar">[COMPLETAR]</span>
                </p>
              </li>
              <li className="bg-salvia border border-dorado rounded-xl p-6">
                <h3 className="font-extrabold text-[1.18rem] text-oliva mb-2">Sabor en distintas opciones</h3>
                <p className="m-0">
                  Variedad de productos y sabores para elegir según tu gusto: <span className="completar">[COMPLETAR]</span>.
                </p>
              </li>
              <li className="bg-salvia border border-dorado rounded-xl p-6">
                <h3 className="font-extrabold text-[1.18rem] text-oliva mb-2">Ingredientes a la vista</h3>
                <p className="m-0">
                  Cada producto muestra su presentación, ingredientes completos, alérgenos y conservación antes de pedir.
                </p>
              </li>
              <li className="bg-salvia border border-dorado rounded-xl p-6">
                <h3 className="font-extrabold text-[1.18rem] text-oliva mb-2">Facilidad para pedir</h3>
                <p className="m-0">
                  Sin crear cuenta ni completar registros largos: elegís las cantidades y enviás el mensaje listo por
                  WhatsApp.
                </p>
              </li>
            </ul>

            <EnlaceSiguiente href="#quien-esta-detras">
              Conocé quién está detrás y cómo se elaboran los productos →
            </EnlaceSiguiente>
          </div>
        </section>

        {/* 5. Quién está detrás: ¿Por qué Delfit? */}
        <section className="bg-crema-claro border-b border-dorado py-14 md:py-20" aria-labelledby="quien-esta-detras">
          <div className="max-w-[1120px] mx-auto px-5 md:px-8">
            <hr className="w-16 border-t-2 border-dorado mb-5" />
            <h2
              id="quien-esta-detras"
              className="font-extrabold text-[clamp(1.6rem,3.6vw,2.25rem)] leading-tight mb-8"
            >
              Quién elabora cada pedido y cómo se trabaja en Delfit
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-8 items-start">
              <div className="max-w-[320px]">
                <EspacioFoto etiqueta="foto profesional" aspecto="aspect-[3/4]" fondo="bg-crema" />
              </div>

              <div className="max-w-[64ch]">
                <p className="mb-4">
                  Delfit Saludable es una marca de productos alimenticios hechos por una nutricionista.
                </p>
                <p className="mb-6">
                  <strong className="text-oliva">Cómo se elaboran los productos:</strong>{' '}
                  <span className="completar">[COMPLETAR]</span>
                </p>

                <div className="bg-salvia border border-dorado rounded-xl p-6">
                  <h3 className="font-extrabold text-[1.15rem] text-oliva mb-3">Credenciales y recorrido</h3>
                  <ul className="space-y-2.5 pl-5 m-0 list-disc">
                    <li>
                      <strong className="text-oliva">Formación:</strong> Nutricionista —{' '}
                      <span className="completar">[COMPLETAR]</span>
                    </li>
                    <li>
                      <strong className="text-oliva">Matrícula:</strong>{' '}
                      <span className="completar">[COMPLETAR]</span>
                    </li>
                    <li>
                      <strong className="text-oliva">Años de práctica:</strong>{' '}
                      <span className="completar">[COMPLETAR]</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <EnlaceSiguiente href="#opiniones">
              Mirá lo que comparten quienes ya compraron →
            </EnlaceSiguiente>
          </div>
        </section>

        {/* 6. Prueba social real: ¿Alguien como yo ya lo compró? */}
        <section className="bg-crema border-b border-dorado py-14 md:py-20" aria-labelledby="opiniones">
          <div className="max-w-[1120px] mx-auto px-5 md:px-8">
            <hr className="w-16 border-t-2 border-dorado mb-5" />
            <h2 id="opiniones" className="font-extrabold text-[clamp(1.6rem,3.6vw,2.25rem)] leading-tight mb-6">
              Lo que cuentan quienes ya eligieron Delfit
            </h2>

            <div className="bg-salvia border border-dorado rounded-xl p-6 max-w-[68ch]">
              <p className="m-0">
                <span className="completar">[COMPLETAR]</span>
              </p>
            </div>

            <EnlaceSiguiente href="#pedido">
              ¿Listo para armar tu pedido? Bajá al formulario →
            </EnlaceSiguiente>
          </div>
        </section>

        {/* 7. Armá tu pedido: ¿Cómo compro? */}
        <section className="bg-crema-claro border-b border-dorado py-14 md:py-20" aria-labelledby="pedido">
          <div className="max-w-[1120px] mx-auto px-5 md:px-8">
            <hr className="w-16 border-t-2 border-dorado mb-5" />
            <h2 id="pedido" className="font-extrabold text-[clamp(1.6rem,3.6vw,2.25rem)] leading-tight mb-6">
              Armá tu pedido y envialo por WhatsApp
            </h2>

            {/* 3 pasos cortos */}
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 list-none p-0 m-0 mb-8">
              <li className="bg-crema border border-dorado rounded-xl p-5">
                <span className="inline-block font-display font-extrabold text-[0.88rem] text-oliva border-b-2 border-dorado pb-1 mb-2">
                  Paso 1
                </span>
                <p className="m-0 font-bold text-cacao-oliva">Elegí tus productos y cantidades.</p>
              </li>
              <li className="bg-crema border border-dorado rounded-xl p-5">
                <span className="inline-block font-display font-extrabold text-[0.88rem] text-oliva border-b-2 border-dorado pb-1 mb-2">
                  Paso 2
                </span>
                <p className="m-0 font-bold text-cacao-oliva">Completá tus datos de contacto y entrega.</p>
              </li>
              <li className="bg-crema border border-dorado rounded-xl p-5">
                <span className="inline-block font-display font-extrabold text-[0.88rem] text-oliva border-b-2 border-dorado pb-1 mb-2">
                  Paso 3
                </span>
                <p className="m-0 font-bold text-cacao-oliva">Enviá el mensaje prearmado por WhatsApp.</p>
              </li>
            </ol>

            {/* Reglas de venta */}
            <div className="bg-salvia border border-dorado rounded-xl p-5 md:p-6 mb-10">
              <h3 className="font-extrabold text-[1.1rem] text-oliva mb-3">Condiciones de compra y entrega</h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3 m-0 text-[0.96rem]">
                <div>
                  <dt className="font-bold text-oliva">Precio por cantidad</dt>
                  <dd className="m-0"><span className="completar">[COMPLETAR]</span></dd>
                </div>
                <div>
                  <dt className="font-bold text-oliva">Pedido mínimo</dt>
                  <dd className="m-0"><span className="completar">[COMPLETAR]</span></dd>
                </div>
                <div>
                  <dt className="font-bold text-oliva">Zonas de entrega</dt>
                  <dd className="m-0"><span className="completar">[COMPLETAR]</span></dd>
                </div>
                <div>
                  <dt className="font-bold text-oliva">Costo de envío</dt>
                  <dd className="m-0"><span className="completar">[COMPLETAR]</span></dd>
                </div>
                <div>
                  <dt className="font-bold text-oliva">Medios de pago</dt>
                  <dd className="m-0"><span className="completar">[COMPLETAR]</span></dd>
                </div>
                <div>
                  <dt className="font-bold text-oliva">Tiempos de entrega</dt>
                  <dd className="m-0"><span className="completar">[COMPLETAR]</span></dd>
                </div>
              </dl>
            </div>

            {/* Formulario interactivo de armado de pedido */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="max-w-[680px] mx-auto bg-white border-[1.5px] border-oliva rounded-2xl p-5 sm:p-7 md:p-8 shadow-sm"
            >
              <div className="space-y-5">
                <div>
                  <label htmlFor="campo-nombre" className="block font-bold text-cacao-oliva mb-1.5">
                    Nombre
                  </label>
                  <input
                    id="campo-nombre"
                    name="nombre"
                    type="text"
                    autoComplete="name"
                    value={nombre}
                    onChange={(e) => {
                      setNombre(e.target.value);
                      if (errores.nombre) {
                        setErrores((prev) => ({ ...prev, nombre: undefined }));
                      }
                    }}
                    placeholder="Tu nombre"
                    aria-invalid={Boolean(errores.nombre)}
                    aria-describedby={errores.nombre ? 'error-nombre' : undefined}
                    className={`w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-crema-claro border-[1.5px] text-cacao-oliva placeholder:text-cacao-oliva/75 text-[1rem] ${
                      errores.nombre ? 'border-terracota' : 'border-dorado'
                    }`}
                  />
                  {errores.nombre && (
                    <p id="error-nombre" role="alert" className="mt-1.5 text-[0.92rem] font-bold text-terracota">
                      Error: {errores.nombre}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="campo-telefono" className="block font-bold text-cacao-oliva mb-1.5">
                    Teléfono
                  </label>
                  <input
                    id="campo-telefono"
                    name="telefono"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={telefono}
                    onChange={(e) => {
                      setTelefono(e.target.value);
                      if (errores.telefono) {
                        setErrores((prev) => ({ ...prev, telefono: undefined }));
                      }
                    }}
                    placeholder="Ej.: 3411234567"
                    aria-invalid={Boolean(errores.telefono)}
                    aria-describedby={errores.telefono ? 'error-telefono' : undefined}
                    className={`w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-crema-claro border-[1.5px] text-cacao-oliva placeholder:text-cacao-oliva/75 text-[1rem] ${
                      errores.telefono ? 'border-terracota' : 'border-dorado'
                    }`}
                  />
                  {errores.telefono && (
                    <p id="error-telefono" role="alert" className="mt-1.5 text-[0.92rem] font-bold text-terracota">
                      Error: {errores.telefono}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="campo-ciudad" className="block font-bold text-cacao-oliva mb-1.5">
                    Ciudad o barrio de entrega
                  </label>
                  <input
                    id="campo-ciudad"
                    name="ciudad"
                    type="text"
                    value={ciudad}
                    onChange={(e) => setCiudad(e.target.value)}
                    placeholder="Ciudad y barrio donde recibís el pedido"
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-crema-claro border-[1.5px] border-dorado text-cacao-oliva placeholder:text-cacao-oliva/75 text-[1rem]"
                  />
                </div>
              </div>

              {/* Bloque de productos dentro del formulario */}
              <div className="mt-8 border-t border-dorado pt-6">
                <h3 className="font-display font-extrabold text-[0.95rem] tracking-wide uppercase text-oliva mb-4">
                  Productos
                </h3>

                {/* Solo se muestra si al menos un producto tiene precioMayor y cantidadMayor definidos */}
                {productosConMayor.length > 0 && (
                  <div className="mb-5 bg-crema border border-dorado rounded-xl p-4 text-[0.96rem] text-cacao-oliva">
                    <p className="m-0">
                      Al alcanzar la cantidad indicada de un mismo producto, aplicamos el{' '}
                      <strong>precio por mayor</strong> automáticamente.
                    </p>
                  </div>
                )}

                <div className="divide-y divide-dorado/70">
                  {resumenPedido.lineas.map(({ producto, cantidad, aplicaMayor, subtotal }) => {
                    const tieneMayor = producto.precioMayor !== null && producto.cantidadMayor !== null;

                    return (
                      <div key={producto.id} className="py-5 first:pt-1">
                        <div className="flex items-start gap-3.5">
                          {producto.foto ? (
                            <img
                              src={producto.foto}
                              alt={producto.nombre}
                              className="w-16 h-16 rounded-xl object-cover object-center border border-dorado shrink-0 bg-crema-claro"
                              width={64}
                              height={64}
                            />
                          ) : (
                            <div
                              role="img"
                              aria-label={`Espacio reservado para foto de ${producto.nombre}`}
                              className="w-16 h-16 rounded-xl border-2 border-dashed border-oliva bg-crema-claro shrink-0 flex items-center justify-center p-1 text-center"
                            >
                              <span className="text-[0.62rem] font-bold leading-tight text-oliva">
                                [COMPLETAR]
                              </span>
                            </div>
                          )}

                          <div className="min-w-0 flex-1">
                            <p className="font-display font-extrabold text-[1.02rem] leading-snug text-oliva m-0">
                              {esMarcadorCompletar(producto.nombre) ? (
                                <span className="completar">{producto.nombre}</span>
                              ) : (
                                producto.nombre
                              )}
                            </p>

                            {producto.notaNombre && (
                              <p className="mt-1 mb-0">
                                <span className="completar text-[0.82em]">{producto.notaNombre}</span>
                              </p>
                            )}

                            <p className="mt-1 mb-0 text-[0.96rem] tabular-nums">
                              {producto.precio !== null ? (
                                <span className="font-bold text-terracota">
                                  {formatearPrecio(producto.precio)}
                                </span>
                              ) : (
                                <span className="completar">[COMPLETAR] precio</span>
                              )}
                            </p>

                            {tieneMayor && producto.precioMayor !== null && producto.cantidadMayor !== null && (
                              <p className="mt-0.5 mb-0 text-[0.9rem] text-cacao-oliva tabular-nums">
                                <strong className={aplicaMayor ? 'text-oliva' : ''}>
                                  {formatearPrecio(producto.precioMayor)}
                                </strong>{' '}
                                por mayor · {producto.cantidadMayor}+ u.
                                {aplicaMayor ? ' (aplicado)' : ''}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="mt-3.5 pl-[4.875rem] flex flex-wrap items-center justify-between gap-3">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              aria-label={`Quitar una unidad de ${producto.nombre}`}
                              onClick={() => actualizarCantidad(producto.id, cantidad - 1)}
                              className="w-11 h-11 rounded-full bg-crema border border-dorado text-oliva hover:bg-salvia flex items-center justify-center transition-colors shrink-0"
                            >
                              <Minus className="w-4 h-4" aria-hidden="true" />
                            </button>

                            <label htmlFor={`qty-${producto.id}`} className="sr-only">
                              Cantidad de {producto.nombre}
                            </label>
                            <input
                              id={`qty-${producto.id}`}
                              type="number"
                              min={0}
                              step={1}
                              inputMode="numeric"
                              value={cantidad}
                              onChange={(e) => actualizarCantidad(producto.id, parseInt(e.target.value, 10))}
                              className="qty-input w-14 h-11 text-center font-display font-extrabold text-[1.05rem] text-cacao-oliva bg-crema-claro border-[1.5px] border-dorado rounded-xl tabular-nums"
                            />

                            <button
                              type="button"
                              aria-label={`Sumar una unidad de ${producto.nombre}`}
                              onClick={() => actualizarCantidad(producto.id, cantidad + 1)}
                              className="w-11 h-11 rounded-full bg-crema border border-dorado text-oliva hover:bg-salvia flex items-center justify-center transition-colors shrink-0"
                            >
                              <Plus className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>

                          <span
                            className="font-display font-extrabold text-[1rem] text-cacao-oliva tabular-nums"
                            aria-label={`Subtotal de ${producto.nombre}`}
                          >
                            {subtotal !== null ? formatearPrecio(subtotal) : '—'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {errores.productos && (
                  <p role="alert" className="mt-3 text-[0.95rem] font-bold text-terracota">
                    Error: {errores.productos}
                  </p>
                )}

                {/* Total */}
                <div className="mt-6 bg-crema-claro border border-dorado rounded-xl px-5 py-4 flex items-center justify-between gap-4">
                  <span className="font-display font-extrabold text-[1.1rem] text-cacao-oliva">
                    Total del pedido
                  </span>
                  <span className="font-display font-extrabold text-[1.4rem] text-terracota tabular-nums">
                    {formatearPrecio(resumenPedido.total)}
                  </span>
                </div>

                {resumenPedido.haySinPrecio && (
                  <p className="mt-2.5 text-[0.9rem] text-cacao-oliva">
                    Los productos con precio pendiente no se suman al total; los confirmamos por WhatsApp.
                  </p>
                )}

                {/* Aviso de envío */}
                <div className="mt-3 bg-crema border border-dorado rounded-xl px-5 py-4">
                  <p className="m-0 text-[0.96rem] text-cacao-oliva">
                    <span className="completar">[COMPLETAR condiciones de envío]</span>
                  </p>
                </div>
              </div>

              {/* Observaciones */}
              <div className="mt-6">
                <label htmlFor="campo-observaciones" className="block font-bold text-cacao-oliva mb-1.5">
                  Observaciones
                </label>
                <textarea
                  id="campo-observaciones"
                  name="observaciones"
                  rows={3}
                  value={observaciones}
                  onChange={(e) => setObservaciones(e.target.value)}
                  placeholder="Horario de entrega, referencias, aclaraciones..."
                  className="w-full px-4 py-3 rounded-xl bg-crema-claro border-[1.5px] border-dorado text-cacao-oliva placeholder:text-cacao-oliva/75 text-[1rem] resize-y"
                />
              </div>

              {/* Botón de envío — único elemento verde #17794A con texto blanco */}
              <div className="mt-6">
                <button
                  type="submit"
                  className="w-full min-h-[52px] px-6 py-3.5 rounded-full bg-whatsapp hover:bg-whatsapp-oscuro text-white font-display font-extrabold text-[1.05rem] inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Enviar por WhatsApp</span>
                </button>
                <p className="mt-3 mb-0 text-center text-[0.92rem] text-cacao-oliva">
                  Este formulario solo arma el mensaje de WhatsApp. No guardamos tus datos.
                </p>
              </div>
            </form>

            <p className="mt-6 max-w-[680px] mx-auto text-[0.96rem]">
              <strong className="text-oliva">Qué pasa después de enviar:</strong>{' '}
              <span className="completar">[COMPLETAR]</span>
            </p>

            <EnlaceSiguiente href="#preguntas">
              ¿Te quedó alguna duda antes de enviar? Mirá las respuestas →
            </EnlaceSiguiente>
          </div>
        </section>

        {/* 8. Preguntas y objeciones: ¿Y si no me gusta? */}
        <section className="bg-crema border-b border-dorado py-14 md:py-20" aria-labelledby="preguntas">
          <div className="max-w-[1120px] mx-auto px-5 md:px-8">
            <hr className="w-16 border-t-2 border-dorado mb-5" />
            <h2 id="preguntas" className="font-extrabold text-[clamp(1.6rem,3.6vw,2.25rem)] leading-tight mb-6">
              Respuestas claras a las dudas más frecuentes
            </h2>

            <div className="flex flex-col gap-3.5 max-w-[70ch]">
              <details className="faq-item bg-salvia border-[1.5px] border-oliva rounded-xl px-5">
                <summary className="list-none cursor-pointer font-bold text-oliva py-4 min-h-[44px] flex items-center justify-between gap-4">
                  ¿Qué pasa si no me gusta o mi pedido llega en mal estado?
                </summary>
                <div className="border-t border-dorado py-4">
                  <p className="m-0">
                    <span className="completar">[COMPLETAR]</span>
                  </p>
                </div>
              </details>

              <details className="faq-item bg-salvia border-[1.5px] border-oliva rounded-xl px-5">
                <summary className="list-none cursor-pointer font-bold text-oliva py-4 min-h-[44px] flex items-center justify-between gap-4">
                  <span className="completar">[COMPLETAR]</span>
                </summary>
                <div className="border-t border-dorado py-4">
                  <p className="m-0">
                    <span className="completar">[COMPLETAR]</span>
                  </p>
                </div>
              </details>

              <details className="faq-item bg-salvia border-[1.5px] border-oliva rounded-xl px-5">
                <summary className="list-none cursor-pointer font-bold text-oliva py-4 min-h-[44px] flex items-center justify-between gap-4">
                  <span className="completar">[COMPLETAR]</span>
                </summary>
                <div className="border-t border-dorado py-4">
                  <p className="m-0">
                    <span className="completar">[COMPLETAR]</span>
                  </p>
                </div>
              </details>
            </div>

            <EnlaceSiguiente href="#empezar">
              ¿Querés volver a armar tu pedido? →
            </EnlaceSiguiente>
          </div>
        </section>

        {/* 9. Llamado final: ¿Cómo empiezo? */}
        <section className="bg-crema-claro border-b border-dorado py-14 md:py-20" aria-labelledby="empezar">
          <div className="max-w-[1120px] mx-auto px-5 md:px-8">
            <div className="bg-crema border-2 border-oliva rounded-2xl p-7 md:p-10 max-w-[68ch]">
              <hr className="w-16 border-t-2 border-dorado mb-5" />
              <h2 id="empezar" className="font-extrabold text-[clamp(1.6rem,3.6vw,2.2rem)] leading-tight mb-4">
                Elegí tus favoritos y prepará tu mensaje en un minuto
              </h2>
              <p className="mb-6">
                Seleccioná los productos en el formulario y enviá tu pedido directo por WhatsApp.
              </p>
              <BotonArmarPedido />
            </div>

            <EnlaceSiguiente href="#legal">
              Consultá el aviso legal y los datos de contacto →
            </EnlaceSiguiente>
          </div>
        </section>
      </main>

      {/* 10. Pie legal: ¿Es seguro? */}
      <footer className="bg-crema-claro py-12 md:py-16" aria-labelledby="legal">
        <div className="max-w-[1120px] mx-auto px-5 md:px-8">
          <div className="flex items-center gap-3.5 mb-6">
            <LogoCircular sizeClass="w-14 h-14" />
            <span className="font-display font-extrabold text-[1.15rem] text-oliva">Delfit Saludable</span>
          </div>

          <hr className="w-16 border-t-2 border-dorado mb-5" />
          <h2 id="legal" className="font-extrabold text-[clamp(1.4rem,3vw,1.9rem)] leading-tight mb-5">
            Comprá con tranquilidad: información legal y de contacto
          </h2>

          <div className="bg-crema border border-dorado rounded-xl p-5 max-w-[70ch] mb-8">
            <p className="m-0">
              El contenido de esta página es informativo y no reemplaza la consulta con un profesional de la salud.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ul className="list-none p-0 m-0 space-y-2.5">
              <li>
                <strong className="text-oliva">País:</strong> <span className="completar">[COMPLETAR]</span>
              </li>
              <li>
                <strong className="text-oliva">Responsable:</strong> <span className="completar">[COMPLETAR]</span>
              </li>
              <li>
                <strong className="text-oliva">Contacto:</strong> <span className="completar">[COMPLETAR]</span>
              </li>
              <li>
                <strong className="text-oliva">Habilitación o registro de los productos:</strong>{' '}
                <span className="completar">[COMPLETAR]</span>
              </li>
            </ul>

            <ul className="list-none p-0 m-0 space-y-2.5">
              <li>
                <strong className="text-oliva">Política de privacidad:</strong>{' '}
                <a href="[COMPLETAR]" className="inline-flex items-center min-h-[44px] underline underline-offset-4">
                  <span className="completar">[COMPLETAR]</span>
                </a>
              </li>
              <li>
                <strong className="text-oliva">Términos de venta:</strong>{' '}
                <a href="[COMPLETAR]" className="inline-flex items-center min-h-[44px] underline underline-offset-4">
                  <span className="completar">[COMPLETAR]</span>
                </a>
              </li>
              <li>
                <strong className="text-oliva">Aviso legal:</strong>{' '}
                <a href="[COMPLETAR]" className="inline-flex items-center min-h-[44px] underline underline-offset-4">
                  <span className="completar">[COMPLETAR]</span>
                </a>
              </li>
              <li>
                <strong className="text-oliva">Instagram:</strong>{' '}
                <a href="[COMPLETAR]" className="inline-flex items-center min-h-[44px] underline underline-offset-4">
                  <span className="completar">[COMPLETAR]</span>
                </a>
              </li>
            </ul>
          </div>

          <p className="mt-8 pt-5 border-t border-dorado text-[0.95rem]">
            Delfit Saludable · <span className="completar">[COMPLETAR]</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
