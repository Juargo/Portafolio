import type { TechIcon } from './icons/tech';

/**
 * Datos del sitio. Los enlaces de correo, GitHub y LinkedIn aparecen solos en la sección Contacto; uno vacío no se muestra.
 */
export const site = {
  author: 'Jorge Retamal',
  email: 'jorgeretamalaburto@gmail.com',
  github: 'https://github.com/Juargo',
  linkedin: 'https://www.linkedin.com/in/jorge-retamal-aburto-a9552060/',
  /** Número de WhatsApp en formato internacional, sin `+` ni espacios (lo pide wa.me). */
  whatsapp: '56945581138',
  /** El mismo número, escrito para leerlo, para quien prefiera agregarlo a mano. */
  whatsappDisplay: '+56 9 4558 1138',
} as const;

/** Tecnologías del hero (Reunión 011): las que ya figuran en el servicio y en las skills. */
export const heroStack: TechIcon[] = ['angular', 'typescript', 'nodedotjs', 'postgresql', 'mysql', 'mariadb', 'docker', 'cypress'];

/** Secciones que pueden aparecer en una página y en la navegación. */
export type SectionId =
  | 'servicios'
  | 'como-trabajo'
  | 'precios'
  | 'sobre-mi'
  | 'skills'
  | 'ahora'
  | 'trayectoria'
  | 'contacto';

export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];

/** Código de idioma por locale, para `hreflang` y el sitemap. */
export const hreflang: Record<Locale, string> = { es: 'es-CL', en: 'en' };
