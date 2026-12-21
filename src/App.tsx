import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ChevronDown, MessageCircle, Minus, Plus, Tag, X } from 'lucide-react';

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

type ValorCompletar = '[COMPLETAR]';

interface ProductoConfig {
  id: string;
  nombre: string;
  /** Ruta dentro de /public/images/ o null si todavía no hay foto */
  foto: string | null;
  /** Precio unitario en pesos argentinos (ej: 4500) o null si falta */
  precio: number | null;
  /** Precio unitario por mayor (ej: 3800) o '[COMPLETAR]' si falta */
  precioMayor: number | ValorCompletar;
  /** Cantidad mínima de ese mismo producto para aplicar precioMayor (lee UNIDADES_MAYORISTA) */
  cantidadMayor: number | ValorCompletar;
  nutricion: InfoNutricional | null;
  ingredientes: string | null;
}

const WHATSAPP_NUMERO = '5493413477727';
const LOGO_SRC = '/images/logo-delfit.jpg';
/** Cantidad mínima de unidades de un mismo producto para aplicar el precio por mayor */
const UNIDADES_MAYORISTA: number | ValorCompletar = '[COMPLETAR]';

const PRODUCTOS: ProductoConfig[] = [
  {
    id: 'barritas-mani-chocolate',
    nombre: 'Barritas proteicas sabor maní y chocolate',
    foto: '/images/barritas-mani-chocolate.jpg',
    precio: null, // COMPLETAR precio unitario (ej: 4500)
    precioMayor: '[COMPLETAR]',
    cantidadMayor: UNIDADES_MAYORISTA,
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
    precioMayor: '[COMPLETAR]',
    cantidadMayor: UNIDADES_MAYORISTA,
    nutricion: null, // COMPLETAR información nutricional del rotulado
    ingredientes: null, // COMPLETAR ingredientes del rotulado
  },
  {
    id: 'waffles-avena-banana',
    nombre: 'Waffles de avena y banana',
    foto: null, // COMPLETAR foto del producto
    precio: null, // COMPLETAR precio unitario
    precioMayor: '[COMPLETAR]',
    cantidadMayor: UNIDADES_MAYORISTA,
    nutricion: null, // COMPLETAR información nutricional del rotulado
    ingredientes: null, // COMPLETAR ingredientes del rotulado
  },
  {
    id: 'waffle-salado',
    nombre: 'Waffle salado',
    foto: '/images/waffle-salado.jpg',
    precio: null, // COMPLETAR precio unitario
    precioMayor: '[COMPLETAR]',
    cantidadMayor: UNIDADES_MAYORISTA,
    nutricion: null, // COMPLETAR información nutricional del rotulado
    ingredientes: null, // COMPLETAR ingredientes del rotulado
  },
  {
    id: 'producto-5',
    nombre: '[COMPLETAR producto 5]',
    foto: null, // COMPLETAR foto del producto
    precio: null, // COMPLETAR precio unitario
    precioMayor: '[COMPLETAR]',
    cantidadMayor: UNIDADES_MAYORISTA,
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

function esNumeroValido(valor: number | string | null | undefined): valor is number {
  return typeof valor === 'number' && Number.isFinite(valor);
}

function esMarcadorCompletar(texto: string): boolean {
  return texto.trim().startsWith('[COMPLETAR');
}

function LineaPrecioMayor({
  precioMayor,
  cantidadMayor,
  aplicado = false,
}: {
  precioMayor: number | ValorCompletar;
  cantidadMayor: number | ValorCompletar;
  aplicado?: boolean;
}) {
  return (
    <p className="m-0 min-h-[1.6rem] flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 leading-snug tabular-nums">
      <strong className="font-display font-extrabold text-[0.98rem] text-verde-bosque">
        {esNumeroValido(precioMayor) ? (
          formatearPrecio(precioMayor)
        ) : (
          <span className="completar text-[0.78em]">[COMPLETAR]</span>
        )}
      </strong>
      <span className={`text-[0.86rem] ${aplicado ? 'font-bold text-verde-bosque' : 'text-musgo'}`}>
        por mayor ·{' '}
        {esNumeroValido(cantidadMayor) ? (
          `${cantidadMayor}+ u.`
        ) : (
          <>
            <span className="completar text-[0.84em]">[COMPLETAR]</span>+ u.
          </>
        )}
      </span>
    </p>
  );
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
      className="btn-tap inline-flex items-center justify-center min-h-[48px] px-7 py-3 bg-lima hover:bg-menta text-verde-bosque font-bold text-[1.05rem] rounded-md border-2 border-verde-bosque whitespace-nowrap"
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
  const bodyRef = useRef<HTMLDivElement>(null);
  const dragStartYRef = useRef<number | null>(null);
  const dragOffsetRef = useRef(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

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

  function startDrag(clientY: number) {
    dragStartYRef.current = clientY;
    dragOffsetRef.current = 0;
    setIsDragging(true);
  }

  function moveDrag(clientY: number) {
    if (dragStartYRef.current === null) return;
    const delta = Math.max(0, clientY - dragStartYRef.current);
    dragOffsetRef.current = delta;
    setDragOffset(delta);
  }

  function endDrag() {
    if (dragStartYRef.current === null) return;
    const finalOffset = dragOffsetRef.current;
    dragStartYRef.current = null;
    dragOffsetRef.current = 0;
    setIsDragging(false);
    if (finalOffset > 90) {
      onClose();
    } else {
      setDragOffset(0);
    }
  }

  function handleHeaderTouchStart(e: React.TouchEvent<HTMLDivElement>) {
    if (e.touches.length === 1) {
      startDrag(e.touches[0].clientY);
    }
  }

  function handleHeaderTouchMove(e: React.TouchEvent<HTMLDivElement>) {
    if (dragStartYRef.current !== null && e.touches.length === 1) {
      moveDrag(e.touches[0].clientY);
    }
  }

  function handleBodyTouchStart(e: React.TouchEvent<HTMLDivElement>) {
    if (e.touches.length === 1 && bodyRef.current && bodyRef.current.scrollTop <= 0) {
      startDrag(e.touches[0].clientY);
    }
  }

  function handleBodyTouchMove(e: React.TouchEvent<HTMLDivElement>) {
    if (dragStartYRef.current === null || e.touches.length !== 1) return;
    const delta = e.touches[0].clientY - dragStartYRef.current;
    if (delta > 0 && bodyRef.current && bodyRef.current.scrollTop <= 0) {
      dragOffsetRef.current = delta;
      setDragOffset(delta);
    } else if (delta < 0) {
      dragStartYRef.current = null;
      dragOffsetRef.current = 0;
      setIsDragging(false);
      setDragOffset(0);
    }
  }

  function handlePointerDownHeader(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === 'touch') return;
    if ((e.target as HTMLElement).closest('button')) return;
    startDrag(e.clientY);
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handlePointerMoveHeader(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === 'touch') return;
    moveDrag(e.clientY);
  }

  function handlePointerUpHeader(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === 'touch') return;
    endDrag();
  }

  const titleId = `modal-titulo-${producto.id}`;
  const sheetStyle =
    dragOffset > 0
      ? {
          transform: `translateY(${dragOffset}px)`,
          transition: isDragging ? 'none' : 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1)',
        }
      : undefined;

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
        style={sheetStyle}
        className="modal-sheet-anim w-full md:max-w-xl max-h-[88svh] bg-base text-verde-bosque border-t-2 md:border-2 border-verde-bosque rounded-t-3xl md:rounded-2xl flex flex-col shadow-[0_16px_48px_rgba(31,63,10,0.3)] overflow-hidden"
      >
        {/* Cabecera fija arriba con barrita de arrastre de 40 x 4 px */}
        <div
          onTouchStart={handleHeaderTouchStart}
          onTouchMove={handleHeaderTouchMove}
          onTouchEnd={endDrag}
          onTouchCancel={endDrag}
          onPointerDown={handlePointerDownHeader}
          onPointerMove={handlePointerMoveHeader}
          onPointerUp={handlePointerUpHeader}
          onPointerCancel={endDrag}
          className="shrink-0 border-b border-musgo/50 px-4 min-[400px]:px-5 pt-2.5 pb-4 touch-none select-none cursor-grab active:cursor-grabbing"
        >
          <div className="flex justify-center mb-3" aria-hidden="true">
            <span className="block w-[40px] h-[4px] rounded-full bg-musgo" />
          </div>

          <div className="flex items-start justify-between gap-4">
            <h2
              id={titleId}
              className="font-display font-extrabold text-[1.2rem] sm:text-[1.35rem] leading-snug text-verde-bosque m-0"
            >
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
              className="btn-tap w-11 h-11 rounded-full bg-crema-lima text-verde-bosque border border-verde-bosque hover:bg-menta flex items-center justify-center shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={bodyRef}
          onTouchStart={handleBodyTouchStart}
          onTouchMove={handleBodyTouchMove}
          onTouchEnd={endDrag}
          onTouchCancel={endDrag}
          className="box-border overflow-y-auto overflow-x-hidden px-4 min-[400px]:px-5 pt-4 pb-[calc(env(safe-area-inset-bottom,0px)+24px)] space-y-6"
        >
          {/* 1. INFORMACIÓN NUTRICIONAL */}
          <section aria-label="Información nutricional">
            <h3 className="font-display font-extrabold text-[0.95rem] tracking-wide uppercase text-verde-bosque m-0">
              INFORMACIÓN NUTRICIONAL
            </h3>

            {producto.nutricion ? (
              <>
                {producto.nutricion.porcion && (
                  <p className="mt-4 mb-3 text-[0.96rem] text-verde-bosque">
                    Porción: {producto.nutricion.porcion}
                  </p>
                )}

                <div className="rounded-xl border border-verde-bosque/40 bg-crema-lima/50 overflow-hidden mt-3">
                  <table className="w-full table-fixed border-collapse text-[15px] leading-snug text-left">
                    <colgroup>
                      <col className="w-[44%]" />
                      <col className="w-[33%]" />
                      <col className="w-[23%]" />
                    </colgroup>
                    <thead>
                      <tr className="border-b border-verde-bosque/40 bg-menta">
                        <th
                          scope="col"
                          className="py-[10px] px-[12px] font-bold text-verde-bosque whitespace-normal [overflow-wrap:anywhere] align-bottom"
                        >
                          Información nutricional
                        </th>
                        <th
                          scope="col"
                          className="py-[10px] px-[12px] font-bold text-verde-bosque text-right whitespace-normal [overflow-wrap:anywhere] align-bottom"
                        >
                          Cantidad por porción
                        </th>
                        <th
                          scope="col"
                          className="py-[10px] px-[12px] font-bold text-verde-bosque text-right whitespace-normal [overflow-wrap:anywhere] align-bottom"
                        >
                          % VD (*)
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {producto.nutricion.filas.map((fila) => (
                        <tr key={fila.nutriente} className="border-b border-musgo/30 last:border-b-0">
                          <th
                            scope="row"
                            className="py-[10px] px-[12px] font-normal text-verde-bosque whitespace-normal [overflow-wrap:anywhere] align-top"
                          >
                            {fila.nutriente}
                          </th>
                          <td className="py-[10px] px-[12px] text-right tabular-nums text-verde-bosque whitespace-normal [overflow-wrap:anywhere] align-top">
                            {fila.cantidad}
                          </td>
                          <td className="py-[10px] px-[12px] text-right tabular-nums text-verde-bosque whitespace-normal [overflow-wrap:anywhere] align-top">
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
              <p className="mt-4 mb-0">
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

  // Feedback del botón "Pedir" -> "Agregado"
  const [agregadoIds, setAgregadoIds] = useState<Record<string, boolean>>({});
  const [anuncioAgregado, setAnuncioAgregado] = useState('');
  const [reboteContador, setReboteContador] = useState(0);
  const agregadoTimeoutsRef = useRef<Record<string, number>>({});

  // Referencia al primer producto para ocultar la ayuda "Desliza" al desplazarse
  const productSlideRefs = useRef<(HTMLElement | null)[]>([]);
  const [ocultarDesliza, setOcultarDesliza] = useState(false);

  // Visibilidad de la sección #pedido para ocultar la barra fija inferior
  const pedidoSectionRef = useRef<HTMLElement | null>(null);
  const [pedidoEnVista, setPedidoEnVista] = useState(false);

  // Limpiar temporizadores de "Agregado" al desmontar
  useEffect(() => {
    const timeouts = agregadoTimeoutsRef.current;
    return () => {
      Object.values(timeouts).forEach((timerId) => window.clearTimeout(timerId));
    };
  }, []);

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

  function pedirProducto(producto: ProductoConfig) {
    setCantidades((prev) => ({
      ...prev,
      [producto.id]: (prev[producto.id] ?? 0) + 1,
    }));
    setReboteContador((n) => n + 1);
    if (errores.productos) {
      setErrores((prev) => ({ ...prev, productos: undefined }));
    }

    setAgregadoIds((prev) => ({ ...prev, [producto.id]: true }));
    setAnuncioAgregado(`Se agregó 1 unidad de ${producto.nombre} al pedido.`);

    const anterior = agregadoTimeoutsRef.current[producto.id];
    if (anterior) {
      window.clearTimeout(anterior);
    }
    agregadoTimeoutsRef.current[producto.id] = window.setTimeout(() => {
      setAgregadoIds((prev) => ({ ...prev, [producto.id]: false }));
      delete agregadoTimeoutsRef.current[producto.id];
    }, 1500);
  }

  const resumenPedido = useMemo(() => {
    const lineas = PRODUCTOS.map((producto) => {
      const cantidad = cantidades[producto.id] ?? 0;
      const precioMayorNum = esNumeroValido(producto.precioMayor) ? producto.precioMayor : null;
      const cantidadMayorNum =
        esNumeroValido(producto.cantidadMayor) && producto.cantidadMayor > 0
          ? producto.cantidadMayor
          : null;

      const aplicaMayor =
        producto.precio !== null &&
        precioMayorNum !== null &&
        cantidadMayorNum !== null &&
        cantidad >= cantidadMayorNum;

      const faltanMayor =
        cantidadMayorNum !== null &&
        precioMayorNum !== null &&
        cantidad >= 1 &&
        cantidad < cantidadMayorNum
          ? cantidadMayorNum - cantidad
          : 0;

      const precioAplicado = aplicaMayor ? precioMayorNum : producto.precio;
      const subtotal = precioAplicado !== null ? precioAplicado * cantidad : null;

      return {
        producto,
        cantidad,
        precioMayorNum,
        aplicaMayor,
        faltanMayor,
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
    const anterior = cantidades[id] ?? 0;
    setCantidades((prev) => ({ ...prev, [id]: limpia }));
    if (limpia > anterior) {
      setReboteContador((n) => n + 1);
    }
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
        const sufijoMayor = item.aplicaMayor ? ' (precio por mayor)' : '';
        const notaPrecio = item.producto.precio === null ? ' (precio a confirmar)' : '';
        return `${item.cantidad} x ${item.producto.nombre}${sufijoMayor}${notaPrecio}`;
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
            <a
              href="#quien-esta-detras"
              className="min-h-[44px] inline-flex items-center font-bold text-[0.95rem] text-verde-bosque hover:text-musgo hover:underline underline-offset-4 whitespace-nowrap"
            >
              Quién está detrás
            </a>
          </nav>
        </div>
      </header>

      <main id="contenido-principal">
        {/* 1. Hero: colores invertidos (fondo Verde bosque #1F3F0A, título y texto Base #F4FBE4) */}
        <section
          id="inicio"
          className="focus-light bg-verde-bosque text-base border-b border-musgo py-14 md:py-20 overflow-x-clip"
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

              <p className="text-[1.25rem] md:text-[1.45rem] font-bold text-base mb-3 leading-snug">
                Nutrición hecha con intención
              </p>

              <p className="text-[1.05rem] md:text-[1.125rem] text-base leading-relaxed max-w-[60ch] mb-8">
                Barritas proteicas sabor maní y chocolate, waffles de vainilla, de avena y banana y salados
              </p>

              <BotonArmarPedido />
            </div>

            <p className="mt-10 pt-5 border-t border-lima/60">
              <a
                href="#productos"
                className="inline-flex items-center min-h-[44px] font-bold underline underline-offset-4 decoration-[1.5px] text-base hover:text-lima"
              >
                Mirá los cinco productos →
              </a>
            </p>
          </div>
        </section>

        {/* 2. Productos: 1 por pantalla (celular) / 2 por fila (tablet) / 3 por fila + 2 centrados (computadora) */}
        <section aria-labelledby="productos" className="bg-base border-b border-musgo/50">
          {/* Región aria-live para anunciar productos agregados */}
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            {anuncioAgregado}
          </div>

          {/* Franja corta de título alineada a la izquierda con línea de acento Lima */}
          <div className="bg-base pt-12 pb-6 md:pt-16 md:pb-8">
            <div className="max-w-[1200px] mx-auto px-5 md:px-8">
              <h2
                id="productos"
                className="font-extrabold text-[clamp(1.75rem,3.6vw,2.35rem)] leading-tight text-verde-bosque m-0 mb-3"
              >
                Productos
              </h2>
              <div className="h-1.5 w-16 rounded-full bg-lima" aria-hidden="true" />
            </div>
          </div>

          {/* Contenedor responsivo de productos */}
          <div className="md:max-w-[1200px] md:mx-auto md:px-8 md:py-4 md:flex md:flex-wrap md:justify-center md:items-stretch md:gap-6 lg:gap-8">
            {PRODUCTOS.map((producto, idx) => {
              const esPrimero = idx === 0;
              const fueAgregado = Boolean(agregadoIds[producto.id]);

              return (
                <article
                  key={producto.id}
                  data-product-index={idx}
                  ref={(el) => {
                    productSlideRefs.current[idx] = el;
                  }}
                  className="reveal snap-start min-h-[100svh] px-4 py-4 flex flex-col justify-center bg-base md:snap-none md:min-h-0 md:p-0 md:bg-transparent md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4rem)/3)]"
                >
                  {/* Tarjeta con bordes de 28px, foto 4:5 a sangre arriba y medidas uniformes */}
                  <div className="tarjeta-producto w-full flex flex-col bg-crema-lima rounded-[28px] shadow-[0_10px_30px_rgba(31,63,10,0.08)] overflow-hidden md:h-full">
                    {/* Foto 4:5 pegada al borde superior y costados, sin margen ni recuadro */}
                    <div className="relative w-full aspect-[4/5] bg-menta overflow-hidden shrink-0">
                      {producto.foto ? (
                        <img
                          src={producto.foto}
                          alt={producto.nombre}
                          className="tarjeta-producto-foto w-full h-full object-cover object-center"
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div
                          role="img"
                          aria-label={`Espacio reservado para foto de ${producto.nombre}`}
                          className="w-full h-full border-b-2 border-dashed border-verde-bosque/50 flex flex-col items-center justify-center text-center p-5 gap-2 bg-menta"
                        >
                          <span className="completar text-[0.82em]">[COMPLETAR]</span>
                          <span className="text-sm font-bold text-verde-bosque">foto del producto</span>
                        </div>
                      )}

                      {/* Indicador "1 de 5" en la esquina superior derecha de la foto (solo celular) */}
                      <span
                        aria-label={`Producto ${idx + 1} de ${PRODUCTOS.length}`}
                        className="md:hidden absolute top-3 right-3 bg-verde-bosque text-crema-lima rounded-full px-3 py-1 text-[0.8rem] font-display font-extrabold tabular-nums shadow-[0_4px_12px_rgba(31,63,10,0.22)]"
                      >
                        {idx + 1} de {PRODUCTOS.length}
                      </span>
                    </div>

                    {/* Título (2 líneas reservadas), precio, línea mayorista, botón Pedir y botón Ver más */}
                    <div className="p-5 sm:p-6 flex flex-col gap-3 flex-1">
                      <h3 className="font-display font-extrabold text-[1.2rem] sm:text-[1.28rem] leading-[1.25] min-h-[2.5em] text-verde-bosque m-0">
                        {esMarcadorCompletar(producto.nombre) ? (
                          <span className="completar">{producto.nombre}</span>
                        ) : (
                          producto.nombre
                        )}
                      </h3>

                      <div className="flex flex-col gap-1.5">
                        <p className="m-0 min-h-[2rem] flex items-center font-display font-extrabold text-[1.5rem] sm:text-[1.68rem] leading-none text-verde-bosque tabular-nums">
                          {producto.precio !== null ? (
                            formatearPrecio(producto.precio)
                          ) : (
                            <span className="completar text-[0.64em]">[COMPLETAR] precio</span>
                          )}
                        </p>

                        <LineaPrecioMayor
                          precioMayor={producto.precioMayor}
                          cantidadMayor={producto.cantidadMayor}
                        />
                      </div>

                      <div className="mt-auto pt-2 flex flex-col gap-3">
                        <button
                          type="button"
                          onClick={() => pedirProducto(producto)}
                          aria-label={`Pedir ${producto.nombre}`}
                          className="btn-tap w-full h-[56px] md:h-[52px] rounded-full bg-verde-bosque hover:bg-musgo text-crema-lima font-display font-bold text-[1.05rem] cursor-pointer"
                        >
                          {fueAgregado ? 'Agregado' : 'Pedir'}
                        </button>

                        <button
                          type="button"
                          aria-haspopup="dialog"
                          onClick={(e) => abrirModal(producto, e.currentTarget)}
                          className="btn-tap self-end inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 rounded-full border-2 border-verde-bosque bg-transparent text-verde-bosque hover:bg-menta font-bold text-[0.95rem] cursor-pointer whitespace-nowrap"
                        >
                          <span>Ver más</span>
                          <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Ayuda "Desliza" en el primer producto (solo celular, desaparece al desplazarse) */}
                  {esPrimero && !ocultarDesliza && (
                    <div className="md:hidden shrink-0 pt-3 flex items-center justify-center gap-1.5 text-verde-bosque font-bold text-[0.9rem]">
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
            <div className="max-w-[1200px] mx-auto px-5 md:px-8">
              <BotonArmarPedido />
              <EnlaceSiguiente href="#pedido">
                ¿Listo para armar tu pedido? Bajá al formulario →
              </EnlaceSiguiente>
            </div>
          </div>
        </section>

        {/* 3. Armá tu pedido: panel oscuro Verde bosque con tarjeta clara adentro */}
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

                {/* Recuadro destacado de precio por mayor */}
                <div className="mb-5 bg-menta border-l-[6px] border-l-verde-bosque rounded-[16px] px-4 py-3.5 sm:px-5 sm:py-4 flex items-start gap-3 text-verde-bosque">
                  <Tag className="w-5 h-5 text-verde-bosque shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="m-0 text-[1rem] leading-snug text-verde-bosque">
                    Llevando{' '}
                    <strong>
                      {esNumeroValido(UNIDADES_MAYORISTA) ? (
                        UNIDADES_MAYORISTA
                      ) : (
                        <span className="completar">[COMPLETAR]</span>
                      )}{' '}
                      o más unidades
                    </strong>{' '}
                    de un mismo producto, aplicamos el <strong>precio por mayor</strong> automáticamente.
                  </p>
                </div>

                <div className="divide-y divide-musgo/40">
                  {resumenPedido.lineas.map(
                    ({ producto, cantidad, precioMayorNum, aplicaMayor, faltanMayor, subtotal }) => {
                      return (
                        <div key={producto.id} className="py-5 first:pt-1">
                          <div className="flex items-start gap-3.5">
                            {producto.foto ? (
                              <div className="w-16 h-16 aspect-square rounded-xl border border-musgo/60 bg-crema-lima overflow-hidden shrink-0">
                                <img
                                  src={producto.foto}
                                  alt={producto.nombre}
                                  loading="lazy"
                                  decoding="async"
                                  className="w-full h-full object-cover object-center"
                                />
                              </div>
                            ) : (
                              <div
                                role="img"
                                aria-label={`Espacio reservado para foto de ${producto.nombre}`}
                                className="w-16 h-16 aspect-square rounded-xl border-2 border-dashed border-verde-bosque/80 bg-crema-lima shrink-0 flex items-center justify-center p-1 text-center"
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

                              <p className="mt-1 mb-0.5 text-[0.96rem] tabular-nums">
                                {producto.precio !== null ? (
                                  <span className="font-bold text-verde-bosque">
                                    {formatearPrecio(producto.precio)}
                                  </span>
                                ) : (
                                  <span className="completar">[COMPLETAR] precio</span>
                                )}
                              </p>

                              <LineaPrecioMayor
                                precioMayor={producto.precioMayor}
                                cantidadMayor={producto.cantidadMayor}
                                aplicado={aplicaMayor}
                              />
                            </div>
                          </div>

                          <div className="mt-3.5 pl-[4.875rem] flex flex-wrap items-center justify-between gap-3">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                aria-label={`Quitar una unidad de ${producto.nombre}`}
                                onClick={() => actualizarCantidad(producto.id, cantidad - 1)}
                                className="btn-tap w-12 h-12 rounded-full bg-crema-lima border border-verde-bosque text-verde-bosque hover:bg-menta flex items-center justify-center shrink-0 cursor-pointer"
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
                                className="qty-input w-14 h-12 text-center font-display font-extrabold text-[1.05rem] text-verde-bosque bg-crema-lima/55 border-[1.5px] border-musgo rounded-xl tabular-nums"
                              />

                              <button
                                type="button"
                                aria-label={`Sumar una unidad de ${producto.nombre}`}
                                onClick={() => actualizarCantidad(producto.id, cantidad + 1)}
                                className="btn-tap w-12 h-12 rounded-full bg-crema-lima border border-verde-bosque text-verde-bosque hover:bg-menta flex items-center justify-center shrink-0 cursor-pointer"
                              >
                                <Plus className="w-4 h-4" aria-hidden="true" />
                              </button>
                            </div>

                            <div className="flex flex-wrap items-center justify-end gap-2.5">
                              {cantidad > 0 && (
                                <button
                                  type="button"
                                  onClick={() => actualizarCantidad(producto.id, 0)}
                                  aria-label={`Quitar ${producto.nombre} del pedido`}
                                  className="btn-tap min-h-[44px] px-2.5 text-[0.9rem] font-bold text-error hover:underline underline-offset-4 cursor-pointer"
                                >
                                  Quitar
                                </button>
                              )}
                              {aplicaMayor && (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-menta text-verde-bosque text-[0.78rem] font-bold leading-tight whitespace-nowrap">
                                  Precio por mayor aplicado
                                </span>
                              )}
                              <span
                                className="font-display font-extrabold text-[1rem] text-verde-bosque tabular-nums"
                                aria-label={`Subtotal de ${producto.nombre}`}
                              >
                                {subtotal !== null ? formatearPrecio(subtotal) : '—'}
                              </span>
                            </div>
                          </div>

                          {faltanMayor > 0 && precioMayorNum !== null && (
                            <p className="mt-2 mb-0 pl-[4.875rem] text-[0.88rem] font-bold text-musgo tabular-nums">
                              Sumá {faltanMayor} más y cada unidad sale {formatearPrecio(precioMayorNum)}
                            </p>
                          )}
                        </div>
                      );
                    }
                  )}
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
                <div className="mt-3 bg-menta rounded-xl px-5 py-4">
                  <p className="m-0 text-[1rem] text-verde-bosque">
                    El envío no está incluido en el total y queda a cargo del comprador. Lo coordinamos por WhatsApp.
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
                  className="btn-tap w-full min-h-[52px] px-6 py-3.5 rounded-full bg-verde-bosque hover:bg-musgo text-crema-lima font-display font-extrabold text-[1.05rem] inline-flex items-center justify-center gap-2.5 cursor-pointer"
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

        {/* 4. Preguntas frecuentes (solo productos y cómo pedir) */}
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

            <EnlaceSiguiente href="#opiniones">
              Mirá lo que comparten quienes ya compraron →
            </EnlaceSiguiente>
          </div>
        </section>

        {/* 5. Prueba social real: Verde bosque #1F3F0A */}
        <section
          className="reveal focus-light bg-verde-bosque text-crema-lima border-b border-musgo py-16 md:py-24"
          aria-labelledby="opiniones"
        >
          <div className="max-w-[1120px] mx-auto px-5 md:px-8">
            <hr className="w-16 border-t-2 border-lima mb-5" />
            <h2
              id="opiniones"
              className="font-extrabold text-[clamp(1.6rem,3.6vw,2.25rem)] leading-tight text-crema-lima mb-6"
            >
              Lo que cuentan quienes ya eligieron Delfit
            </h2>

            <div className="bg-base text-verde-bosque border border-lima rounded-2xl p-6 max-w-[68ch]">
              <p className="m-0">
                <span className="completar">[COMPLETAR]</span>
              </p>
            </div>

            <EnlaceSiguiente href="#empezar" oscuro>
              ¿Querés volver a armar tu pedido? →
            </EnlaceSiguiente>
          </div>
        </section>

        {/* 6. Llamado final: Base #F4FBE4 */}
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

        {/* 7. Quién está detrás: Crema lima #E6FAC8 (justo antes del pie de página) */}
        <section
          className="reveal bg-crema-lima border-b border-musgo/50 py-16 md:py-24"
          aria-labelledby="quien-esta-detras"
        >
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
                <p className="mb-0 text-verde-bosque">
                  <strong className="text-verde-bosque">Cómo se elaboran los productos:</strong>{' '}
                  <span className="completar">[COMPLETAR]</span>
                </p>
              </div>
            </div>

            <EnlaceSiguiente href="#opiniones">
              Mirá lo que comparten quienes ya compraron →
            </EnlaceSiguiente>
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
          className="focus-light fixed bottom-0 inset-x-0 z-40 bg-verde-bosque text-crema-lima border-t-2 border-lima shadow-[0_-6px_24px_rgba(31,63,10,0.22)] pb-[env(safe-area-inset-bottom,0px)]"
        >
          <div className="max-w-[1120px] mx-auto px-5 md:px-8 py-3 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="m-0 text-[0.85rem] font-bold text-crema-lima leading-tight">
                <span
                  key={reboteContador}
                  className={reboteContador > 0 ? 'counter-bounce' : undefined}
                >
                  {resumenPedido.totalUnidades === 1
                    ? '1 producto elegido'
                    : `${resumenPedido.totalUnidades} productos elegidos`}
                </span>
              </p>
              <p className="m-0 font-display font-extrabold text-[1.15rem] text-lima tabular-nums leading-tight">
                <span key={resumenPedido.total} className="total-animate">
                  {formatearPrecio(resumenPedido.total)}
                </span>
              </p>
            </div>

            <a
              href="#pedido"
              className="btn-tap inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 bg-lima hover:bg-menta text-verde-bosque font-bold text-[0.95rem] rounded-md border border-lima whitespace-nowrap shrink-0"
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
