
import { Lesson } from '../types';

export const PASTORAL_LESSON_3: Lesson = {
  id: 'clase-3-pastorales',
  title: 'Epístolas Pastorales - Clase 3',
  subtitle: 'Cualidades de un Buen Pastor',
  totalSlides: 14,
  slides: [
    {
      id: 'c3-s1-intro',
      type: 'intro',
      title: 'Cualidades de un Buen Pastor',
      subtitle: 'Estudio de 1 Timoteo 3',
      visual: {
        type: 'image',
        source: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1920',
        position: 'background',
        effect: 'overlay-dark'
      },
      content: 'El éxito o fracaso de cualquier agrupación depende de los líderes, ya sea una familia o una iglesia local. El Espíritu Santo da dones a los creyentes para el ministerio, y entre estos están los "pastores y maestros".'
    },
    {
      id: 'c3-s2-definitions',
      type: 'tabs-reveal',
      title: 'Términos del Liderazgo',
      subtitle: 'Tres nombres, un mismo oficio',
      visual: { type: 'icon', source: 'BookOpen' },
      interaction: {
        type: 'side-reveal',
        revealItems: [
          {
            title: 'Obispo',
            text: 'Significa "Supervisor"',
            icon: 'Eye',
            longContent: 'Del griego "episkopos". Los ancianos tenían la responsabilidad de supervisar el trabajo de la iglesia (1 Pedro 5:1–3; Hechos 20:17, 28). Indica la función de vigilancia espiritual.',
            image: 'https://www.neuquen.com/wp-content/uploads/2024/06/pastor-evangelico.jpg'
          },
          {
            title: 'Anciano',
            text: 'Significa "Presbutes"',
            icon: 'Users',
            longContent: 'Se refiere a un hombre viejo o maduro. Indica madurez espiritual, sabiduría y experiencia. Pablo usó la palabra "presbiterio" en 1 Timoteo 4:14 refiriéndose al cuerpo de ancianos.',
            image: 'https://www.mundodeportivo.com/files/image_449_220/uploads/2023/02/19/63f232cb9d3bf.jpeg'
          },
          {
            title: 'Pastor',
            text: 'El que guía y cuida',
            icon: 'Heart',
            longContent: 'Describe a uno que cuida el rebaño de Dios. Un pastor es automáticamente un maestro (2 Timoteo 2:2, 24). Su función es alimentar y proteger a las ovejas de Cristo.',
            image: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/9098b031-31b0-4e66-9c25-80b850fff573_rw_1920.jpg?h=85469a4ce70b0c980ddcbc24a05b8a93'
          }
        ]
      }
    },
    {
      id: 'c3-s3-requirements-1',
      type: 'keynote-cards',
      title: 'Requisitos del Carácter (I)',
      subtitle: 'La madurez como aspiración',
      visual: { type: 'icon', source: 'CheckCircle' },
      interaction: {
        type: 'grid-cards',
        revealItems: [
          {
            title: 'Irreprensible',
            text: 'Nada de que asirse',
            icon: 'Shield',
            longContent: 'Literalmente dice "nada de que asirse". No debe haber nada en la vida del pastor de lo cual Satanás o los inconversos puedan asirse para criticar o atacar la iglesia.',
            image: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/81d1f71f-92d6-4d67-9f83-4b7bca003f45_rw_1920.png?h=ff8329dd90a053aff89002a7316bf0d5'
          },
          {
            title: 'Vida Matrimonial',
            text: 'Marido de una sola mujer',
            icon: 'User',
            longContent: 'Indica la habilidad para gobernar su matrimonio y su hogar. No debe ser divorciado y vuelto a casar. La vida familiar del pastor es vital para su testimonio público.',
            image: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/023fae87-9c18-4222-a13b-78c6eee2c8c2_rw_1920.jpg?h=6d961edb13cb97eeae05d196ceccc1d8'
          },
          {
            title: 'Sobrio',
            text: 'Moderado en todo',
            icon: 'Anchor',
            longContent: 'Debe ejercer un juicio sobrio y sensato en todas las cosas. No perder la cabeza en ninguna circunstancia (NVI). Significa moderación en conducta y pensamiento.',
            image: 'https://lugaresderehabilitacion.com/wp-content/uploads/2025/06/ventajas-de-la-sobriedad-salud-y-una-vida-con-proposito.png.webp'
          },
          {
            title: 'Prudente',
            text: 'Actitud seria y decidida',
            icon: 'Brain',
            longContent: 'Implica que conoce el valor de las cosas y que no rebaja su ministerio ni el evangelio con una conducta descuidada. No significa ser sombrío, sino responsable.',
            image: 'https://lafamilia.info/wp-content/uploads/2023/12/prudencia1.jpg'
          }
        ]
      }
    },
    {
      id: 'c3-s4-requirements-2',
      type: 'hotspot-reveal',
      title: 'Conducta y Ministerio',
      subtitle: 'La práctica de la santidad',
      visual: {
        type: 'image',
        source: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&q=80&w=1920',
        position: 'background'
      },
      interaction: {
        type: 'hotspots',
        revealItems: [
          {
            title: 'Decoro',
            text: 'Ordenado en todo',
            longContent: 'El pastor debe ser organizado en su pensar y su vivir, así como en su enseñar y predicar. Es la misma palabra usada para el vestido adecuado.',
            icon: 'Layout',
            x: 20,
            y: 30
          },
          {
            title: 'Hospedador',
            text: 'Bondadoso con extraños',
            longContent: 'Un ministerio importante hoy día. Un pastor y su esposa hospitalarios ayudan enormemente al compañerismo de la iglesia local.',
            icon: 'Home',
            x: 50,
            y: 20
          },
          {
            title: 'Apto para Enseñar',
            text: 'Estudiante de la Palabra',
            longContent: 'Un pastor es automáticamente un maestro. Debe ser un estudiante cuidadoso. El pastor flojo en su estudio es una vergüenza en el púlpito.',
            icon: 'Book',
            x: 80,
            y: 40
          },
          {
            title: 'No dado al vino',
            text: 'Abstinencia y ejemplo',
            longContent: 'Un pastor piadoso querrá dar el mejor ejemplo y no servir de pretexto para hacer pecar a algún hermano débil. Moderación absoluta.',
            icon: 'GlassWater',
            x: 35,
            y: 60
          },
          {
            title: 'No Pendenciero',
            text: 'Sin puños listos',
            longContent: 'No contencioso, no buscapleitos. Spurgeon decía: "No vayan con un revólver teológico". Debe ser pacificador.',
            icon: 'Hand',
            x: 65,
            y: 65
          }
        ]
      }
    },
    {
      id: 'c3-s5-finances',
      type: 'split-visual',
      title: 'Dinero y Relaciones',
      subtitle: 'Integridad y Amabilidad',
      visual: {
        type: 'image',
        source: 'https://gk.city/wp-content/uploads/2022/02/manejar-dinero-pareja.jpg',
        position: 'right'
      },
      content: 'El pastor debe tener integridad financiera y una actitud pacífica hacia los demás.',
      bullets: [
        'No codicioso de ganancias deshonestas: El ministerio no es para hacer dinero fácil.',
        'No avaro: Referido principalmente al dinero y posesiones.',
        'Amable: Capaz de aceptar la crítica sin enojarse y dejar que otros sirvan.',
        'Apacible: Busca la paz, no la guerra; puede diferir sin ser descortés.'
      ]
    },
    {
      id: 'c3-s6-home-novice',
      type: 'flashcards',
      title: 'Hogar y Madurez',
      subtitle: 'Pruebas internas y externas',
      visual: { type: 'icon', source: 'Home' },
      interaction: {
        type: 'flashcards',
        revealItems: [
          {
            title: 'Gobierne bien su casa',
            text: 'Si sus hijos no le obedecen, la iglesia tampoco lo hará. La iglesia y el hogar van juntos. Debe presidir con ternura.',
            icon: 'Users',
            image: 'https://img.hogar.mapfre.es/wp-content/uploads/2018/08/nueva_vivienda_claves_para_encontrar_un_buen_administrador.jpg'
          },
          {
            title: 'No un neófito',
            text: 'Uno recién plantado. Satanás se complace en ver a un pastor joven enorgullecerse para luego destruir lo edificado.',
            icon: 'Sprout',
            image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800'
          },
          {
            title: 'Buen testimonio',
            text: 'De los de afuera. ¿Paga sus deudas? ¿Conserva buena reputación con los inconversos en sus tratos comerciales?',
            icon: 'Award',
            image: 'https://ibpalabravivakc.org/wp-content/uploads/2025/06/SLV-178-1536x912.jpg'
          }
        ]
      }
    },
    {
      id: 'c3-s7-deacons-intro',
      type: 'split-stacked-reveal',
      title: 'Los Diáconos',
      subtitle: 'Siervos en la Asamblea',
      visual: { type: 'icon', source: 'HandHelping' },
      content: 'La palabra "diácono" significa siervo. Su función es relevar a los pastores de tareas administrativas para que se concentren en la Palabra y la oración.',
      interaction: {
        type: 'side-reveal',
        revealItems: [
          {
            title: 'Honestos',
            text: 'Dignos de respeto',
            icon: 'SearchCheck',
            longContent: 'Deben tomar sus responsabilidades con seriedad. No sólo ocupar un cargo, sino ejercerlo con carácter digno de imitar.',
            image: 'https://www.amitai.com/es/wp-content/uploads/2021/02/corrupcion.jpg'
          },
          {
            title: 'Sin doblez',
            text: 'Confiables en su palabra',
            icon: 'MessageSquare',
            longContent: 'No llevan cuentos de casa en casa; no son chismosos. No dicen una cosa a uno y lo opuesto a otro. Son hombres de palabra.',
            image: 'https://images.unsplash.com/photo-1521791136364-798a7bc0d262?auto=format&fit=crop&q=80&w=800'
          }
        ]
      }
    },
    {
      id: 'c3-s8-deacon-reqs',
      type: 'keynote-cards',
      title: 'Requisitos de los Diáconos',
      subtitle: 'Integridad en el servicio',
      visual: { type: 'icon', source: 'ListChecks' },
      interaction: {
        type: 'grid-cards',
        revealItems: [
          {
            title: 'No dado al vino',
            text: 'Ejemplo de sobriedad.',
            icon: 'GlassWater',
            longContent: 'Al igual que los pastores, deben mantener una conducta ejemplar en su consumo personal.',
            image: 'https://saludconlupa.com/media/images/red-wine-pouring-from-bottle-gla.width-1600.format-webp.webp'
          },
          {
            title: 'Sin Codicia',
            text: 'Manejo de ofrendas.',
            icon: 'DollarSign',
            longContent: 'Manejan dinero para necesitados. No deben usar los fondos de manera egoísta ni tener tentación de robar.',
            image: 'https://i0.wp.com/universal.org.mx/wp-content/uploads/artCodicia860X390-3.jpg?resize=860%2C390&ssl=1'
          },
          {
            title: 'Doctrina Correcta',
            text: 'Misterio de la fe.',
            icon: 'ShieldCheck',
            longContent: 'Deben entender la doctrina cristiana y obedecerla con limpia conciencia. Sus decisiones deben basarse en la Palabra.',
            image: 'https://www.umnews.org/-/media/umc-media/2019/10/21/19/40/spanish-bible-anniversary-hands-umnews-2019-3500.jpg?la=es&h=800&mw=1200&w=1200&hash=B6A8B03815C5F64205B1F19978CFC27C'
          },
          {
            title: 'Probados',
            text: 'Fidelidad en lo poco.',
            icon: 'Clock',
            longContent: 'Se debe observar su vida antes de darles cargo. "Sobre poco has sido fiel, sobre mucho te pondré".',
            image: 'https://revistarecursoshumanos.com/wp-content/uploads/2016/09/lealtad.jpg'
          }
        ]
      }
    },
    {
      id: 'c3-s9-green-book',
      type: 'hermeneutics',
      title: 'La Autoridad Suprema',
      subtitle: 'La Palabra vs. El "Libro Verde"',
      visual: {
        type: 'image',
        source: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&q=80&w=800',
        position: 'left'
      },
      content: 'Un diácono que no conoce la Palabra es un obstáculo. No se trata de reglamentos humanos, sino de la voluntad de Dios.',
      interaction: {
        type: 'grid-cards',
        revealItems: [
          { title: 'Tradición', text: 'El peligro de reverenciar constituciones humanas sobre la Biblia.', icon: 'AlertTriangle' },
          { title: 'Escritura', text: 'La verdadera constitución de la iglesia primitiva.', icon: 'Book' },
          { title: 'Testimonio', text: 'Anécdota del pastor que confrontó el "libro verde" con la Biblia.', icon: 'Megaphone' },
          { title: 'Vida Santa', text: 'Respaldar decisiones con una vida de obediencia.', icon: 'Zap' }
        ]
      }
    },
    {
      id: 'c3-s10-tested-leaders',
      type: 'timeline',
      title: 'Líderes que fueron siervos',
      subtitle: 'Antes de gobernar, hay que servir',
      visual: { type: 'icon', source: 'History' },
      interaction: {
        type: 'side-reveal',
        revealItems: [
          {
            title: 'José',
            text: '13 años de servidumbre.',
            icon: 'Crown',
            longContent: 'Trabajó como siervo antes de ser el segundo gobernador de Egipto. Su prueba fue larga y dura.',
            image: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/6b27e14a-a5a4-4728-953e-78d22ed9f379_rw_1920.jpg?h=cd7136286b8c06fa2aae77db16567de4'
          },
          {
            title: 'Moisés',
            text: '40 años cuidando ovejas.',
            icon: 'Mountain',
            longContent: 'Dios lo llamó después de un largo periodo de anonimato y servicio humilde en el desierto.',
            image: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/fc6f37a1-3ab6-4673-8db9-c3794b3db382_rw_1920.jpg?h=e122951ba59a2f3544ca8c9411944c7e'
          },
          {
            title: 'David',
            text: 'Cuidando las ovejas de su padre.',
            icon: 'Music',
            longContent: 'Estaba en el campo sirviendo cuando Samuel lo llamó para ser ungido como rey de Israel.',
            image: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/fb25b3d9-4094-4105-9ab0-1aaf61fb81cf_rw_1920.jpg?h=6352994185004263ada16278597af88a'
          },
          {
            title: 'Jesucristo',
            text: 'Vino como siervo.',
            icon: 'Heart',
            longContent: 'Trabajó como carpintero y lavó los pies de sus discípulos. El mayor líder es el mayor siervo.',
            image: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/ead79127-475d-4e2a-85f6-182a189c48ab_rw_1200.jpg?h=42547a46480d6f87972110506042d479'
          }
        ]
      }
    },
    {
      id: 'c3-s11-women-ministry',
      type: 'split-visual',
      title: 'Hogares y Diaconisas',
      subtitle: 'La piedad comienza en casa',
      visual: {
        type: 'image',
        source: 'https://img.freepik.com/free-photo/portrait-pensive-woman-thinking_171337-1961.jpg?semt=ais_hybrid&w=740&q=80',
        position: 'right'
      },
      content: 'La esposa del diácono es parte de su ministerio. La piedad familiar es el fundamento.',
      bullets: [
        'Mujeres honestas: No calumniadoras (literalmente "no diablas").',
        'Fieles en todo: Maduras y serias en su fe.',
        'Diaconisas: Febe (Romanos 16:1) es ejemplo de este servicio.',
        'Ministerio femenino: Vital en bautizos, compañerismos y enseñanza a otras mujeres.'
      ]
    },
    {
      id: 'c3-s12-the-church',
      type: 'tabs-reveal',
      title: 'Naturaleza de la Iglesia',
      subtitle: 'Tres descripciones fundamentales',
      visual: { type: 'icon', source: 'Home' },
      interaction: {
        type: 'side-reveal',
        revealItems: [
          {
            title: 'Casa de Dios',
            text: 'La Iglesia es una Familia',
            icon: 'Home',
            longContent: 'Debe ser alimentada con la Palabra (pan, leche, alimento sólido). Requiere disciplina en amor, aliento y ejemplo de los líderes.',
            image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiOGf5Dh6F6pEh-qkGwl4cwX0B1bH3DZBk1a8ulNOirkjx_0qSjdgbZIAvMklFjFpq-Wl-Tmjrb5BxXsrjTYK_FQVKXvK1N1Yd51-o9wCKbH0MIzPRy7fAkYY6eefHBQ3KyBmGXsSTMyhqm/s1600/Anhelando-estar-en-la-casa-de-Dios.jpg'
          },
          {
            title: 'La Asamblea',
            text: 'Los "Llamados Afuera"',
            icon: 'Users',
            longContent: 'Del griego "ekklesia". Es la asamblea del Dios viviente. Comprada con la sangre de Cristo. Los líderes no deben ser dictadores.',
            image: 'https://i.pinimg.com/originals/6d/41/75/6d417580478162be7faa66f8b6d7c1b8.jpg'
          },
          {
            title: 'Columna y Baluarte',
            text: 'Sostén de la Verdad',
            icon: 'Columns',
            longContent: 'Sostiene la Verdad para que el mundo la vea. Protege y guarda la Verdad contra el pecado y la apostasía.',
            image: 'https://escriturautil.wordpress.com/wp-content/uploads/2013/05/columnas.jpg'
          }
        ]
      }
    },
    {
      id: 'c3-s13-mystery',
      type: 'timeline',
      title: 'El Misterio de la Piedad',
      subtitle: 'Cristo: El centro de nuestra fe (1 Tim 3:16)',
      visual: { type: 'icon', source: 'Star' },
      interaction: {
        type: 'side-reveal',
        revealItems: [
          {
            title: 'Encarnación',
            text: 'Manifestado en carne',
            icon: 'Baby',
            longContent: 'Jesucristo es Dios manifestado en carne durante todo su ministerio terrenal.',
            image: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/b97506d3-4517-4a5f-96a6-a67cddfc0c6d_rw_1200.jpg?h=c8a3ab3beb1f91748356f5e1d628c83c'
          },
          {
            title: 'Vindicación',
            text: 'Justificado en el Espíritu',
            icon: 'Zap',
            longContent: 'Lleno de poder para milagros y levantarse de los muertos (Romanos 1:4).',
            image: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/6a702202-66ef-4348-83cd-d3c5856c2840_rw_1920.jpg?h=22afa79bef2541f727b59e44c9043e3a'
          },
          {
            title: 'Testimonio',
            text: 'Visto de los ángeles',
            icon: 'Eye',
            longContent: 'Asociación constante de ángeles o mensajeros escogidos con su vida y resurrección.',
            image: 'https://us-southeast-1.linodeobjects.com/isow/2024/06/Screenshot-2024-06-19-at-12.59.30%E2%80%AFPM-1024x529.png'
          },
          {
            title: 'Misión',
            text: 'Predicado y Creído',
            icon: 'Globe',
            longContent: 'Llevado a los gentiles y creído en el mundo entero.',
            image: 'https://www.churchofjesuschrist.org/imgs/0cec8916fd4a74fd6ba332eb638c3015d1c8c353/full/1280%2C/0/default'
          },
          {
            title: 'Gloria',
            text: 'Recibido arriba en gloria',
            icon: 'Sun',
            longContent: 'Su ascensión y su futuro regreso para llevar a su Iglesia.',
            image: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/b6b61f2a-a5e6-4606-a916-559cbf7eaa3f_rw_1920.jpg?h=6957110fcbfb9e62a0120a3f80c1c82b'
          }
        ]
      }
    },
    {
      id: 'c3-s14-final',
      type: 'completion',
      title: '¡Clase 3 Completada!',
      subtitle: 'Liderazgo Según el Corazón de Dios',
      visual: {
        type: 'image',
        source: 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&q=80&w=1600',
        position: 'background'
      },
      content: 'Has estudiado los requisitos para pastores y diáconos. Recuerda: no es fácil servir, pero es mucho más fácil si tu carácter es como Dios quiere que sea.'
    }
  ]
};
