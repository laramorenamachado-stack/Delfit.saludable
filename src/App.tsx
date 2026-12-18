import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, MessageCircle, Minus, Plus, X } from 'lucide-react';

/**
 * Constante única para editar todos los productos, precios y rotulado en un solo lugar.
 * Completá cada valor `null` con el dato real (mantener `null` mientras falte).
 */
interface FilaNutricional {
  nutriente: string;
  cantidad: string;
  vd: string;
}

interface InfoNutricional {
  porcion: string | null;
  filas: FilaNutricional[];
  notaPie: string | null;
}

interface ProductoConfig {
  id: string;
  nombre: string;
  /** Ruta dentro de /public/images/ o null si todavía no hay foto */
  foto: string | null;
  /** Precio unitario en pesos argentinos (ej: 4500) o null si falta */
  precio: number | null;
  /** Precio unitario por mayor (ej: 3800) o null si no aplica o falta */
  precioMayor: number | null;
  /** Cantidad mínima de ese mismo producto para aplicar precioMayor (ej: 3) o null */
  cantidadMayor: number | null;
  nutricion: InfoNutricional | null;
  ingredientes: string | null;
}

const WHATSAPP_NUMERO = '5493413477727';
const LOGO_SRC = '/images/logo-delfit.jpg';

const PRODUCTOS: ProductoConfig[] = [
  {
    id: 'barritas-mani-chocolate',
    nombre: 'Barritas proteicas sabor maní y chocolate',
    foto: '/images/barritas-mani-chocolate.jpg',
    precio: null, // COMPLETAR precio unitario (ej: 4500)
    precioMayor: null, // COMPLETAR precio por mayor si aplica
    cantidadMayor: null, // COMPLETAR cantidad mínima para precio por mayor
    nutricion: {
      porcion: '54 g (1 unidad)',
      filas: [
        { nutriente: 'Valor energético', cantidad: '193 kcal (806 kJ)', vd: '10 %' },
        { nutriente: 'Carbohidratos', cantidad: '11,5 g', vd: '4 %' },
        { nutriente: 'Azúcares totales', cantidad: '4,1 g', vd: '–' },
        { nutriente: 'Azúcares añadidos', cantidad: '2,3 g', vd: '–' },
        { nutriente: 'Proteínas', cantidad: '20,3 g', vd: '27 %' },
        { nutriente: 'Grasas totales', cantidad: '7,1 g', vd: '13 %' },
        { nutriente: 'Grasas saturadas', cantidad: '2,6 g', vd: '12 %' },
        { nutriente: 'Grasas trans', cantidad: '0 g', vd: '–' },
        { nutriente: 'Fibra alimentaria', cantidad: '1,8 g', vd: '7 %' },
        { nutriente: 'Sodio', cantidad: '53 mg', vd: '2 %' },
      ],
      notaPie:
        '(*) % Valores Diarios con base en una dieta de 2000 kcal y 8400 kJ. Sus valores diarios pueden ser mayores o menores dependiendo de sus necesidades energéticas.',
    },
    ingredientes:
      'Proteína en polvo, claras de huevo, maní, harina de avena, avena, chocolate semiamargo, semillas de lino, stevia y esencia de vainilla.',
  },
  {
    id: 'waffles-vainilla',
    nombre: 'Waffles de vainilla',
    foto: '/images/waffles-vainilla.jpg',
    precio: null, // COMPLETAR precio unitario
    precioMayor: null, // COMPLETAR precio por mayor si aplica
    cantidadMayor: null, // COMPLETAR cantidad mínima para precio por mayor
    nutricion: null, // COMPLETAR información nutricional del rotulado
    ingredientes: null, // COMPLETAR ingredientes del rotulado
  },
  {
    id: 'waffles-avena-banana',
    nombre: 'Waffles de avena y banana',
    foto: null, // COMPLETAR foto del producto
    precio: null, // COMPLETAR precio unitario
    precioMayor: null, // COMPLETAR precio por mayor si aplica
    cantidadMayor: null, // COMPLETAR cantidad mínima para precio por mayor
    nutricion: null, // COMPLETAR información nutricional del rotulado
    ingredientes: null, // COMPLETAR ingredientes del rotulado
  },
  {
    id: 'producto-4',
    nombre: '[COMPLETAR producto 4]',
    foto: null, // COMPLETAR foto del producto
    precio: null, // COMPLETAR precio unitario
    precioMayor: null, // COMPLETAR precio por mayor si aplica
    cantidadMayor: null, // COMPLETAR cantidad mínima para precio por mayor
    nutricion: null, // COMPLETAR información nutricional del rotulado
    ingredientes: null, // COMPLETAR ingredientes del rotulado
  },
  {
    id: 'producto-5',
    nombre: '[COMPLETAR producto 5]',
    foto: null, // COMPLETAR foto del producto
    precio: null, // COMPLETAR precio unitario
    precioMayor: null, // COMPLETAR precio por mayor si aplica
    cantidadMayor: null, // COMPLETAR cantidad mínima para precio por mayor
    nutricion: null, // COMPLETAR información nutricional del rotulado
    ingredientes: null, // COMPLETAR ingredientes del rotulado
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
      className={`${sizeClass} relative inline-block overflow-hidden rounded-full border-2 border-verde-bosque bg-crema-lima shrink-0`}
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
      className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 bg-lima hover:bg-menta active:scale-[0.98] text-verde-bosque font-bold text-[1.05rem] rounded-md border-2 border-verde-bosque transition-all duration-150 whitespace-nowrap"
    >
      Armar mi pedido
    </a>
  );
}

function EspacioFoto({
  etiqueta = 'foto del producto',
  aspecto = 'aspect-[3/4]',
  className = '',
}: {
  etiqueta?: string;
  aspecto?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Espacio reservado para ${etiqueta}`}
      className={`${aspecto} bg-base border-2 border-dashed border-verde-bosque/80 rounded-2xl flex flex-col items-center justify-center text-center p-5 gap-2 ${className}`}
    >
      <span className="completar">[COMPLETAR]</span>
      <span className="text-sm font-bold text-verde-bosque">{etiqueta}</span>
    </div>
  );
}

function EnlaceSiguiente({
  href,
  oscuro = false,
  children,
}: {
  href: string;
  oscuro?: boolean;
  children: React.ReactNode;
}) {
  return (
    <p className={`mt-10 pt-5 border-t ${oscuro ? 'border-lima/60' : 'border-musgo/60'}`}>
      <a
        href={href}
        className={`inline-flex items-center min-h-[44px] font-bold underline underline-offset-4 decoration-[1.5px] ${
          oscuro ? 'text-crema-lima hover:text-lima' : 'text-verde-bosque hover:text-musgo'
        }`}
      >
        {children}
      </a>
    </p>
  );
}

function ModalRotulado({
  producto,
  onClose,
}: {
  producto: ProductoConfig;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const titleId = `modal-titulo-${producto.id}`;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-verde-bosque/75 flex items-end md:items-center justify-center p-0 md:p-6"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
        className="modal-sheet-anim w-full md:max-w-xl max-h-[88svh] bg-base text-verde-bosque border-t-2 md:border-2 border-verde-bosque rounded-t-3xl md:rounded-2xl flex flex-col shadow-[0_16px_48px_rgba(31,63,10,0.3)]"
      >
        <div className="flex items-start justify-between gap-4 px-5 sm:px-6 pt-5 pb-4 border-b border-musgo/50 shrink-0">
          <h2 id={titleId} className="font-display font-extrabold text-[1.2rem] sm:text-[1.35rem] leading-snug text-verde-bosque m-0">
            {esMarcadorCompletar(producto.nombre) ? (
              <span className="completar">{producto.nombre}</span>
            ) : (
              producto.nombre
            )}
          </h2>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="w-11 h-11 rounded-full bg-crema-lima text-verde-bosque border border-verde-bosque hover:bg-menta active:scale-95 flex items-center justify-center shrink-0 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 sm:px-6 py-5 space-y-6">
          {/* 1. INFORMACIÓN NUTRICIONAL */}
          <section aria-label="Información nutricional">
            <h3 className="font-display font-extrabold text-[0.95rem] tracking-wide uppercase text-verde-bosque m-0 mb-3">
              INFORMACIÓN NUTRICIONAL
            </h3>

            {producto.nutricion ? (
              <>
                {producto.nutricion.porcion && (
                  <p className="m-0 mb-3 text-[0.96rem] text-verde-bosque">
                    Porción: {producto.nutricion.porcion}
                  </p>
                )}

                <div className="overflow-x-auto rounded-xl border border-verde-bosque/40 bg-crema-lima/50">
                  <table className="w-full border-collapse text-[0.9rem] text-left">
                    <thead>
                      <tr className="border-b border-verde-bosque/40 bg-menta">
                        <th scope="col" className="py-2.5 px-3 font-bold text-verde-bosque">
                          Información nutricional
                        </th>
                        <th scope="col" className="py-2.5 px-3 font-bold text-verde-bosque text-right whitespace-nowrap">
                          Cantidad por porción
                        </th>
                        <th scope="col" className="py-2.5 px-3 font-bold text-verde-bosque text-right whitespace-nowrap">
                          % VD (*)
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {producto.nutricion.filas.map((fila) => (
                        <tr key={fila.nutriente} className="border-b border-musgo/30 last:border-b-0">
                          <th scope="row" className="py-2 px-3 font-normal text-verde-bosque">
                            {fila.nutriente}
                          </th>
                          <td className="py-2 px-3 text-right tabular-nums text-verde-bosque whitespace-nowrap">
                            {fila.cantidad}
                          </td>
                          <td className="py-2 px-3 text-right tabular-nums text-verde-bosque whitespace-nowrap">
                            {fila.vd}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {producto.nutricion.notaPie && (
                  <p className="mt-3 mb-0 text-[0.84rem] leading-snug text-verde-bosque">
                    {producto.nutricion.notaPie}
                  </p>
                )}
              </>
            ) : (
              <p className="m-0">
                <span className="completar">[COMPLETAR]</span>
              </p>
            )}
          </section>

          {/* 2. INGREDIENTES */}
          <section aria-label="Ingredientes" className="border-t border-musgo/40 pt-5">
            <h3 className="font-display font-extrabold text-[0.95rem] tracking-wide uppercase text-verde-bosque m-0 mb-3">
              INGREDIENTES
            </h3>

            {producto.ingredientes ? (
              <p className="m-0 text-[0.98rem] leading-relaxed text-verde-bosque">
                {producto.ingredientes}
              </p>
            ) : (
              <p className="m-0">
                <span className="completar">[COMPLETAR]</span>
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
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

  // Modal "Ver más" con rotulado
  const [productoModal, setProductoModal] = useState<ProductoConfig | null>(null);
  const modalTriggerRef = useRef<HTMLButtonElement | null>(null);

  // Seguimiento vertical de pantallas de producto
  const productosFeedRef = useRef<HTMLDivElement | null>(null);
  const productSlideRefs = useRef<(HTMLElement | null)[]>([]);
  const [indiceProductoActivo, setIndiceProductoActivo] = useState(0);
  const [productosEnVista, setProductosEnVista] = useState(false);
  const [ocultarDesliza, setOcultarDesliza] = useState(false);

  // Visibilidad de la sección #pedido para ocultar la barra fija inferior
  const pedidoSectionRef = useRef<HTMLElement | null>(null);
  const [pedidoEnVista, setPedidoEnVista] = useState(false);

  // Observador para animaciones suaves de entrada (.reveal)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elementos = Array.from(document.querySelectorAll('.reveal'));

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      elementos.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    elementos.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Observador de la lista vertical de productos (para indicador "1 de 5")
  useEffect(() => {
    const feedNode = productosFeedRef.current;
    if (!feedNode || typeof IntersectionObserver === 'undefined') return;

    const feedObserver = new IntersectionObserver(
      ([entry]) => {
        setProductosEnVista(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    feedObserver.observe(feedNode);

    const slideObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idxAttr = entry.target.getAttribute('data-product-index');
            if (idxAttr !== null) {
              setIndiceProductoActivo(parseInt(idxAttr, 10));
            }
          }
        });
      },
      { threshold: 0.55 }
    );

    productSlideRefs.current.forEach((el) => {
      if (el) slideObserver.observe(el);
    });

    return () => {
      feedObserver.disconnect();
      slideObserver.disconnect();
    };
  }, []);

  // Ocultar ayuda "Desliza" apenas la persona empieza a desplazarse
  useEffect(() => {
    function handleScroll() {
      const primerProducto = productSlideRefs.current[0];
      if (!primerProducto) return;
      const rect = primerProducto.getBoundingClientRect();
      if (rect.top < -32) {
        setOcultarDesliza(true);
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Observador para saber si la sección del pedido está visible
  useEffect(() => {
    const nodo = pedidoSectionRef.current;
    if (!nodo || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setPedidoEnVista(entry.isIntersecting);
      },
      { threshold: 0.08 }
    );

    observer.observe(nodo);
    return () => observer.disconnect();
  }, []);

  function abrirModal(producto: ProductoConfig, trigger: HTMLButtonElement) {
    modalTriggerRef.current = trigger;
    setProductoModal(producto);
  }

  function cerrarModal() {
    setProductoModal(null);
    requestAnimationFrame(() => {
      modalTriggerRef.current?.focus();
    });
  }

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

  const mostrarBarraFija = resumenPedido.totalUnidades > 0 && !pedidoEnVista;

  return (
    <div className="min-h-screen bg-base text-verde-bosque">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-verde-bosque focus:text-crema-lima focus:px-4 focus:py-3 focus:rounded-md focus:font-bold"
      >
        Ir al contenido principal
      </a>

      {/* Encabezado */}
      <header className="bg-base border-b border-musgo/60">
        <div className="max-w-[1120px] mx-auto px-5 md:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
          <a href="#inicio" className="inline-flex items-center gap-3 min-h-[44px] shrink-0">
            <LogoCircular sizeClass="w-12 h-12" />
            <span className="font-display font-extrabold text-[1.08rem] text-verde-bosque whitespace-nowrap">
              Delfit Saludable
            </span>
          </a>

          <nav aria-label="Navegación principal" className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href="#productos"
              className="min-h-[44px] inline-flex items-center font-bold text-[0.95rem] text-verde-bosque hover:text-musgo hover:underline underline-offset-4 whitespace-nowrap"
            >
              Productos
            </a>
            <a
              href="#quien-esta-detras"
              className="min-h-[44px] inline-flex items-center font-bold text-[0.95rem] text-verde-bosque hover:text-musgo hover:underline underline-offset-4 whitespace-nowrap"
            >
              Quién está detrás
            </a>
            <a
              href="#pedido"
              className="min-h-[44px] inline-flex items-center font-bold text-[0.95rem] text-verde-bosque hover:text-musgo hover:underline underline-offset-4 whitespace-nowrap"
            >
              Armar pedido
            </a>
            <a
              href="#preguntas"
              className="min-h-[44px] inline-flex items-center font-bold text-[0.95rem] text-verde-bosque hover:text-musgo hover:underline underline-offset-4 whitespace-nowrap"
            >
              Preguntas
            </a>
          </nav>
        </div>
      </header>

      <main id="contenido-principal">
        {/* 1. Hero: composición tipográfica animada sobre Base #F4FBE4 */}
        <section
          id="inicio"
          className="bg-base border-b border-musgo/50 py-14 md:py-20 overflow-x-clip"
        >
          <div className="max-w-[1120px] mx-auto px-5 md:px-8">
            <div className="max-w-2xl">
              <h1 aria-label="Delfit Saludable" className="m-0 mb-8 inline-flex flex-col items-start select-none">
                <span aria-hidden="true" className="hero-stacked-line hero-anim-del block">
                  DEL
                </span>
                <span aria-hidden="true" className="inline-flex flex-col items-center">
                  <span className="hero-stacked-line hero-anim-fit block">FIT</span>
                  <span className="hero-saludable hero-anim-saludable block whitespace-nowrap">SALUDABLE</span>
                </span>
              </h1>

              <p className="text-[1.25rem] md:text-[1.45rem] font-bold text-verde-bosque mb-3 leading-snug">
                Nutrición hecha con intención
              </p>

              <p className="text-[1.05rem] md:text-[1.125rem] text-verde-bosque leading-relaxed max-w-[60ch] mb-8">
                Barritas proteicas sabor maní y chocolate, waffles de vainilla, waffles de avena y banana y más
                opciones hechas por una nutricionista para <span className="completar">[COMPLETAR]</span>.
              </p>

              <BotonArmarPedido />
            </div>

            <EnlaceSiguiente href="#problema">
              ¿Te cuesta elegir qué comer entre horas? Seguí leyendo →
            </EnlaceSiguiente>
          </div>
        </section>

        {/* 2. Problema: panel oscuro Verde bosque */}
        <section
          className="reveal focus-light bg-verde-bosque text-crema-lima border-b border-musgo py-16 md:py-24"
          aria-labelledby="problema"
        >
          <div className="max-w-[1120px] mx-auto px-5 md:px-8">
            <hr className="w-16 border-t-2 border-lima mb-5" />
            <h2
              id="problema"
              className="font-extrabold text-[clamp(1.6rem,3.6vw,2.25rem)] leading-tight text-crema-lima mb-5"
            >
              Cuando buscás algo para comer entre horas, querés saber qué elegís
            </h2>
            <p className="max-w-[64ch] mb-6 text-crema-lima">
              <span className="completar-en-oscuro">[COMPLETAR]</span>
            </p>

            <ul className="grid grid-cols-1 gap-4 max-w-[70ch] list-none p-0 m-0">
              <li className="bg-crema-lima text-verde-bosque border border-lima rounded-2xl p-6">
                <span className="block font-bold text-verde-bosque mb-1.5">Tu dolor real al elegir snacks</span>
                <span className="completar">[COMPLETAR]</span>
              </li>
              <li className="bg-crema-lima text-verde-bosque border border-lima rounded-2xl p-6">
                <span className="block font-bold text-verde-bosque mb-1.5">En tus propias palabras</span>
                <p className="italic m-0">“<span className="completar">[COMPLETAR]</span>”</p>
              </li>
              <li className="bg-crema-lima text-verde-bosque border border-lima rounded-2xl p-6">
                <span className="block font-bold text-verde-bosque mb-1.5">Qué te impulsa a comprar y qué te frena</span>
                <span className="completar">[COMPLETAR]</span>
              </li>
            </ul>

            <EnlaceSiguiente href="#productos" oscuro>
              Mirá los cinco productos →
            </EnlaceSiguiente>
          </div>
        </section>

        {/* 3. Productos: franja de título + 5 pantallas 100svh verticales + cierre con botón */}
        <section aria-labelledby="productos" className="bg-base border-b border-musgo/50">
          {/* Franja corta de título */}
          <div className="bg-base py-12 md:py-16 border-b border-musgo/40">
            <div className="max-w-[1120px] mx-auto px-5 md:px-8">
              <hr className="w-16 border-t-2 border-lima mb-5" />
              <h2
                id="productos"
                className="font-extrabold text-[clamp(1.6rem,3.6vw,2.25rem)] leading-tight text-verde-bosque mb-3"
              >
                Conocé cada producto y su precio antes de pedir
              </h2>
              <p className="max-w-[64ch] m-0 text-musgo font-bold">
                Deslizá hacia abajo para recorrer los cinco productos.
              </p>
            </div>
          </div>

          {/* Pantallas verticales a pantalla completa */}
          <div ref={productosFeedRef} className="relative">
            {/* Indicador fijo a un costado mientras se recorren los productos */}
            {productosEnVista && (
              <div
                aria-live="polite"
                aria-label={`Producto ${indiceProductoActivo + 1} de ${PRODUCTOS.length}`}
                className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 bg-verde-bosque text-crema-lima border border-lima rounded-full px-3 py-1.5 text-[0.82rem] font-display font-extrabold tabular-nums shadow-[0_6px_18px_rgba(31,63,10,0.22)] pointer-events-none"
              >
                {indiceProductoActivo + 1} de {PRODUCTOS.length}
              </div>
            )}

            {PRODUCTOS.map((producto, idx) => {
              const cantidad = cantidades[producto.id] ?? 0;
              const esPrimero = idx === 0;

              return (
                <article
                  key={producto.id}
                  data-product-index={idx}
                  ref={(el) => {
                    productSlideRefs.current[idx] = el;
                  }}
                  className="snap-start h-[100svh] bg-crema-lima border-b border-musgo/40 flex flex-col justify-between overflow-hidden"
                >
                  <div className="max-w-[1120px] w-full mx-auto px-5 md:px-10 py-5 sm:py-7 lg:py-10 flex-1 min-h-0 flex flex-col lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center">
                    {/* Foto completa sin recortar */}
                    <div className="flex-1 min-h-0 w-full flex items-center justify-center mb-4 lg:mb-0 lg:h-full lg:max-h-[78svh]">
                      {producto.foto ? (
                        <img
                          src={producto.foto}
                          alt={producto.nombre}
                          className="max-h-full max-w-full w-auto h-auto object-contain rounded-2xl shadow-[0_10px_30px_rgba(31,63,10,0.12)]"
                          loading={esPrimero ? 'eager' : 'lazy'}
                        />
                      ) : (
                        <EspacioFoto
                          etiqueta="foto del producto"
                          aspecto="aspect-[3/4]"
                          className="h-full max-h-full w-auto max-w-full"
                        />
                      )}
                    </div>

                    {/* Datos simples: título, precio, selector, "Ver más" */}
                    <div className="shrink-0 flex flex-col gap-3.5 sm:gap-4 lg:gap-5 pr-8 lg:pr-0">
                      <h3 className="font-display font-extrabold text-[clamp(1.25rem,4.5vw,2.15rem)] leading-tight text-verde-bosque m-0">
                        {esMarcadorCompletar(producto.nombre) ? (
                          <span className="completar">{producto.nombre}</span>
                        ) : (
                          producto.nombre
                        )}
                      </h3>

                      <p className="m-0 font-display font-extrabold text-[1.25rem] sm:text-[1.4rem] text-verde-bosque tabular-nums">
                        {producto.precio !== null ? (
                          formatearPrecio(producto.precio)
                        ) : (
                          <span className="completar text-[0.78em]">[COMPLETAR] precio</span>
                        )}
                      </p>

                      <div className="flex flex-wrap items-center gap-3">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            aria-label={`Quitar una unidad de ${producto.nombre}`}
                            onClick={() => actualizarCantidad(producto.id, cantidad - 1)}
                            className="w-11 h-11 rounded-full bg-base border-[1.5px] border-verde-bosque text-verde-bosque hover:bg-menta active:scale-95 flex items-center justify-center transition-all shrink-0 cursor-pointer"
                          >
                            <Minus className="w-4 h-4" aria-hidden="true" />
                          </button>

                          <label htmlFor={`card-qty-${producto.id}`} className="sr-only">
                            Cantidad de {producto.nombre}
                          </label>
                          <input
                            id={`card-qty-${producto.id}`}
                            type="number"
                            min={0}
                            step={1}
                            inputMode="numeric"
                            value={cantidad}
                            onChange={(e) => actualizarCantidad(producto.id, parseInt(e.target.value, 10))}
                            className="qty-input w-12 h-11 text-center font-display font-extrabold text-[1.05rem] text-verde-bosque bg-base border-[1.5px] border-verde-bosque rounded-xl tabular-nums"
                          />

                          <button
                            type="button"
                            aria-label={`Sumar una unidad de ${producto.nombre}`}
                            onClick={() => actualizarCantidad(producto.id, cantidad + 1)}
                            className="w-11 h-11 rounded-full bg-base border-[1.5px] border-verde-bosque text-verde-bosque hover:bg-menta active:scale-95 flex items-center justify-center transition-all shrink-0 cursor-pointer"
                          >
                            <Plus className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => abrirModal(producto, e.currentTarget)}
                          className="min-h-[44px] px-5 py-2.5 rounded-md bg-base hover:bg-menta active:scale-[0.98] text-verde-bosque font-bold text-[0.96rem] border-[1.5px] border-verde-bosque transition-all cursor-pointer whitespace-nowrap"
                        >
                          Ver más
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Ayuda "Desliza" en el primer producto (desaparece al desplazarse) */}
                  {esPrimero && !ocultarDesliza && (
                    <div className="shrink-0 pb-3.5 pt-1 flex items-center justify-center gap-1.5 text-verde-bosque font-bold text-[0.9rem]">
                      <span>Desliza</span>
                      <ArrowDown className="w-4 h-4 desliza-arrow" aria-hidden="true" />
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* Cierre de la sección de productos con segundo botón "Armar mi pedido" */}
          <div className="bg-base py-12 md:py-14">
            <div className="max-w-[1120px] mx-auto px-5 md:px-8">
              <BotonArmarPedido />
              <EnlaceSiguiente href="#beneficios">
                Conocé qué ganás al elegir estas opciones →
              </EnlaceSiguiente>
            </div>
          </div>
        </section>

        {/* 4. Beneficios: panel oscuro Verde bosque */}
        <section
          className="reveal focus-light bg-verde-bosque text-crema-lima border-b border-musgo py-16 md:py-24"
          aria-labelledby="beneficios"
        >
          <div className="max-w-[1120px] mx-auto px-5 md:px-8">
            <hr className="w-16 border-t-2 border-lima mb-5" />
            <h2
              id="beneficios"
              className="font-extrabold text-[clamp(1.6rem,3.6vw,2.25rem)] leading-tight text-crema-lima mb-4"
            >
              Practicidad, sabor y claridad en cada porción
            </h2>
            <p className="max-w-[64ch] mb-8 text-crema-lima">
              Pensado para que sepas qué estás comprando y armes tu pedido en pocos minutos.
            </p>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 list-none p-0 m-0">
              <li className="bg-crema-lima text-verde-bosque border border-lima rounded-2xl p-6">
                <h3 className="font-extrabold text-[1.18rem] text-verde-bosque mb-2">Practicidad para tu rutina</h3>
                <p className="m-0">
                  Porciones listas para organizar tus momentos del día. <span className="completar">[COMPLETAR]</span>
                </p>
              </li>
              <li className="bg-crema-lima text-verde-bosque border border-lima rounded-2xl p-6">
                <h3 className="font-extrabold text-[1.18rem] text-verde-bosque mb-2">Sabor en distintas opciones</h3>
                <p className="m-0">
                  Variedad de productos y sabores para elegir según tu gusto:{' '}
                  <span className="completar">[COMPLETAR]</span>.
                </p>
              </li>
              <li className="bg-crema-lima text-verde-bosque border border-lima rounded-2xl p-6">
                <h3 className="font-extrabold text-[1.18rem] text-verde-bosque mb-2">Ingredientes a la vista</h3>
                <p className="m-0">
                  Podés abrir el rotulado de cada producto antes de hacer tu pedido.
                </p>
              </li>
              <li className="bg-crema-lima text-verde-bosque border border-lima rounded-2xl p-6">
                <h3 className="font-extrabold text-[1.18rem] text-verde-bosque mb-2">Facilidad para pedir</h3>
                <p className="m-0">
                  Sin crear cuenta ni completar registros largos: elegís las cantidades y enviás el mensaje listo por
                  WhatsApp.
                </p>
              </li>
            </ul>

            <EnlaceSiguiente href="#quien-esta-detras" oscuro>
              Conocé quién está detrás y cómo se elaboran los productos →
            </EnlaceSiguiente>
          </div>
        </section>

        {/* 5. Quién está detrás: Base #F4FBE4 */}
        <section className="reveal bg-base border-b border-musgo/50 py-16 md:py-24" aria-labelledby="quien-esta-detras">
          <div className="max-w-[1120px] mx-auto px-5 md:px-8">
            <hr className="w-16 border-t-2 border-lima mb-5" />
            <h2
              id="quien-esta-detras"
              className="font-extrabold text-[clamp(1.6rem,3.6vw,2.25rem)] leading-tight text-verde-bosque mb-8"
            >
              Quién elabora cada pedido y cómo se trabaja en Delfit
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-8 items-start">
              <div className="max-w-[320px]">
                <EspacioFoto etiqueta="foto profesional" aspecto="aspect-[3/4]" />
              </div>

              <div className="max-w-[64ch]">
                <p className="mb-4 text-verde-bosque">
                  Delfit Saludable es una marca de productos alimenticios hechos por una nutricionista.
                </p>
                <p className="mb-6 text-verde-bosque">
                  <strong className="text-verde-bosque">Cómo se elaboran los productos:</strong>{' '}
                  <span className="completar">[COMPLETAR]</span>
                </p>

                <div className="bg-crema-lima border border-musgo/60 rounded-2xl p-6">
                  <h3 className="font-extrabold text-[1.15rem] text-verde-bosque mb-3">Credenciales y recorrido</h3>
                  <ul className="space-y-2.5 pl-5 m-0 list-disc text-verde-bosque">
                    <li>
                      <strong>Formación:</strong> Nutricionista — <span className="completar">[COMPLETAR]</span>
                    </li>
                    <li>
                      <strong>Matrícula:</strong> <span className="completar">[COMPLETAR]</span>
                    </li>
                    <li>
                      <strong>Años de práctica:</strong> <span className="completar">[COMPLETAR]</span>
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

        {/* 6. Prueba social real: Crema lima #E6FAC8 */}
        <section className="reveal bg-crema-lima border-b border-musgo/50 py-16 md:py-24" aria-labelledby="opiniones">
          <div className="max-w-[1120px] mx-auto px-5 md:px-8">
            <hr className="w-16 border-t-2 border-lima mb-5" />
            <h2
              id="opiniones"
              className="font-extrabold text-[clamp(1.6rem,3.6vw,2.25rem)] leading-tight text-verde-bosque mb-6"
            >
              Lo que cuentan quienes ya eligieron Delfit
            </h2>

            <div className="bg-base border border-musgo/60 rounded-2xl p-6 max-w-[68ch]">
              <p className="m-0">
                <span className="completar">[COMPLETAR]</span>
              </p>
            </div>

            <EnlaceSiguiente href="#pedido">
              ¿Listo para armar tu pedido? Bajá al formulario →
            </EnlaceSiguiente>
          </div>
        </section>

        {/* 7. Armá tu pedido: panel oscuro Verde bosque con tarjeta clara adentro */}
        <section
          ref={pedidoSectionRef}
          className="reveal focus-light bg-verde-bosque text-crema-lima border-b border-musgo py-16 md:py-24"
          aria-labelledby="pedido"
        >
          <div className="max-w-[1120px] mx-auto px-5 md:px-8">
            <hr className="w-16 border-t-2 border-lima mb-5" />
            <h2
              id="pedido"
              className="font-extrabold text-[clamp(1.6rem,3.6vw,2.25rem)] leading-tight text-crema-lima mb-6"
            >
              Armá tu pedido y envialo por WhatsApp
            </h2>

            {/* 3 pasos cortos */}
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-5 list-none p-0 m-0 mb-8">
              <li className="bg-crema-lima text-verde-bosque border border-lima rounded-xl p-5">
                <span className="inline-block font-display font-extrabold text-[0.88rem] text-verde-bosque border-b-2 border-musgo pb-1 mb-2">
                  Paso 1
                </span>
                <p className="m-0 font-bold">Elegí tus productos y cantidades.</p>
              </li>
              <li className="bg-crema-lima text-verde-bosque border border-lima rounded-xl p-5">
                <span className="inline-block font-display font-extrabold text-[0.88rem] text-verde-bosque border-b-2 border-musgo pb-1 mb-2">
                  Paso 2
                </span>
                <p className="m-0 font-bold">Completá tus datos de contacto y entrega.</p>
              </li>
              <li className="bg-crema-lima text-verde-bosque border border-lima rounded-xl p-5">
                <span className="inline-block font-display font-extrabold text-[0.88rem] text-verde-bosque border-b-2 border-musgo pb-1 mb-2">
                  Paso 3
                </span>
                <p className="m-0 font-bold">Enviá el mensaje prearmado por WhatsApp.</p>
              </li>
            </ol>

            {/* Reglas de venta */}
            <div className="bg-crema-lima text-verde-bosque border border-lima rounded-2xl p-6 mb-10">
              <h3 className="font-extrabold text-[1.1rem] text-verde-bosque mb-3">
                Condiciones de compra y entrega
              </h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3 m-0 text-[0.96rem]">
                <div>
                  <dt className="font-bold">Precio por cantidad</dt>
                  <dd className="m-0"><span className="completar">[COMPLETAR]</span></dd>
                </div>
                <div>
                  <dt className="font-bold">Pedido mínimo</dt>
                  <dd className="m-0"><span className="completar">[COMPLETAR]</span></dd>
                </div>
                <div>
                  <dt className="font-bold">Zonas de entrega</dt>
                  <dd className="m-0"><span className="completar">[COMPLETAR]</span></dd>
                </div>
                <div>
                  <dt className="font-bold">Costo de envío</dt>
                  <dd className="m-0"><span className="completar">[COMPLETAR]</span></dd>
                </div>
                <div>
                  <dt className="font-bold">Medios de pago</dt>
                  <dd className="m-0"><span className="completar">[COMPLETAR]</span></dd>
                </div>
                <div>
                  <dt className="font-bold">Tiempos de entrega</dt>
                  <dd className="m-0"><span className="completar">[COMPLETAR]</span></dd>
                </div>
              </dl>
            </div>

            {/* Tarjeta clara del formulario dentro del panel oscuro */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="max-w-[680px] mx-auto bg-base text-verde-bosque border-2 border-lima rounded-2xl p-5 sm:p-7 md:p-8 shadow-[0_14px_38px_rgba(0,0,0,0.22)] [&_:focus-visible]:outline-verde-bosque"
            >
              <div className="space-y-5">
                <div>
                  <label htmlFor="campo-nombre" className="block font-bold text-verde-bosque mb-1.5">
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
                    className={`w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-crema-lima/55 border-[1.5px] text-verde-bosque placeholder:text-verde-bosque/70 text-[1rem] ${
                      errores.nombre ? 'border-error' : 'border-musgo'
                    }`}
                  />
                  {errores.nombre && (
                    <p id="error-nombre" role="alert" className="mt-1.5 text-[0.92rem] font-bold text-error">
                      Error: {errores.nombre}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="campo-telefono" className="block font-bold text-verde-bosque mb-1.5">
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
                    className={`w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-crema-lima/55 border-[1.5px] text-verde-bosque placeholder:text-verde-bosque/70 text-[1rem] ${
                      errores.telefono ? 'border-error' : 'border-musgo'
                    }`}
                  />
                  {errores.telefono && (
                    <p id="error-telefono" role="alert" className="mt-1.5 text-[0.92rem] font-bold text-error">
                      Error: {errores.telefono}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="campo-ciudad" className="block font-bold text-verde-bosque mb-1.5">
                    Ciudad o barrio de entrega
                  </label>
                  <input
                    id="campo-ciudad"
                    name="ciudad"
                    type="text"
                    value={ciudad}
                    onChange={(e) => setCiudad(e.target.value)}
                    placeholder="Ciudad y barrio donde recibís el pedido"
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-crema-lima/55 border-[1.5px] border-musgo text-verde-bosque placeholder:text-verde-bosque/70 text-[1rem]"
                  />
                </div>
              </div>

              {/* Bloque de productos dentro del formulario */}
              <div className="mt-8 border-t border-musgo/50 pt-6">
                <h3 className="font-display font-extrabold text-[0.95rem] tracking-wide uppercase text-verde-bosque mb-4">
                  Productos
                </h3>

                {/* Solo se muestra si al menos un producto tiene precioMayor y cantidadMayor definidos */}
                {productosConMayor.length > 0 && (
                  <div className="mb-5 bg-menta border border-musgo rounded-xl p-4 text-[0.96rem] text-verde-bosque">
                    <p className="m-0">
                      Al alcanzar la cantidad indicada de un mismo producto, aplicamos el{' '}
                      <strong>precio por mayor</strong> automáticamente.
                    </p>
                  </div>
                )}

                <div className="divide-y divide-musgo/40">
                  {resumenPedido.lineas.map(({ producto, cantidad, aplicaMayor, subtotal }) => {
                    const tieneMayor = producto.precioMayor !== null && producto.cantidadMayor !== null;

                    return (
                      <div key={producto.id} className="py-5 first:pt-1">
                        <div className="flex items-start gap-3.5">
                          {producto.foto ? (
                            <div className="w-16 h-16 rounded-xl border border-musgo/60 bg-crema-lima p-1 shrink-0 flex items-center justify-center">
                              <img
                                src={producto.foto}
                                alt={producto.nombre}
                                className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg"
                              />
                            </div>
                          ) : (
                            <div
                              role="img"
                              aria-label={`Espacio reservado para foto de ${producto.nombre}`}
                              className="w-16 aspect-[3/4] rounded-xl border-2 border-dashed border-verde-bosque/80 bg-crema-lima shrink-0 flex items-center justify-center p-1 text-center"
                            >
                              <span className="text-[0.58rem] font-bold leading-tight text-verde-bosque">
                                [COMPLETAR]
                              </span>
                            </div>
                          )}

                          <div className="min-w-0 flex-1">
                            <p className="font-display font-extrabold text-[1.02rem] leading-snug text-verde-bosque m-0">
                              {esMarcadorCompletar(producto.nombre) ? (
                                <span className="completar">{producto.nombre}</span>
                              ) : (
                                producto.nombre
                              )}
                            </p>

                            <p className="mt-1 mb-0 text-[0.96rem] tabular-nums">
                              {producto.precio !== null ? (
                                <span className="font-bold text-verde-bosque">
                                  {formatearPrecio(producto.precio)}
                                </span>
                              ) : (
                                <span className="completar">[COMPLETAR] precio</span>
                              )}
                            </p>

                            {tieneMayor && producto.precioMayor !== null && producto.cantidadMayor !== null && (
                              <p className="mt-0.5 mb-0 text-[0.9rem] text-musgo tabular-nums">
                                <strong className={aplicaMayor ? 'text-verde-bosque' : ''}>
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
                              className="w-11 h-11 rounded-full bg-crema-lima border border-verde-bosque text-verde-bosque hover:bg-menta active:scale-95 flex items-center justify-center transition-all shrink-0 cursor-pointer"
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
                              className="qty-input w-14 h-11 text-center font-display font-extrabold text-[1.05rem] text-verde-bosque bg-crema-lima/55 border-[1.5px] border-musgo rounded-xl tabular-nums"
                            />

                            <button
                              type="button"
                              aria-label={`Sumar una unidad de ${producto.nombre}`}
                              onClick={() => actualizarCantidad(producto.id, cantidad + 1)}
                              className="w-11 h-11 rounded-full bg-crema-lima border border-verde-bosque text-verde-bosque hover:bg-menta active:scale-95 flex items-center justify-center transition-all shrink-0 cursor-pointer"
                            >
                              <Plus className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>

                          <span
                            className="font-display font-extrabold text-[1rem] text-verde-bosque tabular-nums"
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
                  <p role="alert" className="mt-3 text-[0.95rem] font-bold text-error">
                    Error: {errores.productos}
                  </p>
                )}

                {/* Total */}
                <div className="mt-6 bg-crema-lima border border-musgo rounded-xl px-5 py-4 flex items-center justify-between gap-4">
                  <span className="font-display font-extrabold text-[1.1rem] text-verde-bosque">
                    Total del pedido
                  </span>
                  <span
                    key={resumenPedido.total}
                    className="total-animate font-display font-extrabold text-[1.4rem] text-verde-bosque tabular-nums"
                  >
                    {formatearPrecio(resumenPedido.total)}
                  </span>
                </div>

                {resumenPedido.haySinPrecio && (
                  <p className="mt-2.5 text-[0.9rem] text-verde-bosque">
                    Los productos con precio pendiente no se suman al total; los confirmamos por WhatsApp.
                  </p>
                )}

                {/* Aviso de envío */}
                <div className="mt-3 bg-menta border border-musgo rounded-xl px-5 py-4">
                  <p className="m-0 text-[0.96rem] text-verde-bosque">
                    <span className="completar">[COMPLETAR condiciones de envío]</span>
                  </p>
                </div>
              </div>

              {/* Observaciones */}
              <div className="mt-6">
                <label htmlFor="campo-observaciones" className="block font-bold text-verde-bosque mb-1.5">
                  Observaciones
                </label>
                <textarea
                  id="campo-observaciones"
                  name="observaciones"
                  rows={3}
                  value={observaciones}
                  onChange={(e) => setObservaciones(e.target.value)}
                  placeholder="Horario de entrega, referencias, aclaraciones..."
                  className="w-full px-4 py-3 rounded-xl bg-crema-lima/55 border-[1.5px] border-musgo text-verde-bosque placeholder:text-verde-bosque/70 text-[1rem] resize-y"
                />
              </div>

              {/* Botón de envío — Verde bosque con texto Crema lima e ícono de WhatsApp */}
              <div className="mt-6">
                <button
                  type="submit"
                  className="w-full min-h-[52px] px-6 py-3.5 rounded-full bg-verde-bosque hover:bg-musgo active:scale-[0.98] text-crema-lima font-display font-extrabold text-[1.05rem] inline-flex items-center justify-center gap-2.5 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Enviar por WhatsApp</span>
                </button>
              </div>
            </form>

            <p className="mt-6 max-w-[680px] mx-auto text-[0.96rem] text-crema-lima">
              <strong>Qué pasa después de enviar:</strong>{' '}
              <span className="completar-en-oscuro">[COMPLETAR]</span>
            </p>

            <EnlaceSiguiente href="#preguntas" oscuro>
              ¿Te quedó alguna duda antes de enviar? Mirá las respuestas →
            </EnlaceSiguiente>
          </div>
        </section>

        {/* 8. Preguntas frecuentes (solo productos y cómo pedir) */}
        <section className="reveal bg-crema-lima border-b border-musgo/50 py-16 md:py-24" aria-labelledby="preguntas">
          <div className="max-w-[1120px] mx-auto px-5 md:px-8">
            <hr className="w-16 border-t-2 border-lima mb-5" />
            <h2
              id="preguntas"
              className="font-extrabold text-[clamp(1.6rem,3.6vw,2.25rem)] leading-tight text-verde-bosque mb-6"
            >
              Respuestas claras a las dudas más frecuentes
            </h2>

            <div className="flex flex-col gap-3.5 max-w-[70ch]">
              <details className="faq-item bg-base border border-verde-bosque/40 rounded-xl px-5">
                <summary className="list-none cursor-pointer font-bold text-verde-bosque py-4 min-h-[44px] flex items-center justify-between gap-4">
                  ¿Cómo conservo los productos?
                </summary>
                <div className="border-t border-musgo/40 py-4">
                  <p className="m-0">
                    <span className="completar">[COMPLETAR]</span>
                  </p>
                </div>
              </details>

              <details className="faq-item bg-base border border-verde-bosque/40 rounded-xl px-5">
                <summary className="list-none cursor-pointer font-bold text-verde-bosque py-4 min-h-[44px] flex items-center justify-between gap-4">
                  ¿Con cuánta anticipación hago mi pedido?
                </summary>
                <div className="border-t border-musgo/40 py-4">
                  <p className="m-0">
                    <span className="completar">[COMPLETAR]</span>
                  </p>
                </div>
              </details>

              <details className="faq-item bg-base border border-verde-bosque/40 rounded-xl px-5">
                <summary className="list-none cursor-pointer font-bold text-verde-bosque py-4 min-h-[44px] flex items-center justify-between gap-4">
                  ¿Puedo combinar distintos productos en el mismo pedido?
                </summary>
                <div className="border-t border-musgo/40 py-4">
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

        {/* 9. Llamado final */}
        <section className="reveal bg-base border-b border-musgo/50 py-16 md:py-24" aria-labelledby="empezar">
          <div className="max-w-[1120px] mx-auto px-5 md:px-8">
            <div className="bg-menta border-2 border-verde-bosque rounded-2xl p-7 md:p-10 max-w-[68ch]">
              <hr className="w-16 border-t-2 border-verde-bosque mb-5" />
              <h2
                id="empezar"
                className="font-extrabold text-[clamp(1.6rem,3.6vw,2.2rem)] leading-tight text-verde-bosque mb-4"
              >
                Elegí tus favoritos y prepará tu mensaje en un minuto
              </h2>
              <p className="mb-6 text-verde-bosque">
                Seleccioná los productos en el formulario y enviá tu pedido directo por WhatsApp.
              </p>
              <BotonArmarPedido />
            </div>
          </div>
        </section>
      </main>

      {/* Pie simple: logo, enlace a Instagram con [COMPLETAR] y enlace a WhatsApp */}
      <footer
        className={`focus-light bg-verde-bosque text-crema-lima py-10 md:py-12 ${
          mostrarBarraFija ? 'pb-28 md:pb-24' : ''
        }`}
      >
        <div className="max-w-[1120px] mx-auto px-5 md:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <a href="#inicio" className="inline-flex items-center gap-3 min-h-[44px] shrink-0">
            <LogoCircular sizeClass="w-12 h-12" />
            <span className="font-display font-extrabold text-[1.1rem] text-crema-lima whitespace-nowrap">
              Delfit Saludable
            </span>
          </a>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href="[COMPLETAR]"
              className="inline-flex items-center gap-2 min-h-[44px] font-bold text-crema-lima hover:text-lima underline underline-offset-4"
            >
              <span>Instagram</span>
              <span className="completar-en-oscuro text-[0.82em]">[COMPLETAR]</span>
            </a>

            <a
              href={`https://wa.me/${WHATSAPP_NUMERO}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] font-bold text-crema-lima hover:text-lima underline underline-offset-4"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Barra fija contextual inferior */}
      {mostrarBarraFija && (
        <aside
          aria-label="Resumen rápido del pedido"
          className="focus-light fixed bottom-0 inset-x-0 z-40 bg-verde-bosque text-crema-lima border-t-2 border-lima shadow-[0_-6px_24px_rgba(31,63,10,0.22)]"
        >
          <div className="max-w-[1120px] mx-auto px-5 md:px-8 py-3 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="m-0 text-[0.85rem] font-bold text-crema-lima leading-tight">
                {resumenPedido.totalUnidades === 1
                  ? '1 producto elegido'
                  : `${resumenPedido.totalUnidades} productos elegidos`}
              </p>
              <p className="m-0 font-display font-extrabold text-[1.15rem] text-lima tabular-nums leading-tight">
                <span key={resumenPedido.total} className="total-animate">
                  {formatearPrecio(resumenPedido.total)}
                </span>
              </p>
            </div>

            <a
              href="#pedido"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 bg-lima hover:bg-menta active:scale-[0.97] text-verde-bosque font-bold text-[0.95rem] rounded-md border border-lima transition-all whitespace-nowrap shrink-0"
            >
              Ver mi pedido
            </a>
          </div>
        </aside>
      )}

      {/* Hoja inferior (móvil) / Ventana centrada (escritorio) con rotulado */}
      {productoModal && <ModalRotulado producto={productoModal} onClose={cerrarModal} />}
    </div>
  );
}
