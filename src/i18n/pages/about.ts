/*
 * The about page's copy. Spanish is the Nosotros artboard's, word for word
 * (design/canvas/Nosotros.dc.html, the chapters from its data block); the meta title takes the
 * artboard's own <title>, page name first, and the meta description is the heading and the
 * founder's line, shortened. The pause and play labels are the issue's and
 * docs/media.md's. The shape is home.ts's: `en` is typed as `typeof es`.
 */
import type { Lang } from "../routing";

const es = {
  meta: {
    title: "Nosotros — Luzmai",
    description:
      "Todo buen producto nace de una buena historia. Luzmai lleva el nombre de Luz María: madre, emprendedora y siempre al servicio de los demás.",
  },
  eyebrow: "Nosotros",
  heading: "Todo buen producto nace de una buena historia.",
  lead: ["Esta es la nuestra.", "Escribamos juntos la de su negocio."],
  founder: {
    photoAlt: "Luz María en la puerta de su casa, con delantal",
    statement:
      "Luzmai lleva el nombre de mi abuela materna, Luz María. Mujer trabajadora y valiente. Madre, esposa, hija, hermana y emprendedora.",
    body: "Era una gran repostera, sus queques eran los mejores. Comerciante, ama de casa, siempre al servicio de los demás.",
    signature: "Mario, fundador de Luzmai",
  },
  story: {
    heading: "La historia de Luz María",
    chapters: [
      {
        title: "El esfuerzo",
        text: "Luz María nació en un pequeño pueblo, en una casa sencilla donde los días estaban marcados por el trabajo y la esperanza. Desde muy joven aprendió el valor del esfuerzo: con apenas quince años salió de su hogar para trabajar como ama de llaves en Puntarenas. Allí descubrió su talento en la cocina y la repostería, un arte que con el tiempo no solo le dio sustento, sino también alegría a quienes la rodeaban. Llegó incluso a dar clases y a compartir sus conocimientos con otros, siempre generosa y dispuesta a enseñar.",
      },
      {
        title: "La mesa del domingo",
        text: "La vida no fue fácil. Le tocó enfrentar carencias, sacrificios y dolores personales. Sin embargo, cada dificultad la fortaleció. Con perseverancia, sacó adelante a su familia y construyó un hogar donde nunca faltaron el amor ni el alimento. Era común que los domingos la casa se llenara de hijos y nietos, todos alrededor de su mesa, compartiendo un arroz con pollo, un queque o una olla de carne preparada con el mismo cariño que la caracterizaba. En esas reuniones, Luz María no solo alimentaba el cuerpo, sino también el alma de quienes la acompañaban.",
      },
      {
        title: "Dar sin esperar",
        text: "Más allá de la cocina, dejó un ejemplo de humanidad y justicia. Heredó tierras, pero eligió repartirlas entre sus hermanos para que todos tuvieran lo mismo. No guardó para sí, sino que compartió con generosidad. Era una mujer que daba sin esperar nada a cambio, convencida de que lo importante en la vida era servir y dejar huella a través de los actos de amor.",
      },
      {
        title: "La luz que queda",
        text: "Con los años, la salud comenzó a deteriorarse y la memoria se fue apagando poco a poco, como una vela al final de la noche. Aunque la demencia la llevó a olvidar rostros y momentos, nunca borró el legado de su vida: una mujer sabia, perseverante y de gran calidad humana, que supo transformar cada desafío en una lección y cada día en un acto de amor.",
      },
    ],
  },
  quote: {
    text: "La verdadera riqueza no está en lo que acumulamos, sino en lo que compartimos.",
    body: "Hoy, su recuerdo sigue vivo. Luz María nos enseña que la fortaleza nace en la adversidad, y que la vida, aunque frágil, puede brillar con una luz inmensa cuando se vive con entrega y perseverancia.",
  },
  closing: {
    heading: "Por eso hacemos Luzmai.",
    body: "Para que el trabajo de cada día le deje tiempo para lo que importa: la familia, la mesa del domingo, las personas que lo acompañan.",
    cta: "Probar Luzmai",
    pauseVideo: "Pausar el video",
    playVideo: "Reanudar el video",
  },
};

const en: typeof es = {
  meta: {
    title: "About us — Luzmai",
    description:
      "Every good product is born from a good story. Luzmai is named after Luz María: mother, entrepreneur, and always at the service of others.",
  },
  eyebrow: "About us",
  heading: "Every good product is born from a good story.",
  lead: ["This is ours.", "Let's write yours together."],
  founder: {
    photoAlt: "Luz María in the doorway of her house, wearing an apron",
    statement:
      "Luzmai is named after my maternal grandmother, Luz María. A hardworking, brave woman. Mother, wife, daughter, sister, and entrepreneur.",
    body: "She was a great baker, and her cakes were the best. Merchant, homemaker, always at the service of others.",
    signature: "Mario, founder of Luzmai",
  },
  story: {
    heading: "Luz María's story",
    chapters: [
      {
        title: "Hard work",
        text: "Luz María was born in a small town, in a simple house where the days were marked by work and hope. She learned the value of hard work very young: at just fifteen, she left home to work as a housekeeper in Puntarenas. There she discovered her talent for cooking and baking, a craft that in time not only gave her a living but also brought joy to those around her. She even came to teach classes and share what she knew with others, always generous and ready to teach.",
      },
      {
        title: "The Sunday table",
        text: "Life was not easy. She faced hardship, sacrifice, and personal sorrow. Yet every difficulty made her stronger. With perseverance, she provided for her family and built a home that never lacked love or food. On Sundays the house would often fill with children and grandchildren, all around her table, sharing chicken and rice, a cake, or a pot of beef stew made with the same warmth she was known for. At those gatherings, Luz María fed not only the body but also the soul of those around her.",
      },
      {
        title: "Giving without expecting",
        text: "Beyond the kitchen, she left an example of humanity and justice. She inherited land, but chose to share it among her siblings so that they would all have the same. She did not keep for herself; she shared generously. She was a woman who gave without expecting anything in return, convinced that what mattered in life was to serve and to leave a mark through acts of love.",
      },
      {
        title: "The light that remains",
        text: "Over the years, her health began to fail and her memory faded little by little, like a candle at the end of the night. Though dementia made her forget faces and moments, it never erased the legacy of her life: a wise, persevering woman of great humanity, who knew how to turn every challenge into a lesson and every day into an act of love.",
      },
    ],
  },
  quote: {
    text: "True wealth is not in what we accumulate, but in what we share.",
    body: "Today, her memory lives on. Luz María teaches us that strength is born in adversity, and that life, though fragile, can shine with an immense light when it is lived with devotion and perseverance.",
  },
  closing: {
    heading: "That is why we make Luzmai.",
    body: "So that each day's work leaves you time for what matters: family, the Sunday table, the people by your side.",
    cta: "Try Luzmai",
    pauseVideo: "Pause the video",
    playVideo: "Resume the video",
  },
};

export default { es, en } satisfies Record<Lang, typeof es>;
