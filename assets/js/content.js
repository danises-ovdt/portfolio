/* ============================================================
   EDITABLE CONTENT — texts (ES / EN), credits and colour palettes.
   Images, files and gallery order come from data.js (auto-generated).
   Paragraphs: separate them with a blank line (\n\n).
   ============================================================ */
(function () {
  const both = t => ({ es: t, en: t });

  const base = (title, extra) => Object.assign({
    title: typeof title === 'string' ? both(title) : title,
    tooltip: both(''),           // "Descripción tooltip" (shown when hovering the thumbnail)
    description: both(''),
    engine: both('Unity'),          // all video games are made in Unity (only shown on video games)
    team: [],                         // people on the team; leave empty on solo projects and documents
    roles: [],                        // image = number of the file in dev_screenshots, side = 'left' | 'right'
    artCredit: false,                 // shows the "art by Héctor Rojas Pérez" note
    buildUrl: null                    // only if this build is hosted somewhere other than buildsUrl (below)
  }, extra);

  window.PORTFOLIO_CONTENT = {
    // Game downloads: this address + the name of each project's .zip (GitHub → Releases, tag "builds")
    buildsUrl: 'https://github.com/danises-ovdt/portfolio/releases/download/builds/',

    about: {
      intro: {
        es: "Me encantan los videojuegos. Desde pequeño, siempre he tenido curiosidad por saber qué hay detrás de ellos. Me ocurría mientras jugaba: veía algo en el juego y pensaba: \"Mmm, esto está bien, pero creo que podría ser mejor si…\". Por cosas así, al final decidí centrar mis esfuerzos en aprender las disciplinas del desarrollo de videojuegos; de esta forma, podría alimentar esa curiosidad con nuevas ideas y formas de jugar que saliesen directamente de mi cabeza.",
        en: "I love video games. Ever since I was a kid, I have always been curious about what lies behind them. It would happen while I was playing: I would notice something in the game and think, “Hmm, this is good, but I think it could be better if…” Moments like that are why I eventually decided to focus my efforts on learning the disciplines of game development. That way, I could feed that curiosity with new ideas and ways of playing that came straight out of my own head."
      },
      professional: {
        es: "Soy un desarrollador web reconvertido en diseñador de videojuegos. Comencé mi carrera profesional en una disciplina que me permitiese encontrar trabajo con facilidad, pero que aun así conservase algunos aspectos presentes en el desarrollo de videojuegos: en este caso, la programación. Una vez que ahorré lo suficiente (tras cuatro años trabajando y aprendiendo a gestionar proyectos en equipo y a formar parte de ellos), por fin pude pagarme los estudios con los que siempre había soñado, en los que logré destacar mucho y obtener un total de 31 matrículas de honor a lo largo de toda la carrera. Gracias a todo ello, ahora cuento con un perfil capaz de conceptualizar y dirigir, de principio a fin, proyectos interactivos de todo tipo, además de amplios conocimientos de todos los aspectos del diseño de juegos, del uso profesional de Unity y Unreal Engine, de la programación de videojuegos y, por supuesto, del desarrollo de ideas locas y experimentales con las que tratar de aportar a la originalidad que caracteriza a este gran y precioso medio.",
        en: "I am a web developer turned game designer. I began my professional career in a field that would let me find a job easily while still keeping some of the elements present in game development: in this case, programming. Once I had saved enough (after four years of working and learning to manage team projects and be part of them), I was finally able to pay for the studies I had always dreamed of, where I truly excelled and was awarded 31 highest honours for academic excellence throughout my degree. Thanks to all of this, I now have a profile capable of conceptualising and directing interactive projects of every kind from start to finish, along with a broad knowledge of every aspect of game design, professional use of Unity and Unreal Engine, game programming and, of course, the development of crazy, experimental ideas that aim to add to the originality that defines this great and beautiful medium."
      },
      awards: {
        1: { year: 2026, title: { es: 'Mejor expediente académico del Grado en Diseño de Productos Interactivos', en: 'Best academic record — Bachelor’s Degree in Interactive Product Design' } },
        2: { year: 2026, title: { es: 'Beca de excelencia para el curso académico', en: 'Excellence scholarship for the academic year' } },
        3: { year: 2023, title: { es: 'Mejor expediente académico del Grado en Diseño de Productos Interactivos', en: 'Best academic record — Bachelor’s Degree in Interactive Product Design' } }
      },
      socials: [
        { name: 'LinkedIn', url: 'https://www.linkedin.com/in/daniel-otero-vdt/', icon: 'linkedin' },
        { name: 'GitHub', url: 'https://github.com/danises-ovdt', icon: 'github' },
        { name: 'itch.io', url: 'https://raining-pixels.itch.io/', icon: 'itch' }
      ]
    },

    projects: {
      /* ---------- VIDEOGAMES · Black Box Collection ---------- */
      'hiddendogs-spain': base('Hiddendogs SPAIN', {
        roles: [
          {
            "title": {
              "es": "Concepto de juego y diseño del juego",
              "en": "Game Concept & Game Design"
            },
            "text": {
              "es": "La idea de Hiddendogs SPAIN nació de dos vertientes. La primera fue la popularidad que observé que tenían en Steam los juegos que van de encontrar 100 gatos en un nivel: no era raro ver, de vez en cuando, uno de ellos en el top de novedades. Su sencillez me empujó a proponer el inicio de este proyecto. La otra vertiente fue la falta de representación de España en los videojuegos. Si íbamos a hacer un juego de este tipo, lo íbamos a hacer bien y con muchos niveles, y España, poco conocida por los jugadores, se presentaba como perfecta gracias a la diversidad entre sus regiones: era genial para hacer un nivel por comunidad autónoma.",
              "en": "The idea for Hiddendogs SPAIN came from two directions. The first was how popular I noticed games about finding 100 cats in a level had become on Steam: it wasn't unusual to see one of them among the top new releases every now and then. Their simplicity is what pushed me to propose starting this project. The other was the lack of representation of Spain in video games. If we were going to make a game of this kind, we were going to do it properly and with plenty of levels, and Spain, a country players know little about, seemed perfect thanks to the diversity of its regions: it was ideal for making one level per autonomous community."
            }
          },
          {
            "title": {
              "es": "Dirección",
              "en": "Direction"
            },
            "text": {
              "es": "Este juego fue creado por Héctor Rojas Pérez y por mí, con la ayuda de un tercero, externo al equipo de Raining Pixels, para la música. En este caso, me encargué de dirigir el proyecto para que estos dos perfiles supiesen siempre con qué avanzar.",
              "en": "This game was created by Héctor Rojas Pérez and me, with the help of a third person, from outside the Raining Pixels team, for the music. In this case, I was in charge of directing the project so that both of them always knew what to work on next."
            }
          },
          {
            "title": {
              "es": "Programación, diseño técnico e implementación en motor",
              "en": "Programming, Technical Design & Engine Implementation"
            },
            "text": {
              "es": "Programé por completo todos los sistemas y mecánicas del juego y los implementé en el motor, apoyándome en sus distintos componentes y aprovechándolos. A pesar de la aparente sencillez del proyecto, he tenido que realizar varios desarrollos complejos, entre los que se pueden destacar:",
              "en": "I programmed every system and mechanic in the game from scratch and implemented them in the engine, relying on and making the most of its various components. Despite the project's apparent simplicity, I have had to build several complex features, among which the following stand out:"
            },
            "bullets": [
              {
                "image": 1,
                "text": {
                  "es": "La creación de bastantes herramientas integradas en el editor de Unity para ayudar con la gestión de la enorme cantidad de perros que el juego iba a tener: 1900. Estas herramientas permiten generar o rellenar los datos de los prefabs de los perros, facilitar su colocación dentro de los niveles, gestionar los datos de guardado, etc.",
                  "en": "The creation of quite a few tools integrated into the Unity editor to help manage the huge number of dogs the game was going to have: 1,900. These tools make it possible to generate or fill in the data of the dog prefabs, make it easier to place them within the levels, manage save data, etc."
                }
              },
              {
                "image": 2,
                "text": {
                  "es": "El desarrollo de una navegación basada en arrastrar el ratón que fuese cómoda e intuitiva de utilizar y que, a la vez, resultase compatible con un posible control con mando.",
                  "en": "The development of a navigation system based on dragging the mouse that was comfortable and intuitive to use while also being properly compatible with possible gamepad controls."
                }
              },
              {
                "image": 3,
                "text": {
                  "es": "La gestión de los elementos de cada nivel, separando los perros de los obstáculos y los fondos de una manera que permitiese ocultar a los primeros detrás de elementos del nivel sin crear problemas a la hora de clicar sobre ellos para encontrarlos.",
                  "en": "The management of the elements of each level, separating the dogs from the obstacles and backgrounds in a way that allowed the dogs to be hidden behind parts of the level without causing problems when clicking on them to find them."
                }
              },
              {
                "image": 4,
                "text": {
                  "es": "La creación de una base de datos en Supabase, enlazada con el proyecto de Unity, para registrar a todos los jugadores de Hiddendogs SPAIN que jueguen conectados a internet (se puede jugar sin red), así como los récords conseguidos en los modos contrarreloj, y crear con ellos las tablas de los mejores tiempos a nivel global.",
                  "en": "The creation of a Supabase database, linked to the Unity project, to register every Hiddendogs SPAIN player who plays online (the game can be played offline), as well as the records set in the time trial modes, and use them to build the global leaderboards of best times."
                }
              }
            ]
          }
        ],
        description: {
          es: "Hiddendogs SPAIN es un videojuego de objetos ocultos en el que el jugador debe dar con perros escondidos por todas y cada una de las diecisiete comunidades autónomas y las dos ciudades autónomas de España. Se inspira en los libros de ¿Dónde está Wally?, en los que se presenta al lector una imagen visualmente compleja en la que hay ocultos ciertos elementos a encontrar, y traslada esta idea a un formato interactivo: cada nivel es una gran ilustración dibujada a mano, en blanco y negro, que el jugador puede recorrer libremente, acercando y alejando la cámara, en busca de los 100 perros que se camuflan entre la multitud o se esconden tras edificios y otros elementos del escenario.\n\nCada uno de los 1900 perros presentes en el juego es único. Una vez encontrados, estos pasan a formar parte del Canpendio, una sección a modo de colección en la que cada perro cuenta con su propia ficha, la cual permite que el jugador sepa más de cada uno de estos caninos. Así, encontrar un perro no es solo superar un pequeño reto de observación, sino también conseguir un nuevo personaje para la colección, cuyos huecos vacíos invitan a seguir jugando hasta completarla.\n\nUna vez superado un nivel, el jugador puede volver a él para revisitarlo con todos sus perros a la vista, jugar una nueva partida con una selección distinta de ellos o enfrentarse a una contrarreloj.\n\nHiddendogs SPAIN se presenta como una experiencia relajada, nacida de la escasa representación de España en el medio de los videojuegos (en comparación con otros países, como Japón, Estados Unidos, Reino Unido o Francia) y de las ganas de mostrar al mundo lo diverso que es este país, incluso dentro de las regiones que forman su territorio.",
          en: "Hiddendogs SPAIN is a hidden object video game in which the player must track down dogs hidden throughout every single one of Spain's seventeen autonomous communities and two autonomous cities. It draws inspiration from the Where's Waldo? books, which present the reader with a visually complex picture containing certain hidden elements to find, and brings this idea to an interactive format: each level is a large hand-drawn black-and-white illustration that the player can freely explore, zooming the camera in and out, in search of the 100 dogs that blend into the crowd or hide behind buildings and other parts of the scene.\n\nEach of the 1,900 dogs in the game is unique. Once found, they join the Doggiedex, a collection section in which every dog has its own profile, letting the player learn more about each of these canines. In this way, finding a dog is not just about overcoming a small observation challenge, but also about adding a new character to the collection, whose empty slots invite the player to keep playing until it is complete.\n\nOnce a level has been completed, the player can return to it to revisit it with all of its dogs in view, play a new game with a different selection of them or take on a time trial.\n\nHiddendogs SPAIN is presented as a relaxing experience, born from Spain's low representation in the video game medium (compared with other countries such as Japan, the United States, the United Kingdom or France) and from the desire to show the world how diverse this country is, even within the regions that make up its territory."
        },
        team: ["Daniel Otero van der Tuuk", "Héctor Rojas Pérez"],
        tooltip: {
          es: "Un juego de objetos ocultos en el que el jugador debe encontrar perros escondidos por todas las regiones de España. Se busca que el juego sirva como una especie de producto cultural que muestre la diversidad que hay en España.",
          en: "A hidden object game in which the player must find dogs hidden throughout every region of Spain. It aims to serve as a kind of cultural product that showcases Spain’s diversity."
        }, artCredit: true,
        theme: { mode: 'light', bg: '#f3f2ee', surface: '#ffffff', text: '#1b1b1b', accent: '#ee7a1f', accent2: '#2a78d4' } }),
      'antifantasy': base('Antifantasy', {
        trailer: 'https://www.youtube.com/watch?v=lCSoOvywlmE',
        roles: [
          {
            "title": {
              "es": "Concepto de juego, diseño del juego y documentación",
              "en": "Game Concept, Game Design & Documentation"
            },
            "text": {
              "es": "Antifantasy nació de una idea que tuve mientras jugaba a Undertale. Me dije a mí mismo: \"anda que no molaría poder atacar con el corazón en lugar de solo esquivar\". Con el tiempo, el concepto fue cobrando forma hasta estar lo suficientemente claro como para trasladarlo a mis compañeros de equipo de una forma que se entendiese. Eso también significó documentar bien todos los aspectos de la idea, por lo que, antes del inicio y durante la fase de preproducción, usé la herramienta Obsidian para crear una especie de pequeña \"wiki\" del juego, de modo que todo el equipo tuviese ahí la respuesta a cualquier duda.",
              "en": "Antifantasy was born from an idea I had while playing Undertale. I said to myself: \"wouldn't it be cool to attack with the heart instead of just dodging?\" Over time, the concept took shape until it was clear enough to pass on to my teammates in a way they could understand. That also meant thoroughly documenting every aspect of the idea, so, before the start of development and during pre-production, I used Obsidian to build a sort of small \"wiki\" for the game, so that the whole team could find the answer to any question there."
            },
            "image": 7,
            "side": "right"
          },
          {
            "title": {
              "es": "Diseño narrativo",
              "en": "Narrative Design"
            },
            "text": {
              "es": "Desarrollé y escribí la historia que contaría Antifantasy, así como sus personajes, el trasfondo del mundo del juego y los métodos que este usaría para transmitirle todo ello al jugador: diálogos, cinemáticas, pistas visuales, entornos… Todo para crear la ilusión de un cuento de fantasía medieval cliché que encierra mucho más que eso.",
              "en": "I developed and wrote the story Antifantasy would tell, as well as its characters, the background of its world and the methods the game would use to convey all of this to the player: dialogue, cutscenes, visual clues, environments… All to create the illusion of a clichéd medieval fantasy tale that hides much more than that."
            },
            "image": 8,
            "side": "left"
          },
          {
            "title": {
              "es": "Dirección",
              "en": "Direction"
            },
            "text": {
              "es": "Me encargué de dirigir al equipo que fundé, Raining Pixels, en su primer proyecto grande (y proyecto estrella) durante los ocho meses de desarrollo que llevaron hasta la demo con la que cuenta ahora Antifantasy.",
              "en": "I led the team I founded, Raining Pixels, on its first big project (and flagship project) throughout the eight months of development that led to the demo Antifantasy has today."
            }
          },
          {
            "title": {
              "es": "Programación, diseño técnico e implementación en motor",
              "en": "Programming, Technical Design & Engine Implementation"
            },
            "text": {
              "es": "Como único programador del equipo, programé por completo todos los sistemas y mecánicas del juego y los implementé en el motor, apoyándome en sus distintos componentes y aprovechándolos. Entre los desarrollos más complejos que realicé están:",
              "en": "As the team's only programmer, I programmed every system and mechanic in the game from scratch and implemented them in the engine, relying on and making the most of its various components. Among the most complex things I built are:"
            },
            "bullets": [
              {
                "image": 1,
                "text": {
                  "es": "Una herramienta integrada en Unity para diseñar niveles a base de casillas. De esta manera, se pudo crear la totalidad de los escenarios del \"overworld\" sin emplear las físicas de Unity.",
                  "en": "A tool integrated into Unity for designing tile-based levels. This made it possible to build every overworld scene without using Unity's physics."
                }
              },
              {
                "image": 5,
                "text": {
                  "es": "Los comportamientos de todos los NPCs y enemigos del \"overworld\", incluido el pathfinding sobre el sistema de casillas.",
                  "en": "The behaviour of every NPC and enemy in the overworld, including pathfinding on the tile system."
                }
              },
              {
                "image": 3,
                "text": {
                  "es": "Una interfaz implementada con placeholders (a la espera del arte final) que ha permitido contar con menús y submenús complejos, pero muy usables y fáciles de entender.",
                  "en": "A user interface built with placeholders (pending the final art) that allowed for complex menus and submenus that are nonetheless very usable and easy to understand."
                }
              },
              {
                "image": 4,
                "text": {
                  "es": "Un sistema de misiones con objetivos, pasos y recompensas. Varios de sus elementos se integran en la interfaz creada o la aprovechan.",
                  "en": "A quest system with objectives, steps and rewards. Several of its elements are integrated into, or build on, that interface."
                }
              },
              {
                "image": 2,
                "text": {
                  "es": "Un sistema de diálogos que permite intercalar iconos de objetos en los textos. Varios de sus elementos, también, se integran en la interfaz creada o la aprovechan.",
                  "en": "A dialogue system that allows item icons to be inserted into the text. Several of its elements are also integrated into, or build on, that interface."
                }
              },
              {
                "image": 6,
                "text": {
                  "es": "La conversión del experimental sistema de combate basado en chapas que había conceptualizado en algo jugable y agradable de usar.",
                  "en": "Turning the experimental bottle-cap-based combat system I had conceptualised into something playable and enjoyable to use."
                }
              }
            ]
          }
        ],
        disclaimer: {   // shown under the description as a note
          es: "En la versión disponible para descargar se han tomado \"prestados\" temporalmente efectos de sonido y de ambiente de otros videojuegos sobre los que no tenemos derechos.",
          en: "The downloadable version temporarily uses sound effects and ambient sounds \"borrowed\" from other video games, to which we hold no rights."
        },
        description: {
          es: "Antifantasy es un videojuego de rol que se podría considerar como reducido en escala: no tiene un sistema de niveles o de habilidades, y en su lugar se fundamenta solo en el equipamiento de los personajes jugables para ofrecer, con ello, progreso. Con todo, sigue manteniendo otros elementos o sistemas que se pueden asociar al género: un fuerte componente narrativo, un grupo de personajes bien desarrollados característico del JRPG, misiones, sistema de stats para los mencionados personajes, ítems e inventario, comercio, encuentros con enemigos, exploración de mazmorras y NPCs y enemigos de diferentes categorías. Artísticamente, el juego cuenta con un estilo visual HD-2D, similar a títulos como Octopath Traveler. Además del gameplay típico que puede tener cualquier JRPG clásico en su overworld, el juego presenta, muy destacablemente, un sistema de combate que combina elementos del género de acción y del subgénero del bullet hell, creando así una jugabilidad experimental que ofrece una experiencia que puede salirse de aquello a lo que los jugadores están acostumbrados; una jugabilidad que basa los combates en una especie de minijuego similar a juegos populares como las canicas, el air hockey o las chapas, tomando mucha inspiración del sistema de batalla del juego indie, también de rol, Undertale.\n\nLa trama de Antifantasy sigue las fantasías de un hombre encarcelado, el cual, recientemente, ha cometido un crimen atroz. Por ello, este, como medio de escape de la culpa, se imagina un mundo de ensueño en el que puede ser partícipe directo de las aventuras del Caballero del Lirio y su grupo de amigos, los cuales se dedican a resolver los problemas que van surgiendo por todo el maravilloso Reino de Fluyevientos, la región gobernada por La Reina.\n\nEl juego, con esta premisa, divide su historia en capítulos, en los cuales siempre surge algún problema que solo el Caballero del Lirio y sus aliados pueden resolver, pues son los mejores guerreros del reino y siempre los más preparados. Estas misiones generalmente consisten en viajar a cierto punto de Fluyevientos y seguir una serie de pasos (navegar mazmorras, resolver puzles, interactuar con personajes, vencer a enemigos…) para así cesar el mal que azota al reino, algo que se traduce en una batalla con el jefe final del capítulo, el origen puntual de dicho mal. Los diálogos entre los personajes, las breves cinemáticas y los entornos que surgen y se ven durante estas misiones son los que llevan el mayor peso a la hora de contar la historia del juego, sirviendo algunos de estos diálogos, cinemáticas o entornos, además, para dar pistas o hacer foreshadowing al jugador de lo que realmente está pasando en la trama. El sistema de combate usado para abrirse paso por el mundo de Fluyevientos es también reflejo de las preferencias del protagonista de la historia, pues este en la realidad era un enorme fan de los juegos de tazos (como los tazos de Pokémon, por ejemplo) y ahora, en sus circunstancias, es una de las pocas cosas que no le han dado la espalda; de lo poco que le queda, pues todo lo demás lo ha perdido. Desde el punto de vista del protagonista, del hombre encarcelado, se podría decir que el objetivo del juego es evitar todo recuerdo de aquello que este ha cometido en el mundo real y que no quiere revivir; sin embargo, a medida que el remordimiento va invadiendo su mente, los problemas, enemigos y jefes que surgen en cada capítulo y que este debe enfrentar se van alejando más y más del mundo fantástico y van reflejando, gradualmente, aquello de lo que el protagonista busca huir. Solo aceptando lo que ha hecho, admitiendo que es un monstruo y que sus acciones son imperdonables, podrá, finalmente, comenzar el camino a la rehabilitación y dejar atrás su estado permanente de negación: su estancia en el Reino de Fluyevientos.",
          en: "Antifantasy is a role-playing video game that could be considered reduced in scale: it has no level or skill system and instead relies solely on the playable characters' equipment to provide progression. Even so, it keeps other elements and systems associated with the genre: a strong narrative component, a cast of well-developed characters typical of JRPGs, quests, a stats system for those characters, items and inventory, trading, enemy encounters, dungeon exploration, and NPCs and enemies of different categories. Artistically, the game features an HD-2D visual style, similar to titles such as Octopath Traveler. In addition to the typical overworld gameplay of any classic JRPG, the game stands out above all for its combat system, which blends elements of the action genre and the bullet hell subgenre to create experimental gameplay that may break away from what players are used to: battles based on a kind of minigame similar to popular games such as marbles, air hockey or bottle caps, drawing heavily on the battle system of Undertale, another indie role-playing game.\n\nThe plot of Antifantasy follows the fantasies of an imprisoned man who has recently committed a heinous crime. As a way to escape his guilt, he imagines a dreamlike world in which he can take a direct part in the adventures of the Lily Knight and his group of friends, who devote themselves to solving the problems that keep arising throughout the wondrous Kingdom of Fluyevientos, the land ruled by the Queen.\n\nWith this premise, the game divides its story into chapters, in each of which a problem arises that only the Lily Knight and his allies can solve, since they are the kingdom's finest and always best-prepared warriors. These quests usually involve travelling to a certain part of Fluyevientos and following a series of steps (navigating dungeons, solving puzzles, interacting with characters, defeating enemies…) in order to put an end to the evil plaguing the kingdom, which culminates in a fight against the chapter's final boss, the immediate source of that evil. The dialogue between characters, the short cutscenes and the environments that appear during these quests carry most of the weight of the storytelling, and some of them also serve to drop hints or foreshadow what is really happening in the plot. The combat system used to make one's way through the world of Fluyevientos also reflects the protagonist's tastes: in real life he was a huge fan of pog games (such as Pokémon pogs), and now, in his circumstances, they are one of the few things that have not turned their back on him; one of the little he has left, since he has lost everything else. From the point of view of the protagonist, the imprisoned man, the goal of the game could be said to be avoiding any memory of what he did in the real world and does not want to relive; however, as remorse gradually takes over his mind, the problems, enemies and bosses that arise in each chapter, and that he must face, drift further and further away from the fantasy world and gradually come to reflect what the protagonist is trying to run from. Only by accepting what he has done, admitting that he is a monster and that his actions are unforgivable, will he finally be able to begin the path to rehabilitation and leave behind his permanent state of denial: his stay in the Kingdom of Fluyevientos."
        },
        team: ["Daniel Otero van der Tuuk", "Héctor Rojas Pérez", "Ángela Jiménez Teixeira", "Gabriel Dorado Ruiz"],
        tooltip: {
          es: "Un JRPG, inspirado en juegos como EarthBound o Undertale, con un sistema de combate muy peculiar, un estilo \"HD-2D indie\" y una historia profunda, aunque oculta al principio para el jugador.",
          en: "A JRPG inspired by games such as EarthBound and Undertale, with a very peculiar combat system, an \"indie HD-2D\" style and a deep story that stays hidden from the player at first."
        }, artCredit: true,
        theme: { mode: 'dark', bg: '#121112', surface: '#1d1b1d', text: '#f0efee', accent: '#c99ae0', accent2: '#b9f23d' } }),
      'debug-unclog': base('debug.unclog', {
        roles: [
          {
            "title": {
              "es": "Concepto de juego, diseño del juego y documentación",
              "en": "Game Concept, Game Design & Documentation"
            },
            "text": {
              "es": "La idea del juego partió del tema de la game jam a la que se iba a presentar: \"rescatar\". Mi primer instinto me dijo que la base iba a ser la de un gancho multiusos que sirviese tanto para desplazarse como para rescatar. La temática digital, los personajes y demás fueron saliendo de mi cabeza poco a poco. También hice algo de documentación para este proyecto: textos que resumían el concepto del juego, bocetos para los artistas, desarrollo escrito de los personajes, etc.",
              "en": "The idea for the game came from the theme of the game jam it was going to be submitted to: \"rescue\". My first instinct told me the core would be a multi-purpose grappling hook that could be used both to move around and to rescue. The digital theme, the characters and everything else gradually came out of my head. I also wrote some documentation for this project: texts summarising the game concept, sketches for the artists, written character development, etc."
            },
            "image": 6,
            "side": "right"
          },
          {
            "title": {
              "es": "Diseño narrativo",
              "en": "Narrative Design"
            },
            "text": {
              "es": "La historia, los personajes y el trasfondo de debug.unclog fueron creados por mí. La idea era plantear unos acontecimientos no demasiado complejos (el FPS clásico no destaca precisamente por ello) que, además, fuesen fáciles de trasladar al jugador sin detener la acción.",
              "en": "I created the story, characters and background of debug.unclog. The idea was to come up with events that weren't too complex (classic FPS games aren't exactly known for that) and that could also be conveyed to the player without stopping the action."
            }
          },
          {
            "title": {
              "es": "Dirección",
              "en": "Direction"
            },
            "text": {
              "es": "Me encargué de dirigir al equipo de tres personas (yo incluido) que trabajó de forma continuada en debug.unclog, así como a los cinco colaboradores externos que ayudaron con ciertos elementos del juego. Los dos compañeros que formaron el equipo, así como algunos de los colaboradores, pasaron, tras este proyecto, a formar parte del equipo que fundé, Raining Pixels, para trabajar en nuevas experiencias \"raras\" o similares a este juego.",
              "en": "I led the three-person team (myself included) that worked on debug.unclog full-time, as well as the five external collaborators who helped with certain elements of the game. After this project, the two teammates who made up the team, along with some of the collaborators, went on to join the team I founded, Raining Pixels, to work on new \"weird\" experiences, or ones similar to this game."
            }
          },
          {
            "title": {
              "es": "Programación, diseño técnico e implementación en motor",
              "en": "Programming, Technical Design & Engine Implementation"
            },
            "text": {
              "es": "Como único programador del equipo, programé por completo todos los sistemas y mecánicas del juego y los implementé en el motor, apoyándome en sus distintos componentes y aprovechándolos. Entre los desarrollos más complejos que realicé están:",
              "en": "As the team's only programmer, I programmed every system and mechanic in the game from scratch and implemented them in the engine, relying on and making the most of its various components. Among the most complex things I built are:"
            },
            "bullets": [
              {
                "image": 1,
                "text": {
                  "es": "La mecánica del gancho del jugador, que sirve para rescatar a los Virtua, engancharse a superficies aptas y desatascar puertas.",
                  "en": "The player's grappling hook mechanic, used to rescue the Virtua, latch onto suitable surfaces and unjam doors."
                }
              },
              {
                "image": 2,
                "text": {
                  "es": "El comportamiento y el control del personaje principal, que incluye, además del gancho, varias mecánicas más, entre ellas una que le permite dibujar en las paredes \"disparando\" y otra con la que puede ralentizar el tiempo.",
                  "en": "The main character's behaviour and controls, which include, besides the hook, several other mechanics, such as one that lets him draw on walls by \"shooting\" and another that lets him slow down time."
                }
              },
              {
                "image": 3,
                "text": {
                  "es": "El minimapa, creado a partir de una cámara aérea que solo muestra los elementos necesarios para formar el mapa.",
                  "en": "The minimap, built from an overhead camera that only renders the elements needed to form the map."
                }
              },
              {
                "image": 4,
                "text": {
                  "es": "Una interfaz simple, pero intuitiva, estilizada para parecerse a la consola de un ordenador antiguo.",
                  "en": "A simple but intuitive user interface, styled to look like the console of an old computer."
                }
              },
              {
                "text": {
                  "es": "El sistema de mensajes, incluido en la interfaz creada, cuyos textos sirven a modo de tutoriales contextuales.",
                  "en": "The message system, built into that interface, whose texts act as contextual tutorials."
                }
              },
              {
                "text": {
                  "es": "El comportamiento de los enemigos y de los Virtua (cuando son arrebatados por un ataque) dentro de los niveles.",
                  "en": "The behaviour of enemies and of the Virtua (when they are snatched by an attack) within the levels."
                }
              },
              {
                "image": 5,
                "text": {
                  "es": "Los mecanismos repartidos por los niveles del juego que sirven de obstáculo al jugador.",
                  "en": "The mechanisms spread across the game's levels that act as obstacles for the player."
                }
              }
            ]
          }
        ],
        disclaimer: {   // shown under the description as a note
          es: "En la versión disponible para descargar se han tomado \"prestados\" temporalmente música y efectos de sonido de otros videojuegos sobre los que no tenemos derechos.",
          en: "The downloadable version temporarily uses music and sound effects \"borrowed\" from other video games, to which we hold no rights."
        },
        description: {
          es: "debug.unclog es un videojuego del género shooter, más concretamente, un FPS para un solo jugador o considerado del tipo \"clásico\", que se combina también con el género de plataformas para así, a través del añadido adicional de una serie de mecánicas experimentales, darle una vuelta a dichos géneros en cuanto a lo que a jugabilidad se refiere. El juego tiene lugar en entornos tridimensionales, pero, artísticamente, este se mueve más hacia un estilo visual que busca emular juegos como Doom, en los que, en este entorno 3D, los enemigos, elementos de los niveles e incluso las partes que son visibles del personaje jugable son presentados como sprites de dos dimensiones que, para casar bien con el resto del juego y dar la idea de profundidad, siempre miran a cámara.\n\nEl juego cuenta con una trama que presenta un mundo futurista sci-fi en el que la humanidad ha dejado de vivir en el mundo físico y ahora, ya desde hace casi un siglo, existe en forma de datos con conciencia dentro de un ordenador, en una realidad virtual. Sin embargo, seis años antes de los eventos de debug.unclog, un extraño virus surgió en uno de los rincones de esta máquina de la que actualmente depende la raza humana al completo, poniendo su existencia en riesgo. Tras detectarlo, el gobierno humano comenzó a estudiar cómo actuaba este virus y cuál era su verdadero nivel de peligrosidad. El mismo resultó ser especialmente dañino, pues cualquier persona que entrase en contacto con él veía sus datos corrompidos o incluso borrados. Ya un tiempo después de su descubrimiento, y mientras todavía se seguía investigando cómo proceder ante esta amenaza, el virus, ya denominado como Virus Parca o, simplemente, La Parca, se manifestó en uno de los espacios que formaban parte del mundo virtual: Minigamia, un lugar de entretenimiento en el que sus visitantes podían disfrutar de una serie de minijuegos organizados por sus simpáticos habitantes, los llamados Virtua. Tras localizar la presencia de La Parca en Minigamia, el gobierno decidió actuar rápido y, así, este consiguió poner en cuarentena el sitio y atrapar al virus dentro. Con el Virus Parca encerrado, ya solo quedaba encontrar la forma de erradicarlo. La mejor estrategia a seguir no tardó en volverse evidente: si se eliminaba Minigamia del mundo digital, el virus también sufriría el mismo destino. Para esta arriesgada tarea, la cual requiere entrar en el ahora clausurado lugar, el gobierno termina contratando a la persona que cree adecuada: una réplica surgida de La Parca que ha decidido abandonar todo el tema de la corrupción de datos para así vivir y ganarse el pan como un ciudadano más del mundo virtual. De este modo, la misión del protagonista, que se hace llamar Null, ahora es la de entrar en Minigamia, buscar el lugar en el que se localiza el mecanismo que permite borrar este espacio del mundo digital y, tras encontrarlo, hacer uso de él para así destruir al Virus Parca junto con el sitio. Con todo, los Virtua también se han quedado atrapados en Minigamia tras el inicio de la encerrona. Por ello, a Null se le ordena también rescatar a estos inocentes personajillos antes de que ellos sean igualmente borrados junto con su hogar o, peor, corrompidos por el virus. No obstante, esto es algo secundario y, llegado el caso, podría ser un sacrificio asumible si, con ello, se consigue acabar con La Parca: lo prioritario es borrar Minigamia, ya que, de lo contrario, el virus podría terminar escapando y poniendo en peligro a la humanidad en su totalidad.\n\nCon esta premisa, pues, el jugador toma el papel de Null, el cual, haciendo uso de sus extraordinarias habilidades y su inmunidad a la corrupción, pues él mismo es también un virus, debe recorrer las diferentes secciones, o niveles, que componen la ahora devastada e invadida Minigamia para así rescatar a todos los Virtua que pueda, combatir a las réplicas de sí misma que La Parca ha esparcido por todo el lugar y, finalmente, dar con el mecanismo que permite el borrado de este espacio virtual para así acabar con el peligroso virus.",
          en: "debug.unclog is a shooter video game, more specifically a single-player FPS of the so-called \"classic\" kind, combined with the platformer genre in order to give both genres a twist in terms of gameplay through the addition of a series of experimental mechanics. The game takes place in three-dimensional environments, but, artistically, it leans towards a visual style that emulates games such as Doom, in which, within that 3D space, enemies, level elements and even the visible parts of the playable character are presented as two-dimensional sprites that always face the camera, so that they blend in with the rest of the game and convey a sense of depth.\n\nThe game's plot presents a futuristic sci-fi world in which humanity has stopped living in the physical world and, for almost a century now, has existed as conscious data inside a computer, in a virtual reality. However, six years before the events of debug.unclog, a strange virus appeared in one corner of this machine on which the entire human race now depends, putting its existence at risk. After detecting it, the human government began to study how this virus behaved and how dangerous it really was. It turned out to be especially harmful, as anyone who came into contact with it saw their data corrupted or even deleted. Some time after its discovery, and while the government was still investigating how to deal with this threat, the virus, by then known as the Reaper Virus or simply the Reaper, manifested itself in one of the spaces of the virtual world: Minigamia, a place of entertainment where visitors could enjoy a series of minigames run by its friendly inhabitants, the Virtua. After locating the Reaper in Minigamia, the government acted quickly and managed to quarantine the place and trap the virus inside. With the Reaper Virus locked away, all that remained was to find a way to eradicate it. The best strategy soon became clear: if Minigamia were deleted from the digital world, the virus would share the same fate. For this risky task, which requires entering the now sealed-off place, the government ends up hiring the person it considers best suited for the job: a replica that emerged from the Reaper itself and decided to give up the whole data-corruption business to live and earn a living as just another citizen of the virtual world. Thus, the mission of the protagonist, who goes by the name of Null, is to enter Minigamia, find the place where the mechanism that can erase this space from the digital world is located and, once found, use it to destroy the Reaper Virus along with the place. However, the Virtua have also been trapped in Minigamia since the lockdown began. Null is therefore also ordered to rescue these innocent little creatures before they are deleted along with their home or, worse, corrupted by the virus. That said, this is only a secondary objective and, if it came to it, could be an acceptable sacrifice if it meant putting an end to the Reaper: the priority is to delete Minigamia, since otherwise the virus could end up escaping and endangering humanity as a whole.\n\nWith this premise, the player takes on the role of Null who, using his extraordinary abilities and his immunity to corruption (he is a virus himself, after all), must make his way through the different sections, or levels, that make up the now devastated and overrun Minigamia in order to rescue as many Virtua as he can, fight the replicas of itself that the Reaper has spread all over the place and, finally, find the mechanism that allows this virtual space to be erased and put an end to the dangerous virus."
        },
        team: ["Daniel Otero van der Tuuk", "Héctor Rojas Pérez", "Bartomeu Bibiloni Bigas", "Ángela Jiménez Teixeira", "Carlos Gimeno Serradilla", "Leire Arias Cagigós", "Daniel Müeller Gómez", "Rodrigo Villanueva Lagoa"],
        tooltip: {
          es: "Un FPS de plataformas en el que el objetivo es rescatar a los Virtua de un mundo digital a través de extrañas mecánicas de disparo y de uso de un gancho. Nació en una game jam cuyo tema era \"rescatar\".",
          en: "A platforming FPS in which the goal is to rescue the Virtua from a digital world through strange shooting and grappling-hook mechanics. It was born at a game jam whose theme was \"rescue\"."
        }, artCredit: true,
        theme: { mode: 'dark', bg: '#040704', surface: '#0b130b', text: '#d8f5d6', accent: '#36d93f', accent2: '#f2e24b' } }),
      'delta-defense': base('Delta Defense', {
        roles: [
          {
            "title": {
              "es": "Concepto de juego, diseño del juego y documentación",
              "en": "Game Concept, Game Design & Documentation"
            },
            "text": {
              "es": "La idea de Delta Defense se me ocurrió al combinar el tema de la game jam a la que se iba a presentar el juego, \"atrápalo\", con la rareza que me gusta añadirles a los juegos. Iba a ser un juego sobre parar penaltis en una portería de tres caras, pero luego junté eso con la idea de que se usasen balones de diversos deportes para darle más variedad. Esto último me lo inspiró un episodio de Captain Tsubasa en el que el portero Genzo se juega el campo de fútbol con equipos de otros deportes para ver quién puede usarlo para entrenar: quien consiguiese marcarle un gol se quedaba con el campo. Para trasladar todo esto a los dos compañeros con los que hice el proyecto, creé algo de documentación.",
              "en": "The idea for Delta Defense came to me when I combined the theme of the game jam it was going to be submitted to, \"get it\", with the weirdness I like to add to games. It was going to be a game about saving penalties in a three-sided goal, but I then merged that with the idea of using balls from various sports to give it more variety. The latter was inspired by an episode of Captain Tsubasa in which the goalkeeper Genzo puts the football pitch on the line against teams from other sports to see who gets to train on it: whoever managed to score against him would keep the pitch. To get all of this across to the two teammates I made the project with, I put together some documentation."
            },
            "image": 3,
            "side": "right"
          },
          {
            "title": {
              "es": "Diseño narrativo",
              "en": "Narrative Design"
            },
            "text": {
              "es": "El escaso aspecto narrativo que tiene Delta Defense fue creado por mí: la idea de que la \"Portería Triple\" tiene mucha fama, la de que su portero debe mantener la motivación alta para defenderla, etc.",
              "en": "What little narrative Delta Defense has was created by me: the idea that the \"Triple Goal\" is hugely famous, that its goalkeeper must keep his motivation high in order to defend it, etc."
            }
          },
          {
            "title": {
              "es": "Dirección",
              "en": "Direction"
            },
            "text": {
              "es": "Dirigí a mis dos compañeros para lograr cumplir con los plazos de la game jam, que duraba tres semanas, a la vez que atendíamos otras obligaciones que nuestros estudios universitarios exigían.",
              "en": "I led my two teammates so that we could meet the deadlines of the game jam, which lasted three weeks, while also dealing with the other obligations our university studies demanded."
            }
          },
          {
            "title": {
              "es": "Programación, diseño técnico e implementación en motor",
              "en": "Programming, Technical Design & Engine Implementation"
            },
            "text": {
              "es": "Como único programador del equipo, programé por completo todos los sistemas y mecánicas del juego y los implementé en el motor, apoyándome en sus distintos componentes y aprovechándolos. Entre los desarrollos más complejos que realicé están:",
              "en": "As the team's only programmer, I programmed every system and mechanic in the game from scratch and implemented them in the engine, relying on and making the most of its various components. Among the most complex things I built are:"
            },
            "bullets": [
              {
                "image": 1,
                "text": {
                  "es": "Un sistema de oleadas para los rivales que tratan de marcarle gol al jugador. Este sistema permitía definir los tiempos con los que contaría el jugador, el orden de los rivales y por dónde llegarían estos.",
                  "en": "A wave system for the rivals who try to score against the player. This system made it possible to define the timings the player would have to work with, the order of the rivals and where they would come from."
                }
              },
              {
                "image": 2,
                "text": {
                  "es": "Una interfaz intuitiva y adecuada a la temática del juego.",
                  "en": "An intuitive user interface that suits the game's theme."
                }
              },
              {
                "text": {
                  "es": "Una introducción del juego, en su pantalla de título, basada en el ritmo de la música para así presentar la \"Portería Triple\" de la manera más espectacular posible.",
                  "en": "An intro to the game, on its title screen, timed to the rhythm of the music in order to present the \"Triple Goal\" in the most spectacular way possible."
                }
              }
            ]
          }
        ],
        disclaimer: {   // shown under the description as a note
          es: "En la versión disponible para descargar se han tomado \"prestados\" temporalmente música y efectos de sonido de otros videojuegos sobre los que no tenemos derechos.",
          en: "The downloadable version temporarily uses music and sound effects \"borrowed\" from other video games, to which we hold no rights."
        },
        description: {
          es: "Delta Defense fue creado en tres semanas para una game jam con el tema \"atrápalo\". Se trata de una experiencia corta pero desafiante en la que el jugador se pone en el papel del portero encargado de defender la espectacular \"Portería Triple\". Jugadores de diferentes deportes que se juegan con alguna clase de balón han llegado ahora para marcarle un tanto al portero. Este debe detener todos los disparos que pueda antes de que estos rivales se rindan y dejen de llegar en oleadas.\n\nEs un juego que pone a prueba los reflejos del jugador y su puntería con el ratón. Este deberá, pues, observar qué rival va a tirar y hacia qué cara de la portería, así como el patrón que sigue el balón lanzado, para pararlo en el momento perfecto. Ser incapaz de parar un tiro resta motivación al portero, el cual puede terminar por rendirse y abandonar la \"Portería Triple\" si su motivación se reduce por completo. Hacer paradas perfectas rellena la motivación, algo que permite seguir resistiendo, hasta que se agote el tiempo, en cada uno de los tres niveles de Delta Defense.",
          en: "Delta Defense was made in three weeks for a game jam with the theme \"get it\". It is a short but challenging experience in which the player takes on the role of the goalkeeper in charge of defending the spectacular \"Triple Goal\". Players from different sports played with some kind of ball have now arrived to score against the goalkeeper, who must stop as many shots as possible before these rivals give up and stop arriving in waves.\n\nIt is a game that puts the player's reflexes and mouse aim to the test. The player must watch which rival is about to shoot and towards which side of the goal, as well as the pattern the ball follows once it is kicked or thrown, in order to stop it at the perfect moment. Failing to stop a shot drains the goalkeeper's motivation, and if it runs out completely, he may end up giving up and abandoning the \"Triple Goal\". Making perfect saves refills his motivation, which allows him to keep holding out until time runs out in each of Delta Defense's three levels."
        },
        team: ["Daniel Otero van der Tuuk", "Héctor Rojas Pérez", "Bartomeu Bibiloni Bigas"],
        tooltip: {
          es: "Un juego basado en reflejos y timing en el que el jugador debe defender la \"famosa Portería Triple\". Creado en tres semanas (durante la carrera universitaria) para una game jam con el tema \"atrápalo\".",
          en: "A reflex- and timing-based game in which the player must defend the \"famous Triple Goal\". Made in three weeks (during my university degree) for a game jam with the theme \"get it\"."
        }, artCredit: true,
        theme: { mode: 'dark', bg: '#0c170d', surface: '#142316', text: '#eef3e3', accent: '#f6b51f', accent2: '#7cc05a' } }),
      'the-ritual-tactic': base('The Ritual Tactic', {
        roles: [
          {
            "title": {
              "es": "Concepto de juego y diseño del juego",
              "en": "Game Concept & Game Design"
            },
            "text": {
              "es": "The Ritual Tactic es una idea que me surgió al conocer el tema de la game jam a la que se iba a presentar el juego, \"ritual\", y el tiempo que teníamos mis dos compañeros y yo para desarrollar algo: dos días. De esta manera, se me ocurrió un jueguito basado en tres minijuegos que debían completarse (al menos dos de ellos) siguiendo el compás de la música. Estos minijuegos también iban a ser muy sencillos: uno de teclear rápidamente palabras extrañas, otro de pulsar una tecla en el momento adecuado y otro más basado en juegos de ritmo como Dance Dance Revolution. Dependiendo de lo bien que lo hiciese el jugador, este recibiría uno de los tres finales posibles, lo que en la práctica solo consistía en determinar cuál de los tres conjuntos de imagen y texto aparecía.",
              "en": "The Ritual Tactic is an idea that came to me when I learned the theme of the game jam it was going to be submitted to, \"ritual\", and how long my two teammates and I had to develop something: two days. That is how I came up with a little game based on three minigames that had to be completed (at least two of them) to the beat of the music. These minigames were also going to be very simple: one about quickly typing strange words, another about pressing a key at the right moment and one more based on rhythm games such as Dance Dance Revolution. Depending on how well the player did, they would get one of three possible endings, which in practice just meant working out which of three sets of image and text to show."
            }
          },
          {
            "title": {
              "es": "Diseño narrativo",
              "en": "Narrative Design"
            },
            "text": {
              "es": "Un juego tan pequeño como este apenas cuenta con elementos narrativos. Con todo, tanto el conflicto del chamán protagonista, que explica el porqué del ritual presente en el juego, como los personajes fueron creación mía.",
              "en": "A game as small as this one barely has any narrative elements. Even so, both the conflict of the shaman protagonist, which explains the reason behind the ritual in the game, and the characters were my own creation."
            }
          },
          {
            "title": {
              "es": "Dirección",
              "en": "Direction"
            },
            "text": {
              "es": "Dirigí a mis dos compañeros para lograr cumplir con los ajustados plazos de esta game jam (dos días de desarrollo) de un modo que nos permitió tener algo jugable y visualmente llamativo en muy poco tiempo.",
              "en": "I led my two teammates so that we could meet the tight deadline of this game jam (two days of development) in a way that allowed us to have something playable and visually striking in a very short time."
            }
          },
          {
            "title": {
              "es": "Programación, diseño técnico e implementación en motor",
              "en": "Programming, Technical Design & Engine Implementation"
            },
            "text": {
              "es": "Como único programador del equipo, programé por completo todos los sistemas y mecánicas del juego y los implementé en el motor, apoyándome en sus distintos componentes y aprovechándolos. Entre los desarrollos complejos que tuve que realizar, y de los que pude aprender, está:",
              "en": "As the team's only programmer, I programmed every system and mechanic in the game from scratch and implemented them in the engine, relying on and making the most of its various components. Among the complex things I had to build, and was able to learn from, is:"
            },
            "bullets": [
              {
                "image": 1,
                "text": {
                  "es": "Un sistema basado en \"ticks\", calculados a partir del compás de la canción que suena durante el ritual, que sirvió como fundamento para la aparición de los minijuegos, así como para los tiempos que estos daban al jugador para completarlos con éxito.",
                  "en": "A system based on \"ticks\", calculated from the beat of the song that plays during the ritual, which served as the foundation for when the minigames appear and for how long they give the player to complete them successfully."
                }
              }
            ]
          }
        ],
        description: {
          es: "The Ritual Tactic presenta a Chamantonio, un solitario chamán desesperado por encontrar pareja. Con la mala suerte que ha tenido hasta ahora, Chamantonio decide realizar un ritual para invocar a una novia. Solo hay un problema: si el ritual no sale bien, quién sabe lo que puede acabar invocando en su lugar...\n\nSe trata de un juego muy simple creado en dos días. Se fundamenta en retos de ritmo que, según se superen o no, determinan qué final consigue el jugador: el neutral, en el que el chamán no logra invocar nada; el bueno, en el que tiene éxito y consigue una novia; y el malo, en el que invoca a un demonio infernal.\n\nEs el primer juego creado con los compañeros que acabaron formando parte del equipo de Raining Pixels, y fue el detonante para seguir colaborando en otros proyectos.",
          en: "The Ritual Tactic introduces Chamantonio, a lonely shaman desperate to find a partner. Given how unlucky he has been so far, Chamantonio decides to perform a ritual to summon a girlfriend. There is just one problem: if the ritual goes wrong, who knows what he might end up summoning instead...\n\nIt is a very simple game made in two days. It is built around rhythm challenges which, depending on whether they are passed or not, determine which ending the player gets: the neutral ending, in which the shaman fails to summon anything; the good ending, in which he succeeds and gets a girlfriend; and the bad ending, in which he summons an infernal demon.\n\nIt is the first game made with the teammates who went on to form the Raining Pixels team, and it was the spark that led us to keep working together on other projects."
        },
        disclaimer: {   // shown under the description as a note
          es: "En la versión disponible para descargar se han tomado \"prestados\" temporalmente música y efectos de sonido de otros videojuegos sobre los que no tenemos derechos.",
          en: "The downloadable version temporarily uses music and sound effects \"borrowed\" from other video games, to which we hold no rights."
        },
        team: ["Daniel Otero van der Tuuk", "Héctor Rojas Pérez", "Bartomeu Bibiloni Bigas"],
        tooltip: {
          es: "Un juego de ritmo tonto desarrollado en dos días para una game jam con el tema \"ritual\". El jugador debe superar las pruebas de ritmo para invocar a una novia para el chamán protagonista.",
          en: "A silly rhythm game developed in two days for a game jam with the theme \"ritual\". The player must pass rhythm challenges to summon a girlfriend for the shaman protagonist."
        }, artCredit: true,
        theme: { mode: 'dark', bg: '#090606', surface: '#160d0d', text: '#ede3e3', accent: '#d1322f', accent2: '#f1a83a' } }),

      /* ---------- VIDEOGAMES · Solo ---------- */
      'polygeddon-3d-maze': base('Polygeddon 3D Maze', {
        roles: [
          {
            "title": {
              "es": "Diseño del juego",
              "en": "Game Design"
            },
            "text": {
              "es": "Con la imposición de crear un juego que fuese en 3D, hecho solo a base de primitivas y con una cámara en tercera persona que no pudiese controlarse por separado, decidí crear una secuela de otro de mis proyectos en solitario, Polygeddon, y así partir de una base que ya definía algunos elementos tanto jugables como narrativos, aunque el aspecto narrativo no es importante para el juego. También tomé esta decisión porque los juegos de naves, como Star Fox, usan una cámara en tercera persona que el jugador tampoco puede mover.",
              "en": "Given the requirement to create a game that was in 3D, built only from primitives and with a third-person camera that couldn't be controlled separately, I decided to make a sequel to another of my solo projects, Polygeddon, and so start from a foundation that already defined some gameplay and narrative elements, although the narrative side isn't important to the game. I also made this decision because spaceship games such as Star Fox use a third-person camera that the player can't move either."
            }
          },
          {
            "title": {
              "es": "Diseño narrativo",
              "en": "Narrative Design"
            },
            "text": {
              "es": "Partí de cómo terminaban todas las partidas en Polygeddon: con la derrota del jugador (pues el juego era arcade y el reto consistía en resistir lo máximo posible hasta ser derrotado). A partir de ese hecho, desarrollé la premisa de que la nave de ese primer juego era esencial para ganar la guerra contra las entidades de núcleo rojo (introducidas también en Polygeddon), por lo que iba a ser necesario llevar a cabo la misión de recuperar el núcleo de dicha nave de manos enemigas para así reconstruirla.",
              "en": "I started from the way every game of Polygeddon ended: with the player's defeat (as it was an arcade game and the challenge was to hold out as long as possible before being defeated). From that, I developed the premise that the ship from that first game was essential to winning the war against the red-core entities (also introduced in Polygeddon), so a mission to recover the ship's core from enemy hands would be needed in order to rebuild it."
            }
          },
          {
            "title": {
              "es": "Programación, diseño técnico e implementación en motor",
              "en": "Programming, Technical Design & Engine Implementation"
            },
            "text": {
              "es": "Al ser un juego que creé yo solo, también tuve que programar por completo todos los sistemas y mecánicas que definí e implementarlos en el motor, apoyándome en sus distintos componentes y aprovechándolos. Algunos de los desarrollos más destacables han sido:",
              "en": "As this was a game I made on my own, I also had to program every system and mechanic I had defined from scratch and implement them in the engine, relying on and making the most of its various components. Some of the most notable things I built are:"
            },
            "bullets": [
              {
                "image": [1, { "n": 5, "x": 18 }],
                "text": {
                  "es": "La creación, a base de primitivas 3D, de los seis tipos de enemigos, algunos de ellos basados en los que aparecían en Polygeddon, así como la implementación de sus comportamientos, que van desde uno completamente aleatorio para los enemigos más sencillos hasta otros mucho más sofisticados para aquellos que debían suponer una auténtica amenaza para el jugador.",
                  "en": "The creation, using 3D primitives, of the six types of enemies, some of them based on those that appeared in Polygeddon, as well as the implementation of their behaviours, which range from a completely random one for the simplest enemies to far more sophisticated ones for those meant to be a real threat to the player."
                }
              },
              {
                "image": 3,
                "text": {
                  "es": "La implementación de la nave controlada por el jugador, que cuenta con tres armas distintas, con comportamientos y efectos diferentes. La nave reacciona de una manera u otra a los ataques de los enemigos según de dónde procedan. También deja un rastro, al igual que los proyectiles, similar a los del juego original, como referencia a este.",
                  "en": "The implementation of the player-controlled ship, which has three different weapons, each with its own behaviour and effects. The ship reacts to enemy attacks in different ways depending on where they come from. It also leaves a trail, as do the projectiles, similar to the ones in the original game, as a reference to it."
                }
              },
              {
                "image": [
                  2,
                  4
                ],
                "text": {
                  "es": "La creación de un entorno explorable, pero en el que también fuese fácil perderse, pues el jugador solo tiene una pequeña idea de lo que está buscando. Así, decidí que la base enemiga fuese literalmente un laberinto en el que el jugador, más que buscar y simplemente lidiar con algún enemigo ocasional, tuviese que sobrevivir y encontrar maneras de curar el daño recibido hasta dar con el núcleo de la nave.",
                  "en": "The creation of an environment that could be explored but was also easy to get lost in, as the player only has a slight idea of what they are looking for. I therefore decided that the enemy base would literally be a maze in which the player, rather than just searching and dealing with the occasional enemy, would have to survive and find ways to heal the damage taken until they found the ship's core."
                }
              }
            ]
          }
        ],
        description: {
          es: "Polygeddon 3D Maze es la secuela de Polygeddon y retoma su historia tras la derrota de su protagonista, la nave Sombra de 90°, y el robo de su núcleo púrpura. Para reconstruir la Sombra de 90°, única esperanza de la galaxia poligonal para detener la invasión de las entidades de núcleo rojo, el jugador se sube a una nueva nave con la misión de adentrarse en el Laberinto Glaucoazulado, una de las bases enemigas, y recuperar el núcleo robado que está allí escondido. Nuevas entidades de núcleo rojo, así como otras ya presentes en el original, tratarán de sabotear esta misión.\n\nEsta secuela reimagina Polygeddon como un juego tridimensional de exploración y acción con una cámara en tercera persona. Fue creado con la condición de que la cámara solo girase junto con el personaje o la entidad que controla el jugador. Eso sí, mantiene el espíritu del original: todos sus elementos están hechos con formas primitivas de Unity. Además, nuevos enemigos, mejoras y objetivos renuevan la experiencia del juego original.",
          en: "Polygeddon 3D Maze is the sequel to Polygeddon and picks up the story after the defeat of its protagonist, the ship Shadow of 90°, and the theft of its purple core. To rebuild the Shadow of 90°, the polygonal galaxy's only hope of stopping the invasion of the red-core entities, the player boards a new ship on a mission to venture into the Bluish-Green Maze, one of the enemy bases, and recover the stolen core hidden there. New red-core entities, along with others already present in the original, will try to sabotage this mission.\n\nThis sequel reimagines Polygeddon as a three-dimensional exploration and action game with a third-person camera. It was created under the constraint that the camera could only rotate along with the character or entity controlled by the player. That said, it keeps the spirit of the original: all of its elements are made with Unity's primitive shapes. In addition, new enemies, power-ups and objectives refresh the experience of the original game."
        },
        disclaimer: {   // shown under the description as a note
          es: "En la versión disponible para descargar se han tomado \"prestados\" temporalmente música y efectos de sonido de otros videojuegos sobre los que no tengo derechos.",
          en: "The downloadable version temporarily uses music and sound effects \"borrowed\" from other video games, to which I hold no rights."
        },
        tooltip: {
          es: "Secuela de Polygeddon que creé en una semana. El juego rescata ciertos elementos del original, pero los traslada a un entorno 3D en el que el objetivo es explorar un lugar hostil y sobrevivir. Al igual que el original, fue creado usando solo formas primitivas de Unity.",
          en: "A sequel to Polygeddon that I made in one week. It brings back certain elements from the original but moves them into a 3D environment where the goal is to explore a hostile place and survive. Like the original, it was made using only Unity’s primitive shapes."
        },
        theme: { mode: 'light', bg: '#f7f7f7', surface: '#ffffff', text: '#111111', accent: '#151515', accent2: '#6f6f6f' } }),
      'polygeddon': base('Polygeddon', {
        roles: [
          {
            "title": {
              "es": "Diseño del juego",
              "en": "Game Design"
            },
            "text": {
              "es": "Polygeddon comenzó como un proyecto con dos condiciones impuestas: debía ser un juego shoot 'em up con variedad de enemigos y mejoras que recoger y, además, solo podía utilizar primitivas de Unity para sus elementos. Partiendo de eso, fui desarrollando todas las mecánicas y sistemas presentes en este pequeño juego, con algún detalle para hacerlo diferente: por ejemplo, al ser derrotado y empezar una nueva partida, la música y el color del fondo cambian. También tuve que ponerme muy creativo con el uso de las primitivas (especialmente para las barras que forman parte de la interfaz).",
              "en": "Polygeddon started as a project with two set requirements: it had to be a shoot 'em up with a variety of enemies and power-ups to collect and, on top of that, it could only use Unity primitives for its elements. Building on that, I developed all the mechanics and systems found in this small game, with a few touches to make it different: for example, when you are defeated and start a new game, the music and the background colour change. I also had to get very creative with the use of primitives (especially for the bars that are part of the user interface)."
            },
            "image": 1,
            "side": "right"
          },
          {
            "title": {
              "es": "Diseño narrativo",
              "en": "Narrative Design"
            },
            "text": {
              "es": "Polygeddon sí que cuenta con algo de narrativa, aunque sea mínima. Para darle algo más de gracia al porqué del conflicto, me imaginé una galaxia en la que todo son polígonos y que ahora se encuentra bajo el ataque de unos enemigos caracterizados por tener un núcleo rojo.",
              "en": "Polygeddon does have a bit of narrative, even if it is minimal. To make the reason behind the conflict a little more fun, I imagined a galaxy in which everything is made of polygons and which is now under attack from enemies characterised by having a red core."
            }
          },
          {
            "title": {
              "es": "Programación, diseño técnico e implementación en motor",
              "en": "Programming, Technical Design & Engine Implementation"
            },
            "text": {
              "es": "Al ser un juego que creé yo solo, también tuve que programar por completo todos los sistemas y mecánicas que definí e implementarlos en el motor, apoyándome en sus distintos componentes y aprovechándolos. Algunos de los desarrollos más destacables han sido:",
              "en": "As this was a game I made on my own, I also had to program every system and mechanic I had defined from scratch and implement them in the engine, relying on and making the most of its various components. Some of the most notable things I built are:"
            },
            "bullets": [
              {
                "image": 2,
                "text": {
                  "es": "La implementación de todos los elementos del juego a base de formas primitivas. Gracias a la cámara ortográfica, todo se ve bien en el juego, pero, si se observa la escena desde otro ángulo, es interesante ver cómo está todo colocado en realidad.",
                  "en": "The implementation of every element in the game using primitive shapes. Thanks to the orthographic camera, everything looks right in the game, but if you look at the scene from another angle, it is interesting to see how everything is actually laid out."
                }
              },
              {
                "text": {
                  "es": "La creación de una gran variedad de enemigos con comportamientos y formas de atacar al jugador muy dispares.",
                  "en": "The creation of a wide variety of enemies with very different behaviours and ways of attacking the player."
                }
              },
              {
                "text": {
                  "es": "El sistema que permite que todos los objetos dejen una especie de rastro (o sombras) de sí mismos, lo que le da un toque más artístico al juego a pesar de que yo no sea artista.",
                  "en": "The system that makes every object leave a sort of trail (or shadows) of itself, which gives the game a more artistic touch even though I am not an artist."
                }
              }
            ]
          }
        ],
        description: {
          es: "Polygeddon es un juego arcade shoot 'em up en el que el objetivo del jugador es derrotar al mayor número de enemigos, así como esquivar sus ataques, para así lograr la mayor puntuación posible antes de ser, irremediablemente, destruido. Lo protagoniza la legendaria nave Sombra de 90°, la cual ha de cumplir su deber y defender la galaxia poligonal de la repentina invasión de las \"entidades de núcleo rojo\". Gracias a las distintas mejoras que sueltan los enemigos o que aparecen esparcidas por el espacio, la Sombra de 90° cuenta con bastantes herramientas para acabar con estas entidades malignas y defender de ellas su núcleo cuadrado púrpura.\n\nEl juego fue desarrollado con la condición de utilizar únicamente las formas primitivas tridimensionales de Unity. Jugando con su combinación y con la cámara, se logró un estilo visual atractivo a pesar de no haber podido contar con ningún artista durante su creación.",
          en: "Polygeddon is an arcade shoot 'em up in which the player's goal is to defeat as many enemies as possible, while dodging their attacks, in order to achieve the highest score possible before inevitably being destroyed. It stars the legendary ship Shadow of 90°, which must fulfil its duty and defend the polygonal galaxy from the sudden invasion of the \"red-core entities\". Thanks to the various power-ups dropped by enemies or scattered across space, the Shadow of 90° has plenty of tools to wipe out these evil entities and protect its purple square core from them.\n\nThe game was developed under the constraint of using only Unity's three-dimensional primitive shapes. By playing with their combination and with the camera, it achieved an appealing visual style despite not having any artist involved in its creation."
        },
        disclaimer: {   // shown under the description as a note
          es: "En la versión disponible para descargar se han tomado \"prestados\" temporalmente música y efectos de sonido de otros videojuegos sobre los que no tengo derechos.",
          en: "The downloadable version temporarily uses music and sound effects \"borrowed\" from other video games, to which I hold no rights."
        },
        tooltip: {
          es: "Un juego de naves shoot 'em up creado solo con formas primitivas de Unity. El jugador debe enfrentarse a oleadas infinitas de enemigos variados para conseguir la mayor puntuación posible.",
          en: "A spaceship shoot ’em up made only with Unity’s primitive shapes. The player must face endless waves of varied enemies to get the highest score possible."
        },
        theme: { mode: 'dark', bg: '#000000', surface: '#0d0d0d', text: '#e8e8e8', accent: '#ffffff', accent2: '#8d8d8d' } }),
      'dungeon-clickers': base('Dungeon Clickers', {
        roles: [
          {
            "title": {
              "es": "Diseño del juego",
              "en": "Game Design"
            },
            "text": {
              "es": "Dungeon Clickers parte de la imposición de tener que crear un juego basado en clicar para derrotar a enemigos. El jugador debía contar con estadísticas, aunque no era necesario que estas pudiesen mejorarse. Mientras esa base se mantuviese, podía hacer lo que quisiera con las mecánicas, por lo que ideé que la acción de clicar dependiese del tiempo (y de la buena gestión de este) y de las estadísticas del jugador, que podrían mejorarse a partir de un sistema de experiencia sencillo y de otro de equipamiento e ítems. Por supuesto, solo planteé mecánicas y sistemas que pudiese desarrollar en su totalidad en un solo día, por lo que mantuve siempre la simplicidad ante todo.",
              "en": "Dungeon Clickers started from a requirement: I had to create a game based on clicking to defeat enemies. The player had to have stats, although it wasn't necessary for them to be upgradable. As long as that foundation was kept, I could do whatever I wanted with the mechanics, so I came up with the idea of making the act of clicking depend on time (and on managing it well) and on the player's stats, which could be improved through a simple experience system and another one for equipment and items. Of course, I only considered mechanics and systems that I could fully develop in a single day, so I always put simplicity first."
            }
          },
          {
            "title": {
              "es": "Programación, diseño técnico e implementación en motor",
              "en": "Programming, Technical Design & Engine Implementation"
            },
            "text": {
              "es": "Al ser un juego que creé yo solo, también tuve que programar por completo todos los sistemas y mecánicas que definí e implementarlos en el motor, apoyándome en sus distintos componentes y aprovechándolos. Algunos de los desarrollos más destacables han sido:",
              "en": "As this was a game I made on my own, I also had to program every system and mechanic I had defined from scratch and implement them in the engine, relying on and making the most of its various components. Some of the most notable things I built are:"
            },
            "bullets": [
              {
                "image": 1,
                "text": {
                  "es": "El sistema de combate a base de clics, fundamentado en el tiempo y en qué hacer cuando es tu turno.",
                  "en": "The click-based combat system, built around time and what to do when it's your turn."
                }
              },
              {
                "image": 2,
                "text": {
                  "es": "La elección de la sala y de su contenido cuando se avanza en la mazmorra. Tuve que tener en cuenta una enorme cantidad de casos para asegurarme de que el juego fuese justo y no completamente al azar: por ejemplo, la panacea, que es un objeto muy poderoso, tiene condiciones adicionales para su aparición.",
                  "en": "The selection of each room and its contents as the player advances through the dungeon. I had to take a huge number of cases into account to make sure the game was fair and not completely random: for example, the panacea, which is a very powerful item, has additional conditions for it to appear."
                }
              }
            ]
          }
        ],
        disclaimer: {   // shown under the description as a note
          es: "En la versión disponible para descargar se han tomado \"prestados\" temporalmente sprites, música y efectos de sonido de otros videojuegos sobre los que no tengo derechos.",
          en: "The downloadable version temporarily uses sprites, music and sound effects \"borrowed\" from other video games, to which I hold no rights."
        },
        description: {
          es: "Creado en un solo día, Dungeon Clickers se asemeja a los videojuegos dungeon crawler en su forma de jugar, aunque de una manera mucho más simplificada: se controla únicamente con los botones del ratón.\n\nEl jugador encarna a un caballero medieval sin nombre que debe atravesar una mazmorra llena de monstruos y trampas. A partir de un sistema de estadísticas y un combate basado en la gestión adecuada de los turnos (y del tiempo para que lleguen dichos turnos), el caballero podrá abrirse paso entre los enemigos con los que se topa. Por el camino, también dará con mecanismos a modo de trampa que deberá evitar a partir de un minijuego de timing, así como con objetos que le podrán servir como equipamiento o como consumibles para curarse, recuperar maná o aumentar todavía más sus estadísticas de combate.",
          en: "Made in a single day, Dungeon Clickers plays much like a dungeon crawler, albeit in a far more simplified way: it is controlled using only the mouse buttons.\n\nThe player takes on the role of a nameless medieval knight who must make his way through a dungeon full of monsters and traps. Through a stats system and combat based on managing turns wisely (and the time it takes for those turns to come around), the knight will be able to fight his way past the enemies he runs into. Along the way, he will also come across trap mechanisms that he must avoid through a timing minigame, as well as items he can use as equipment or as consumables to heal, recover mana or boost his combat stats even further."
        },
        tooltip: {
          es: "Un videojuego muy simple, creado en un solo día, que se controla únicamente con el ratón. El jugador debe cruzar una mazmorra llena de peligros, equipamiento y objetos que le pueden ayudar en su breve viaje.",
          en: "A very simple video game, made in a single day and controlled entirely with the mouse. The player must cross a dungeon full of dangers, equipment and items that can help them on their brief journey."
        },
        theme: { mode: 'dark', bg: '#110807', surface: '#1d0f0c', text: '#f0e3d5', accent: '#d68b4f', accent2: '#a3392b' } }),

      /* ---------- VIDEOGAMES · Other ---------- */
      'impossible-gun-tester': base('Impossible Gun Tester', {
        roles: [
          {
            "title": {
              "es": "Concepto de juego, diseño del juego y documentación",
              "en": "Game Concept, Game Design & Documentation"
            },
            "text": {
              "es": "Impossible Gun Tester partió de una idea mía: hacer un juego de puzles similar a Portal en el que se usase una pistola para crear puentes. A partir de ella, los otros miembros del equipo y yo conceptualizamos y añadimos los demás elementos del juego: la pistola de teletransporte, la pistola de antigravedad y los diferentes mecanismos de los niveles. Como las condiciones del proyecto exigían que fuese un juego con cámara en tercera persona, y para no tener que añadir nuevas animaciones, se decidió que el casco del personaje controlado por el jugador contuviese todas las pistolas y las disparase. Además de todo esto, también creé documentación a modo de guía sobre cómo mantener una buena experiencia de usuario dentro del juego.",
              "en": "Impossible Gun Tester started from an idea of mine: making a puzzle game similar to Portal in which a gun was used to create bridges. Building on that, the other team members and I conceptualised and added the rest of the game's elements: the teleportation gun, the anti-gravity gun and the various mechanisms in the levels. As the project's requirements stated that it had to be a game with a third-person camera, and to avoid having to add new animations, it was decided that the helmet worn by the player's character would hold all the guns and fire them. On top of all this, I also wrote documentation to serve as a guide on how to maintain a good user experience within the game."
            },
            "image": 5,
            "side": "right"
          },
          {
            "title": {
              "es": "Diseño narrativo",
              "en": "Narrative Design"
            },
            "text": {
              "es": "Como hacía falta una historia para el juego, desarrollé una que pone al jugador en el papel de un sujeto de pruebas de una nueva arma: un casco con pistolas muy extrañas. Este casco lleva a quien se lo pone a una simulación para realizar estas pruebas dentro de una serie de recorridos de obstáculos. Sin embargo, lo que los sujetos no saben es que, en realidad, nada de todo ello es una simulación: todo es el plan de una extraña entidad, que ahora mismo domina el mundo, no solo para probar este casco, sino también para sacar de estas pruebas a alguien apto para utilizarlo.",
              "en": "As the game needed a story, I developed one that puts the player in the role of a test subject for a new weapon: a helmet with some very strange guns. This helmet takes whoever puts it on into a simulation in order to carry out these tests across a series of obstacle courses. However, what the subjects don't know is that none of it is actually a simulation: it is all the plan of a strange entity, which now rules the world, not only to test this helmet but also to find someone fit to use it through these tests."
            }
          },
          {
            "title": {
              "es": "Dirección",
              "en": "Direction"
            },
            "text": {
              "es": "Dirigí al equipo de cinco personas (yo incluido) para mantener la visión del proyecto y evitar añadir elementos que pudiesen complicar el desarrollo.",
              "en": "I led the five-person team (myself included) to maintain the project's vision and avoid adding elements that could complicate development."
            }
          },
          {
            "title": {
              "es": "Programación, diseño técnico e implementación en motor",
              "en": "Programming, Technical Design & Engine Implementation"
            },
            "text": {
              "es": "En Impossible Gun Tester colaboré como programador de ciertos aspectos del juego; del resto se ocuparon los otros cuatro miembros del equipo, que también desempeñaron roles de programación. Todo lo que codifiqué lo implementé luego en el motor, apoyándome también, durante el proceso, en los diferentes componentes que este ofrece. Entre lo más destacable de lo que me encargué están:",
              "en": "On Impossible Gun Tester I worked as the programmer of certain aspects of the game; the rest were handled by the other four team members, who also took on programming roles. I then implemented everything I coded in the engine, also relying on the various components it offers throughout the process. Among the highlights of what I was in charge of are:"
            },
            "bullets": [
              {
                "image": 2,
                "text": {
                  "es": "Las mecánicas de las pistolas del casco (uso, cambio entre ellas, límites, etc.), creadas de un modo que no interfiriese con el movimiento normal del personaje controlado por el jugador.",
                  "en": "The mechanics of the helmet's guns (use, switching between them, limits, etc.), built in a way that didn't interfere with the normal movement of the player's character."
                }
              },
              {
                "image": 1,
                "text": {
                  "es": "Una escena que nos permitía al resto de los desarrolladores y a mí probar en ejecución distintos desarrollos.",
                  "en": "A scene that allowed the rest of the developers and me to test different features at runtime."
                }
              },
              {
                "image": [
                  3,
                  4
                ],
                "text": {
                  "es": "Los mecanismos presentes en los niveles, bastante diferentes entre sí: teletransportadores, cañones que lanzan al jugador o cubos, puertas que se abren con botones que solo pueden pulsarse con cubos…",
                  "en": "The mechanisms found in the levels, all quite different from one another: teleporters, cannons that launch the player or cubes, doors opened by buttons that can only be pressed with cubes…"
                }
              },
              {
                "text": {
                  "es": "Un sistema de música 3D que escoge aleatoriamente, de entre la música disponible, una pista para reproducirla en todos los altavoces de una escena.",
                  "en": "A 3D music system that randomly picks a track from the available music and plays it through every speaker in a scene."
                }
              }
            ]
          }
        ],
        disclaimer: {   // shown under the description as a note
          es: "En la versión disponible para descargar se han tomado \"prestados\" temporalmente música y efectos de sonido de otros videojuegos sobre los que no tenemos derechos.",
          en: "The downloadable version temporarily uses music and sound effects \"borrowed\" from other video games, to which we hold no rights."
        },
        description: {
          es: "Impossible Gun Tester es un juego de puzles del estilo de Portal fundamentado en el uso de extrañas pistolas para la superación de niveles. Los proyectiles de dichas armas cuentan con cualidades únicas, como pueden ser la de dar la capacidad a su usuario de teletransportarse o intercambiar posiciones con objetos, la de eliminar el efecto de la gravedad sobre objetos para poder usarlos como plataformas, o la de crear una estela sólida que permite generar puentes entre lugares separados por un profundo vacío.\n\nLa narrativa del juego sigue un experimento realizado en una prisión controlada por una misteriosa entidad, artífice también del experimento. Este consiste en el uso de un casco que lleva al sujeto a una simulación que guarda muchas similitudes con un videojuego. El sujeto que sea capaz de superar todas las pruebas impuestas en la simulación ganará su libertad y una gran cantidad de dinero. Sin embargo, las cosas no son lo que parecen y esta simulación resulta ser más realista de lo que se podría esperar.",
          en: "Impossible Gun Tester is a Portal-style puzzle game built around using strange guns to complete levels. The projectiles fired by these weapons have unique properties, such as allowing their user to teleport or swap places with objects, removing the effect of gravity on objects so they can be used as platforms, or creating a solid trail that can bridge places separated by a deep void.\n\nThe game's narrative follows an experiment carried out in a prison controlled by a mysterious entity, which is also the mastermind behind the experiment. It involves a helmet that sends the subject into a simulation that bears many similarities to a video game. Whoever manages to pass every test set in the simulation will win their freedom and a large sum of money. However, things are not what they seem, and the simulation turns out to be far more real than one might expect."
        },
        team: ["Daniel Otero van der Tuuk", "Ian Ramírez Caballero", "Alejandro Jesús Maticorena Quispe", "Eric Kruse Noda", "Gema Navas Berenguer"],
        tooltip: {
          es: "Un juego de puzles y plataformas inspirado en otros similares, como Portal. El jugador controla a un sujeto cuya tarea es probar distintas pistolas equipadas en su casco para así superar recorridos de obstáculos mortales.",
          en: "A puzzle-platformer inspired by similar games such as Portal. The player controls a test subject whose job is to try out different guns mounted on their helmet in order to get through deadly obstacle courses."
        },
        theme: { mode: 'dark', bg: '#11100d', surface: '#1b1a16', text: '#e9e3d7', accent: '#41b7e8', accent2: '#c9b9a0' } }),

      /* ---------- BOARD GAMES ---------- */
      'antifantasy-invasions': base('Antifantasy: Invasions', {
        description: {
          es: "Antifantasy: Invasions es un juego de mesa y cartas de estrategia, para entre dos y cuatro jugadores, ambientado en el universo del proyecto Antifantasy. Su principal particularidad reside en el uso de rotuladores como instrumento para la conquista: los jugadores, a partir de las cartas de monstruo de su mano, pintan sobre un tablero de casillas de superficie borrable los esquemas que dichas cartas indican para así hacerse con terreno, neutralizar el de sus rivales cuando ambos dibujos chocan entre sí o, incluso, arrebatárselo si consiguen cercarlo. De este modo, a partir de la acción simple y rápida de pintar una casilla, se generan unas dinámicas complejas en las que saber jugar la carta correcta en el momento adecuado lo es todo. A ello se suman las cartas de personaje, con las que cada jugador encarna a uno de los siete personajes de Antifantasy, cada uno de ellos con una habilidad única, de un solo uso por ronda, que puede dar la vuelta a la partida.\n\nLa trama del juego transporta a los jugadores a la Realidad Falsa, un vacío blanco que se extiende más allá del Reino de Fluyevientos y que representa una mente en blanco, sin pensamiento alguno. A él llega, sin saber cómo, el Caballero del Lirio, quien se topa allí con sus compañeros de viaje y con algún que otro viejo conocido, como La Reina o El Electrificado. Todos ellos, por algún motivo, actúan de una manera extraña y, tras perder sus poderes habituales, descubren que ahora son capaces de invocar a los monstruos del reino, cuya creación hace desaparecer el vacío y deja, en su lugar, terreno firme. Ante el riesgo de que alguien logre atravesar la Realidad Falsa y alcanzar Fluyevientos con un ejército de monstruos a sus órdenes, el Caballero del Lirio no duda en enfrentarse a todos ellos, amigos incluidos, para así llenar el vacío antes que nadie.\n\nLas partidas se dividen en rondas, con turnos limitados por un reloj de arena de 30 segundos, y la victoria se la lleva quien primero consiga ganar tres de ellas, ya sea teniendo más casillas que nadie al agotarse todas las cartas o acumulando, al mismo tiempo, un gran número de ellas. Con todo, el juego también ofrece casillas especiales (no conquistables o de valor doble), un modo cooperativo, un modo eliminatorio inspirado en el género battle royale y un modo para personas daltónicas en el que los colores se sustituyen por números y símbolos, siendo todos ellos, además, combinables entre sí.",
          en: "Antifantasy: Invasions is a strategy board and card game for two to four players, set in the universe of the Antifantasy project. Its main distinguishing feature is the use of markers as the tool for conquest: using the monster cards in their hand, players draw the patterns those cards indicate onto a grid board with an erasable surface in order to gain ground, neutralise their rivals' territory when two drawings clash or even steal it if they manage to surround it. In this way, the simple, quick act of colouring in a square gives rise to complex dynamics in which playing the right card at the right moment is everything. On top of this come the character cards, with which each player takes on the role of one of Antifantasy's seven characters, each with a unique ability, usable once per round, that can turn the game around.\n\nThe game's story takes players to the False Reality, a white void that stretches beyond the Kingdom of Fluyevientos and represents a blank mind, devoid of any thought. The Lily Knight arrives there without knowing how, and runs into his travelling companions and a few old acquaintances, such as the Queen and the Electrified. For some reason, they all behave strangely and, having lost their usual powers, discover that they can now summon the kingdom's monsters, whose creation makes the void disappear and leaves solid ground in its place. Faced with the risk of someone crossing the False Reality and reaching Fluyevientos with an army of monsters at their command, the Lily Knight does not hesitate to take them all on, friends included, in order to fill the void before anyone else.\n\nGames are divided into rounds, with turns limited by a 30-second hourglass, and victory goes to whoever first wins three of them, either by holding more squares than anyone else once all the cards have been played or by holding a large number of squares at the same time. The game also offers special squares (unconquerable or double-value), a cooperative mode, an elimination mode inspired by the battle royale genre and a colour-blind mode in which colours are replaced by numbers and symbols, all of which can be combined with one another."
        },
        team: ["Daniel Otero van der Tuuk", "Héctor Rojas Pérez", "Gabriel Dorado Ruiz"],
        tooltip: {
          es: "Un juego de mesa que diseñé partiendo de Antifantasy. Este toma a sus personajes y criaturas para crear un juego de conquista basado en cartas y en un tablero en el que no se juega con fichas, sino con rotuladores.",
          en: "A board game I designed based on Antifantasy. It takes its characters and creatures to create a card-based conquest game played on a board not with tokens, but with markers."
        }, artCredit: true,
        engine: null,                     // board game: no engine
        roles: [
          {
            "title": {
              "es": "Concepto de juego y diseño del juego",
              "en": "Game Concept & Game Design"
            },
            "text": {
              "es": "Creado por mi empeño en demostrar la capacidad de mi equipo, Raining Pixels, y la mía para crear formas de jugar que no se limitan a los videojuegos, Antifantasy: Invasions nace como un juego de mesa con una jugabilidad \"rara\", característica de nuestros proyectos. Para desarrollar la idea, me basé en juegos de estrategia y de conquista y busqué algún elemento, usado en otros juegos de mesa, cuyo uso pudiese reconducir para aportar algo a una jugabilidad de ese tipo. En este caso, fueron los rotuladores, usados normalmente en juegos de mesa fundamentados en dibujar. Sin embargo, en Antifantasy: Invasions no iban a servir para eso, sino para representar directamente las acciones de invadir presentes en el juego.",
              "en": "Born of my determination to show that my team, Raining Pixels, and I are capable of creating ways to play that aren't limited to video games, Antifantasy: Invasions came about as a board game with the kind of \"weird\" gameplay that characterises our projects. To develop the idea, I drew on strategy and conquest games and looked for an element used in other board games that I could repurpose to bring something to that kind of gameplay. In this case, it was markers, which are normally used in board games built around drawing. In Antifantasy: Invasions, however, they weren't going to be used for that, but to directly represent the acts of invasion in the game."
            }
          },
          {
            "title": {
              "es": "Documentación",
              "en": "Documentation"
            },
            "text": {
              "es": "Además de toda la documentación necesaria para desarrollar la idea desde su concepto más básico hasta su producción final en físico, también me encargué de redactar el manual, pues, al haber sido yo quien había definido las reglas del juego, era el más adecuado para ello.",
              "en": "As well as all the documentation needed to develop the idea from its most basic concept to its final physical production, I also took care of writing the game manual: having defined the rules of the game myself, I was the best person for the job."
            }
          },
          {
            "title": {
              "es": "Diseño narrativo",
              "en": "Narrative Design"
            },
            "text": {
              "es": "Decidí basar nuestro juego de mesa en el videojuego estrella que ya estábamos desarrollando, Antifantasy, para así poder aprovechar sus ya bien conceptualizados personajes y criaturas en la creación de esta nueva experiencia. También escribí una pequeña historia sobre cómo se dan las circunstancias que provocan los eventos de Antifantasy: Invasions, aunque esta no es canónica con respecto al videojuego y, de hecho, ni siquiera importa si lo que se quiere es jugar al juego y ya: es más para aquellos que buscan hacer algo de \"role play\". En esta historia, los personajes se ven transportados a un lugar cercano al Reino de Fluyevientos, pero con unas leyes distintas que cambian lo que pueden hacer en él.",
              "en": "I decided to base our board game on the flagship video game we were already developing, Antifantasy, so that I could draw on its already well-conceived characters and creatures to create this new experience. I also wrote a short story about how the circumstances that trigger the events of Antifantasy: Invasions come about, although it isn't canon with regard to the video game and, in fact, it doesn't even matter if all you want to do is play the game: it's more for those looking to do a bit of role play. In this story, the characters find themselves transported to a place near the Kingdom of Fluyevientos, but with different laws that change what they can do there."
            }
          },
          {
            "title": {
              "es": "Dirección",
              "en": "Direction"
            },
            "text": {
              "es": "Desde que no era más que una idea sobre el papel hasta que se convirtió en un juego físico, me encargué de dirigir a los dos compañeros que me ayudaron a completar este juego de mesa, indicándoles por dónde avanzar: a uno, en cuanto al arte que había que desarrollar, y al otro, en cuanto a cómo abordar la producción en físico.",
              "en": "From when it was nothing more than an idea on paper until it became a physical game, I was in charge of directing the two teammates who helped me complete this board game, showing them the way forward: one with the art that had to be developed, and the other with how to approach the physical production."
            }
          }
        ],
        theme: { mode: 'light', bg: '#efeadb', surface: '#f8f5ea', text: '#2a241c', accent: '#56683a', accent2: '#8a6f52' } }),

      /* ---------- DOCUMENTATION & PAPERS ---------- */
      'grinding-thesis': base({
        es: 'Trabajo de Fin de Grado: La influencia del grinding en la relación entre habilidad y azar de los desafíos de los videojuegos',
        en: 'Bachelor’s thesis: The influence of grinding on the relationship between skill and chance in video game challenges' }, {
        authors: ['Daniel Otero van der Tuuk'], roles: [],
        tooltip: {
          es: "Mi Trabajo de Fin de Grado. Estudia el efecto que tiene el grinding excesivo dentro de un videojuego en los desafíos que los diseñadores habían planteado en un principio.",
          en: "My Bachelor’s thesis. It studies the effect that excessive grinding within a video game has on the challenges its designers originally intended."
        },
        description: {
          es: "Los desafíos que los videojuegos presentan a sus jugadores son una parte fundamental de la propia constitución de estos en la gran mayoría de los géneros a los que pueden pertenecer. Un desafío se puede materializar de diversas maneras, de nuevo, según el videojuego y género que lo define: puede ser un puzle que rete la percepción del jugador, un obstáculo que requiera de la elaboración de una estrategia para superarlo o, incluso, se puede presentar en forma de otros jugadores rivales a modo de un sistema que da la victoria al jugador interviniente que utilice las mecánicas del juego más hábilmente. A pesar de sus diferentes naturalezas, todos los desafíos reúnen dos cualidades que, según sus coeficientes, de los cuales es posible también que alguno de los dos sea nulo, determinan finalmente su tipo: la cantidad de habilidad requerida por el jugador y cuánto y qué partes del sistema que genera el reto se basan en el azar.\n\nEsta dualidad es la que comúnmente se considera a la hora de diseñar los retos que un videojuego puede o va a ofrecer a sus jugadores. La habilidad necesaria por el jugador, a su vez, puede ser de índoles mismamente dispares: habilidades motoras, de reacción, de cognición… Y ya por otra parte, algo similar ocurre con el factor del azar, el cual se puede presentar, o no, al jugador de distintos modos según cómo se diseñe el desafío, pues no es lo mismo, por ejemplo, que en un juego de mesa los jugadores puedan ver qué cartas les pueden tocar a continuación, aunque se hayan dispuesto aleatoriamente, que no. Por supuesto, esta gran variedad se traduce en multitud de diferentes retos que un juego o un videojuego puede brindar con su jugabilidad. Sin embargo, lo que no siempre se tiene en cuenta cuando se analizan o incluso se diseñan estos desafíos es el cómo ciertos sistemas también presentes en el juego o videojuego pueden afectar a esta mencionada dualidad.\n\nPor todo ello, en este ensayo se busca explorar el efecto que muchos sistemas presentes en una buena parte de los géneros de los videojuegos, concretamente aquellos sistemas relacionados con el progreso del jugador y de los personajes que este puede controlar, pueden tener en los factores de habilidad y azar de sus desafíos a través de lo que es denominado como grinding. Asimismo, la idea es también investigar si es o no coherente darle a este nuevo factor a considerar el mismo peso que la habilidad y el azar tienen en la definición de desafíos; es decir, si tiene sentido convertir, a nivel teórico y académico, la dualidad actual de estos factores en una trialidad.",
          en: "The challenges that video games present to their players are a fundamental part of their very constitution in the vast majority of genres to which they may belong. A challenge can take many forms, depending on the video game and genre that defines it: it can be a puzzle that challenges the player's perception, an obstacle that requires the development of a strategy to overcome it, or it can even take the form of other rival players in a system that awards victory to the player who uses the game mechanics most skillfully. Despite their different natures, all challenges share two qualities which, depending on their coefficients (one of which may also be zero), ultimately determine their type: the amount of skill required by the player and how much and which parts of the system generating the challenge are based on chance.\n\nThis duality is commonly considered when designing the challenges that a video game can or will offer to its players. The skills required of the player, at the same time, can be of very different kinds: motor skills, reaction skills, cognitive skills, etc. On the other hand, something similar occurs with the element of chance, which may or may not be presented to the player in different ways depending on how the challenge is designed. For example, it is not the same in a board game if players can see which cards they will receive next, even if they have been arranged randomly, as it is if they cannot. Unsurprisingly, this enormous variety translates into a multitude of different challenges that a game or video game can offer through its gameplay. However, what is not always taken into account when analyzing or even designing these challenges is how certain systems also present in the game or video game can affect this aforementioned duality.\n\nTherefore, this essay seeks to explore the effect that many systems present in a large part of video game genres, specifically those systems related to the progress of the player and the characters they can control, may have on the skill and chance factors of their challenges through what is known as ‘grinding’. The idea is also to investigate whether or not it is consistent to give this new factor the same weight as skill and chance in the definition of challenges: if it makes sense, on a theoretical and academic level, to convert the current duality of these factors into a triality."
        },
        theme: { mode: 'light', bg: '#f4f5f7', surface: '#ffffff', text: '#16191d', accent: '#2c4a7a', accent2: '#8d96a3' } }),
      'we-are-all-gladiators': base({ es: 'Concepto de juego: We are all Gladiators!', en: 'Game concept: We are all Gladiators!' }, {
        authors: ['Daniel Otero van der Tuuk', 'Héctor Rojas Pérez'], roles: [],
        tooltip: {
          es: "Un concepto para un juego de Realidad Virtual que planteé en el que introducía algunas ideas caóticas y raras para tratar de crear una experiencia multijugador graciosa y divertida.",
          en: "A concept I came up with for a Virtual Reality game, introducing some chaotic and quirky ideas to try to create a funny and entertaining multiplayer experience."
        },
        description: {
          es: "Documento de concepto de We are all Gladiators!, un videojuego de acción en Realidad Virtual para Meta Quest que pone al jugador en la piel de un gladiador sin ninguna experiencia en el combate. Gracias al control por movimientos y a unas físicas realistas, cualquier cosa puede convertirse en un arma, desde una espada en un anfiteatro romano hasta un paraguas o una percha en un centro comercial, lo que da lugar a duelos multijugador tan absurdos como divertidos. Junto a este modo competitivo, el documento plantea también modos para un solo jugador, las mecánicas del juego y su enfoque técnico.",
          en: "A concept document for We are all Gladiators!, a Virtual Reality action video game for Meta Quest that puts players in the shoes of a gladiator with no combat experience whatsoever. Thanks to motion controls and realistic physics, anything can become a weapon, from a sword in a Roman amphitheatre to an umbrella or a coat hanger in a shopping centre, leading to multiplayer duels that are as absurd as they are fun. Alongside this competitive mode, the document also outlines single-player modes, the game’s mechanics and its technical approach."
        },
        theme: { mode: 'light', bg: '#f3f6fb', surface: '#ffffff', text: '#121a26', accent: '#1468dd', accent2: '#8fb0d8' } }),
      'antifantasy-invasions-creative-focus': base({ es: 'Desarrollo desde el foco creativo de Antifantasy: Invasions', en: 'Antifantasy: Invasions — Development from a creative focus' }, {
        authors: ['Daniel Otero van der Tuuk', 'Héctor Rojas Pérez', 'Gabriel Dorado Ruiz'], roles: [],
        tooltip: {
          es: "Un desarrollo escrito, partiendo desde el planteamiento de un foco creativo que seguir, que hice junto a dos compañeros en paralelo con el juego de mesa Antifantasy: Invasions para así tener las ideas bien revisadas y puestas en un solo lugar.",
          en: "A written development, starting from the definition of a creative focus to follow, that I wrote with two teammates alongside the board game Antifantasy: Invasions, so that all our ideas were thoroughly reviewed and gathered in one place."
        },
        description: {
          es: "Documento de desarrollo del juego de mesa Antifantasy: Invasions, un juego de estrategia para entre dos y cuatro jugadores ambientado en el universo del proyecto Antifantasy, en el que los jugadores invocan monstruos para conquistar las casillas del tablero pintándolas con rotuladores sobre su superficie borrable. Partiendo del foco creativo que dio origen a la idea, el documento sigue la evolución del proyecto hasta su forma final y reúne en un solo lugar su planteamiento, su ambientación y sus reglas.",
          en: "A development document for the board game Antifantasy: Invasions, a strategy game for two to four players set in the universe of the Antifantasy project, in which players summon monsters to conquer the squares of the board by colouring them in with markers on its erasable surface. Starting from the creative focus that gave rise to the idea, the document follows the project’s evolution up to its final form and brings together its concept, setting and rules in one place."
        },
        theme: { mode: 'light', bg: '#f1f0ec', surface: '#ffffff', text: '#22221f', accent: '#45463f', accent2: '#5f7040' } }),
      'they-were-watching': base({ es: 'Concepto de juego: They Were Watching', en: 'Game concept: They Were Watching' }, {
        authors: ['Daniel Otero van der Tuuk', 'Héctor Rojas Pérez'], roles: [],
        tooltip: {
          es: "Un concepto de juego para un MMO de mundo abierto. Este toma la temática de los alienígenas y una ambientación postapocalíptica para plantear así un videojuego multijugador con una premisa que siempre me había interesado que se explorara más en juegos de esta clase.",
          en: "A game concept for an open-world MMO. It takes an alien theme and a post-apocalyptic setting to propose a multiplayer video game built on a premise I had always wanted to see explored more in games of this kind."
        },
        description: {
          es: "Documento de concepto de They Were Watching, un videojuego free to play de mundo abierto en tercera persona que combina MMO, sandbox y supervivencia. En él, los jugadores deben sobrevivir en Breeze Harbor, un tranquilo pueblo costero convertido en pueblo fantasma tras una invasión extraterrestre, y hacerse lo bastante fuertes como para contraatacar y descubrir el origen de la amenaza. Inspirado en los mitos de ovnis, abducciones y conspiraciones, el documento plantea la narrativa y los sistemas de un juego que lleva al terreno alienígena un género dominado hasta ahora por los mundos de fantasía y los apocalipsis zombi.",
          en: "A concept document for They Were Watching, a free-to-play, third-person open-world video game that blends MMO, sandbox and survival. In it, players must survive in Breeze Harbor, a quiet coastal town turned into a ghost town by an alien invasion, and grow strong enough to fight back and uncover the origin of the threat. Drawing on the myths of UFOs, abductions and conspiracies, the document lays out the narrative and systems of a game that takes a genre so far dominated by fantasy worlds and zombie apocalypses into alien territory."
        },
        theme: { mode: 'light', bg: '#f3f6fb', surface: '#ffffff', text: '#121a26', accent: '#1368dd', accent2: '#8ea9cf' } })
    }
  };
})();
