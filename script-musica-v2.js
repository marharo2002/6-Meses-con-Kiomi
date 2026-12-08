"use strict";

const memories = [
  {
    "tag": "MEMORIA 01 · EL COMIENZO",
    "title": "El día que por fin te conocí",
    "text": "Cada vez que pienso en el 7 de junio me acuerdo de ti enseñándome ese TikTok y de mí, que en vez de prestarle atención al video estaba mirándote a ti. Tu pelito, tu sonrisa y esa carita medio sonsa me tenían distraído. Me alegra haberme animado a pedirte tu Instagram porque mira todo lo que salió de ese primer besito en el cachete. Si en ese momento me hubieran dicho que seis meses después iba a estar haciendo todo esto para ti, no sé si lo habría creído. Qué suerte la mía de haberte conocido, Chinita.",
    "item": "UN PRIMER BESO EN LA MEJILLA",
    "caption": "El día en que todo comenzó.",
    "futurePanel": "07 JUN",
    "futureSubtext": "EL PRIMER BESITO EN EL CACHETE",
    "date": "07/06/2026",
    "song": {
      "file": "music-01.mp3",
      "title": "So High School — Taylor Swift · desde 0:42",
      "start": 42
    }
  },
  {
    "tag": "MEMORIA 02 · PRIMERA PELÍCULA",
    "title": "Nuestra primera película",
    "text": "Fuimos a ver Toy Story 5 y terminamos siendo papás de Miko y Fugi. ¿Quién iba a pensar que de una salida al cine iban a salir nuestros primeros hijos? Hasta Taylor apareció al final de la película, como si faltara algo más para que te gustara ese día. Me encanta que todavía tengamos a los dos y que algo tan simple me siga recordando a ti. Ya quiero que volvamos al cine juntos.",
    "item": "NUESTROS PRIMEROS HIJOS",
    "caption": "Toy Story 5 y el día que Miko y Fugi se volvieron parte de nuestra historia.",
    "photos": [
      {
        "file": "photo-02a",
        "caption": "Nuestra primera película juntos: Toy Story 5."
      },
      {
        "file": "photo-02b",
        "caption": "La sorpresa al final: una canción de Taylor Swift."
      },
      {
        "file": "photo-02c",
        "caption": "Fugi, uno de nuestros primeros hijos."
      },
      {
        "file": "photo-02d",
        "caption": "Miko, completando nuestra primera pequeña familia."
      }
    ],
    "song": {
      "file": "music-02.mp3",
      "title": "I Knew It, I Knew You — Taylor Swift · desde 1:12",
      "start": 72
    }
  },
  {
    "tag": "MEMORIA 03 · BUENAS NOCHES",
    "title": "Dormir contigo",
    "text": "Hay algo que me encanta de quedarme dormido contigo: no tenemos que estar haciendo nada para disfrutar de estar juntos. A veces uno de los dos se queda dormido primero y el otro sigue ahí en la llamada. Me hace feliz abrir los ojos y encontrarte todavía conmigo. Y aunque me encanta tener nuestras llamadas, cuánto daría por poder apagar el celular, abrazarte y despertarme al día siguiente contigo a mi lado.",
    "item": "NUESTRAS BUENAS NOCHES",
    "caption": "Lo último que veo al dormir y lo primero que quiero encontrar al despertar.",
    "preservePhotos": true,
    "photos": [
      {
        "file": "photo-03a",
        "caption": "Dormir contigo, incluso desde lejos."
      },
      {
        "file": "photo-03b",
        "caption": "Despertar y encontrarte todavía en la llamada."
      },
      {
        "file": "photo-03c",
        "caption": "Compartiendo hasta nuestros momentos más tranquilos."
      },
      {
        "file": "photo-03d",
        "caption": "Por ahora una pantalla; algún día, abrazados."
      }
    ],
    "song": {
      "file": "music-03.mp3",
      "title": "Me Gustas Natural — Eladio Carrión ft. Rels B · desde 0:24",
      "start": 24
    }
  },
  {
    "tag": "MEMORIA 04 · SPA A DISTANCIA",
    "title": "Mascarillas juntos",
    "text": "Quién me viera antes y quién me ve ahora, poniéndome mascarillas contigo para que nos veamos cute los dos. Me encanta que contigo puedo hacer todas estas sonseras sin pensar en cómo me veo. Son cosas que parecen pequeñas, pero después estoy trabajando o haciendo cualquier otra cosa y me acuerdo de ellas y me río solo. Me gusta mucho esa parte de nosotros, mi amor.",
    "item": "MOMENTO CUTE DESBLOQUEADO",
    "caption": "Una mascarilla, dos pantallas y otro recuerdo completamente nuestro.",
    "preservePhotos": true,
    "photos": [
      {
        "file": "photo-04a",
        "caption": "Nuestra pequeña sesión de mascarillas a distancia."
      },
      {
        "file": "photo-04b",
        "caption": "Los dos viéndonos cute juntos."
      }
    ],
    "song": {
      "file": "music-04.mp3",
      "title": "Dancing With Our Hands Tied — Taylor Swift · desde 1:27",
      "start": 87
    }
  },
  {
    "tag": "MEMORIA 05 · LAS FLORES",
    "title": "Las primeras flores",
    "text": "Nunca se me van a quitar las ganas de regalarte flores. Esa primera vez tenía tantas ganas de verte con tu ramito que lo único que me faltó fue estar ahí para dártelo yo. Me gusta imaginarte recibiéndolas, viendo cuáles te mandé y buscando dónde ponerlas. Espero que cada vez que las veas te acuerdes de lo mucho que pienso en ti, hasta en los días en que no podemos hablar tanto.",
    "item": "UN RAMO PARA MI PRINCESA",
    "caption": "Las primeras flores que te di y una sonrisa que hizo valer toda la distancia.",
    "preservePhotos": true,
    "photos": [
      {
        "file": "photo-05a",
        "caption": "Tu sonrisa con las primeras flores que te di."
      },
      {
        "file": "photo-05b",
        "caption": "La forma tan bonita en que mirabas cada flor."
      },
      {
        "file": "photo-05c",
        "caption": "El momento en que el ramo llegó hasta ti."
      }
    ],
    "song": {
      "file": "music-05.mp3",
      "title": "Especial — Eladio Carrión · desde 0:11",
      "start": 11
    }
  },
  {
    "tag": "MEMORIA 06 · TUS REGALITOS",
    "title": "Pedacitos de ti",
    "text": "No sabes lo mucho que significó para mí recibir tus regalitos. Pensar en todo el tiempo que te tomaste para escribir, hacer y escoger esas cositas para mí me hizo sentir muy querido. Me encanta tener algo tuyo aquí conmigo, poder mirarlo cuando te extraño y pensar en ti. Quizás se me salió una lagrimita ese día, pero eso queda entre nosotros. Gracias por haberme hecho sentir tan especial, Cafecita.",
    "item": "AMOR EN CADA DETALLE",
    "caption": "No fueron solamente regalos; fueron pedacitos de ti que llegaron hasta mí.",
    "preservePhotos": true,
    "photos": [
      {
        "file": "photo-06a",
        "caption": "Tus regalitos conmigo desde el primer momento."
      },
      {
        "file": "photo-06b",
        "caption": "Cada palabra, beso y detalle hecho pensando en mí."
      },
      {
        "file": "photo-06c",
        "caption": "Una foto tuya que ahora puedo tener cerquita."
      }
    ],
    "song": {
      "file": "music-06.mp3",
      "title": "Sweet Nothing — Taylor Swift · desde 0:42",
      "start": 42
    }
  },
  {
    "tag": "MEMORIA 07 · DINNER DATE",
    "title": "Nuestra dinner date",
    "text": "Por fin tuvimos nuestra dinner date después de tantas ganas de hacerla. Tú toda guapísima y yo acabando con mi camiseta de la U porque tampoco se pierde la costumbre. Me encanta cuando sacamos un ratito para hacer algo distinto juntos, cuando los dos nos preparamos y nos emocionamos por nuestra cita. Ya habrá tiempo para llevarte a cenar de verdad, sentarme a tu costado y seguir intentando convertirte en crema.",
    "item": "CENA PARA DOS A DISTANCIA",
    "caption": "Una cena, un partido de la U y la hincha número uno de mi corazón.",
    "preservePhotos": true,
    "photos": [
      {
        "file": "photo-07a",
        "caption": "Nuestra dinner date con la U acompañándonos."
      },
      {
        "file": "photo-07b",
        "caption": "Cenando juntos como si la distancia no existiera."
      }
    ],
    "song": {
      "file": "music-07.mp3",
      "title": "King of My Heart — Taylor Swift · desde 0:34",
      "start": 34
    }
  },
  {
    "tag": "MEMORIA 08 · LAS FLORES",
    "title": "Las flores que tenía pendientes",
    "date": "Fotos del 09/10/2026",
    "text": "Me quedé con las ganas de regalarte tus flores amarillas cuando no me alcanzaba, así que cuando por fin pude hacerlo me dio muchísima ilusión. Y luego me mandaste estas fotos con tu blusita amarilla y tu sonrisita al lado de los lirios. Me quedé mirándolas un buen rato. No sabes las ganas que tenía de estar ahí para verte recibirlas y darte un besito.",
    "item": "UN RAMITO PARA TI",
    "caption": "Toca una foto para verla completa.",
    "photos": [
      {
        "file": "photo-09a",
        "caption": "Tú con tu blusita amarilla y el ramito detrás."
      },
      {
        "file": "photo-09b",
        "caption": "Tu sonrisita entre los lirios."
      }
    ],
    "preservePhotos": true,
    "song": {
      "file": "music-09.mp3",
      "title": "invisible string — Taylor Swift",
      "start": 0
    }
  },
  {
    "tag": "MEMORIA 09 · THE ERAS TOUR",
    "title": "Tu Taylor y tú",
    "date": "06/10/2026",
    "text": "Me gusta que me enseñes las cosas que te gustan tanto. Esa noche viendo The Eras Tour me encantó poder compartir contigo algo que sé que te hace feliz. Quizás tú estabas pendiente de Taylor y yo un poquito más pendiente de ti, pero igual la pasé bonito. Quiero seguir conociendo las canciones que te sabes de memoria, las que te emocionan y las que te hacen pensar en nosotros.",
    "item": "UNA CITA CON TAYLOR",
    "caption": "Toca una foto para verla completa.",
    "photos": [
      {
        "file": "photo-10a",
        "caption": "The Eras Tour en nuestra llamada."
      }
    ],
    "preservePhotos": true,
    "song": {
      "file": "music-10.mp3",
      "title": "Enchanted (Taylor’s Version) — Taylor Swift",
      "start": 0,
      "continuousGroup": "chapter-10"
    }
  },
  {
    "tag": "MEMORIA 10 · NUESTRAS CARITAS",
    "title": "Nuestra cabina de fotos",
    "date": "22/11/2026",
    "text": "Mira nuestras caritas a las dos de la mañana. Intentando hacer un corazoncito entre dos pantallas y después haciendo puras sonseras. Me encantan las fotos bonitas que tenemos, pero también estas en las que salimos haciendo el ridículo porque así somos nosotros cuando estamos cómodos. Quiero seguir llenando mi galería de fotos tuyas y de nuestras caras de sonsos.",
    "item": "UN CORAZÓN ENTRE DOS",
    "caption": "Toca una foto para verla completa.",
    "photos": [
      {
        "file": "photo-11a",
        "caption": "El corazoncito que armamos entre los dos."
      },
      {
        "file": "photo-11b",
        "caption": "Las caras que hicimos de madrugada."
      },
      {
        "file": "photo-11c",
        "caption": "Mascarillas, lentes y un besito."
      }
    ],
    "preservePhotos": true,
    "song": {
      "file": "music-10.mp3",
      "title": "Enchanted (Taylor’s Version) — Taylor Swift",
      "start": 0,
      "continuousGroup": "chapter-10"
    }
  },
  {
    "tag": "MEMORIA 11 · BULDAK",
    "title": "Nuestro primer Buldak juntos",
    "date": "10/10/2026",
    "text": "Me acuerdo de nuestros bowls de Buldak y de mí bien orgulloso de mis huevitos como si fuera chef. Me gusta que hasta prepararnos algo de comer sea una excusa para pasar tiempo juntos. La próxima vez quiero hacer Buldak a tu lado y que probemos el del otro. Obviamente voy a decir que el mío quedó más rico aunque no sea verdad.",
    "item": "DOS PLATOS DE BULDAK",
    "caption": "Toca una foto para verla completa.",
    "photos": [
      {
        "file": "photo-12a",
        "caption": "Nuestro primer Buldak juntos, cada uno con su platito."
      },
      {
        "file": "photo-12b",
        "caption": "Yo bien orgulloso de mi bowl, con besito incluido."
      }
    ],
    "preservePhotos": true,
    "song": {
      "file": "music-10.mp3",
      "title": "Enchanted (Taylor’s Version) — Taylor Swift",
      "start": 0,
      "continuousGroup": "chapter-10"
    }
  },
  {
    "tag": "MEMORIA 12 · BUENAS NOCHES",
    "title": "Dormiditos en llamada",
    "text": "Una de mis cosas favoritas es verte toda dormidita abrazando tu almohada. A veces ni siquiera te das cuenta de que te estoy mirando con una sonrisa o mandándote un besito. Me da ternura que me tengas tanta confianza para quedarte dormida conmigo. Ya quiero poder acomodarte la frazadita y darte tu beso de buenas noches sin tener que hacerlo por una pantalla.",
    "item": "UN BESITO DE BUENAS NOCHES",
    "caption": "Toca una foto para verla completa.",
    "photos": [
      {
        "file": "photo-13a",
        "caption": "Cuando el sueño me ganó a mí."
      },
      {
        "file": "photo-13b",
        "caption": "Tú dormidita y yo mandándote un besito."
      }
    ],
    "preservePhotos": true,
    "song": {
      "file": "music-11.mp3",
      "title": "cómo dormiste? — Rels B",
      "start": 0
    }
  },
  {
    "tag": "MEMORIA 13 · SALCHIPAPAS Y NUGGETS",
    "title": "Salchipapas y nuggets",
    "text": "El 22 hicimos salchipapas y el 28 terminamos comiendo nuggets con un M + K escrito en mayonesa. Si alguien viera esa foto sin contexto no entendería nada, pero tú y yo sabemos que la mayonesa es cosa seria. Me encanta que tengamos estas sonseras que son tan nuestras. Hasta un nugget termina siendo una manera de decirte que te quiero.",
    "item": "M + K CON MAYONESA",
    "caption": "Toca una foto para verla completa.",
    "photos": [
      {
        "file": "photo-14a",
        "caption": "Nuestras salchipapas."
      },
      {
        "file": "photo-14b",
        "caption": "Un nugget firmado con mayonesa."
      }
    ],
    "preservePhotos": true,
    "song": {
      "file": "music-12.mp3",
      "title": "Lover — Taylor Swift",
      "start": 0,
      "continuousGroup": "chapter-12"
    },
    "date": "22/10/2026 y 28/10/2026"
  },
  {
    "tag": "MEMORIA 14 · UN BESITO PARA TI",
    "title": "Un besito para ti",
    "text": "Me salen los besitos solitos cuando te veo con esa sonrisita. A veces te estoy escuchando hablar y me dan unas ganas terribles de abrazarte y llenarte la carita de besos. Mientras tanto me toca mandártelos por la pantalla y esperar a que llegue el día de darte todos los que te debo. Te extraño mucho, Chinita.",
    "item": "UN BESO DE CADA LADO",
    "caption": "Toca una foto para verla completa.",
    "photos": [
      {
        "file": "photo-15a",
        "caption": "Tú sonriendo y yo mandándote un beso."
      }
    ],
    "preservePhotos": true,
    "song": {
      "file": "music-12.mp3",
      "title": "Lover — Taylor Swift",
      "start": 0,
      "continuousGroup": "chapter-12"
    }
  },
  {
    "tag": "MEMORIA 15 · CINNAMOROLL, NUESTRO HIJO",
    "title": "Cinnamoroll, nuestro hijo",
    "text": "El 2 de noviembre nuestra pequeña familia creció. Apenas tuve a Cinnamoroll con su coronita quería enseñártelo porque sabía que no era solamente mío, era nuestro hijo. Ya me imagino a Miko, Fugi y Cinnamoroll juntos cuando por fin podamos tener todas nuestras cositas en un mismo lugar. Obvio que a ninguno le van a faltar sus besitos.",
    "item": "UN HIJITO CON CORONA",
    "caption": "Toca una foto para verla completa.",
    "photos": [
      {
        "file": "photo-16a",
        "caption": "Cinnamoroll con su coronita y un beso de papá."
      }
    ],
    "preservePhotos": true,
    "song": {
      "file": "music-12.mp3",
      "title": "Lover — Taylor Swift",
      "start": 0,
      "continuousGroup": "chapter-12"
    },
    "date": "02/11/2026"
  },
  {
    "tag": "MEMORIA 16 · UN CORAZÓN DE BÍCEPS",
    "title": "Un corazón de bíceps",
    "text": "Hasta cuando estoy en el gym termino pensando en ti. Me salió ese corazoncito con el bíceps y obviamente tenía que enseñártelo. Me da risa la pose, pero me gusta encontrar cualquier excusa para hacerte saber que me acordé de ti. Y cuando estés conmigo vas a tener que conformarte con que te abrace a cada rato.",
    "item": "UN CORAZÓN PARA MI CHINITA",
    "caption": "Toca una foto para verla completa.",
    "photos": [
      {
        "file": "photo-17a",
        "caption": "Mi mejor intento de hacerte un corazón con el bíceps."
      }
    ],
    "preservePhotos": true,
    "song": {
      "file": "music-13.mp3",
      "title": "100 Conmigo — Eladio Carrión",
      "start": 0,
      "continuousGroup": "chapter-13"
    },
    "date": "11/11/2026"
  },
  {
    "tag": "MEMORIA 17 · UNA CITA PARA EL POSTRE",
    "title": "Una cita para el postre",
    "text": "Me acuerdo de tu carita con la cucharita y tu tarta de frambuesa. Me dio tanta ternura verte disfrutando tu postrecito. Me encanta que podamos salir por algo rico aunque cada uno esté en un lugar distinto. Cuando nos toque ir juntos, quiero que me dejes probar el tuyo, aunque después termines comiéndote la mitad del mío.",
    "item": "UNA CUCHARADITA MÁS",
    "caption": "Toca una foto para verla completa.",
    "photos": [
      {
        "file": "photo-18a",
        "caption": "El postre con frambuesas."
      },
      {
        "file": "photo-18b",
        "caption": "Tu carita antes de probarlo."
      }
    ],
    "preservePhotos": true,
    "song": {
      "file": "music-13.mp3",
      "title": "100 Conmigo — Eladio Carrión",
      "start": 0,
      "continuousGroup": "chapter-13"
    },
    "date": "12/11/2026"
  },
  {
    "tag": "MEMORIA 18 · TU TALLARÍN SALTADO Y MI RAMEN",
    "title": "Tu tallarín saltado y mi ramen",
    "text": "Tú con tu tallarín saltado y yo con mi ramen, los dos enseñándonos lo que habíamos cocinado. Me encanta cuando me cuentas cómo estás preparando algo y yo ando inventando qué echarle a lo mío. Algún día quiero que cocinar juntos sea parte de nuestra rutina, molestarnos en la cocina, probar lo que hace el otro y terminar comiendo en la misma mesa.",
    "item": "DOS COCINAS, UNA CITA",
    "caption": "Toca una foto para verla completa.",
    "photos": [
      {
        "file": "photo-19a",
        "caption": "Tu tallarín saltado y mi ramen en el cuadrito."
      }
    ],
    "preservePhotos": true,
    "song": {
      "file": "music-13.mp3",
      "title": "100 Conmigo — Eladio Carrión",
      "start": 0,
      "continuousGroup": "chapter-13"
    },
    "date": "18/11/2026"
  },
  {
    "tag": "MEMORIA 19 · OTRO RAMITO PARA MI AMOR",
    "title": "Otro ramito para mi amor",
    "text": "El 21 de noviembre quería regalarte flores porque sí, sin esperar a que fuera una fecha especial. Me gusta poder sorprenderte con algo que sé que te va a gustar. Y luego veo tus fotos, una con tu sonrisita y la otra sacando la lengua, y me dan todavía más ganas de seguir haciéndolo. Qué linda eres, amor.",
    "item": "LIRIOS Y GERBERAS PARA TI",
    "caption": "Toca una foto para verla completa.",
    "photos": [
      {
        "file": "photo-20a",
        "caption": "Tú en la puerta con el ramo."
      },
      {
        "file": "photo-20b",
        "caption": "La otra carita que guardé de ese día."
      }
    ],
    "preservePhotos": true,
    "song": {
      "file": "music-14.mp3",
      "title": "YOKO — Álvaro Díaz",
      "start": 0,
      "continuousGroup": "chapter-14"
    },
    "date": "21/11/2026"
  },
  {
    "tag": "MEMORIA 20 · POPEYES",
    "title": "Popeyes juntitos",
    "text": "Nuestra cita de Popeyes del 30 de noviembre. Mira tus estrellitas y ese pollito lleno de salsa. Me encanta que hasta salir a comer pollo termine siendo otro plan nuestro. Ya quiero sentarme a tu costado, pedir salsita extra para los dos y discutir por quién se comió la última papita.",
    "item": "SALSITA EXTRA PARA DOS",
    "caption": "El día que comimos Popeyes juntos.",
    "photos": [
      {
        "file": "photo-21a",
        "caption": "Mi chinita con sus estrellitas y su pollito."
      }
    ],
    "preservePhotos": true,
    "song": {
      "file": "music-14.mp3",
      "title": "YOKO — Álvaro Díaz",
      "start": 0,
      "continuousGroup": "chapter-14"
    },
    "date": "30/11/2026"
  },
  {
    "tag": "MEMORIA 21 · UN BESITO",
    "title": "Se te cayó el celular",
    "text": "No quiero que perdamos nuestras pequeñas costumbres, ni siquiera la de mandarnos un besito cuando se nos cae el celular. A veces se nos olvida a uno de los dos, pero me sigue haciendo ilusión cada vez que lo hacemos. Son esos detallitos los que extraño cuando no estamos en llamada. Y sí, si se te cayó el celular mientras leías esto, me debes un besito.",
    "item": "UN BESO PENDIENTE",
    "caption": "Se acepta el pago la próxima vez que te vea.",
    "futurePanel": "MUAA",
    "futureSubtext": "¿Y MI BESITO?",
    "song": {
      "file": "music-14.mp3",
      "title": "YOKO — Álvaro Díaz",
      "start": 0,
      "continuousGroup": "chapter-14"
    }
  },
  {
    "tag": "MEMORIA 22 · OMAR COURTZ",
    "title": "Compartiendo nuestra música",
    "text": "Me hace mucha ilusión pensar que te empecé a enseñar la música que escucho y terminaste yendo a ver a Omar Courtz. Cuando vi tus fotos, toda preciosa y arregladita para el concierto, me dieron unas ganas de presumirte. Por eso tenía que poner Goddess y nuestro gatito buzo. Me encanta compartir contigo lo que me gusta y que tú también me enseñes lo tuyo. Quiero ir a un concierto contigo algún día.",
    "item": "EL GATITO BUZO",
    "caption": "Antes del concierto de Omar Courtz.",
    "photos": [
      {
        "file": "photo-23a",
        "caption": "Mi chinita lista para ver a Omar Courtz."
      }
    ],
    "preservePhotos": true,
    "song": {
      "file": "music-15.mp3",
      "title": "G O D D E S S — Omar Courtz",
      "start": 0
    }
  },
  {
    "tag": "MEMORIA 23 · CINCO MINUTITOS MÁS",
    "title": "¿Y nuestra película?",
    "text": "Teníamos pendiente una película y acabamos haciendo pillow talk. Me encanta cuando nos quedamos hablando de cualquier cosa y terminamos contándonos cosas que ni pensábamos mencionar. Extraño esos ratitos en los que podemos hacer nuestros planes sin estar pendientes de la hora. Quiero que sigamos encontrando tiempo para nosotros, para nuestras películas y para hablar de todo un poquito.",
    "item": "UNA PELI PENDIENTE",
    "caption": "Mi parte favorita fue escucharte.",
    "futurePanel": "EN PAUSA",
    "futureSubtext": "LA PELI PUEDE ESPERAR",
    "song": {
      "file": "music-16.mp3",
      "title": "The Archer — Taylor Swift",
      "start": 0
    }
  },
  {
    "tag": "MEMORIA 24 · MEDIO AÑO",
    "title": "Nuestro 7 de diciembre",
    "text": "Hoy es 7 de diciembre y ya pasaron seis meses desde el día en que te conocí. Desde junio, el 7 de cada mes tiene un significado distinto para mí. Este mes quería guardar algo más que una fecha: todo lo que hemos vivido, lo mucho que me importas y las ganas que tengo de seguir creando recuerdos contigo. También quiero celebrarte por haber terminado tu semestre y por todo lo que estás haciendo para convertirte en la mercadóloga que quieres ser. Estoy muy orgulloso de ti, mi amor. Ya quiero que llegue el próximo 7 y, algún día, que nos toque celebrarlo abrazaditos en Lima. Te amo más que ayer y mucho menos que mañana.",
    "item": "SEIS MESES DE RECUERDOS",
    "caption": "Cada 7 de mes tiene algo de nosotros.",
    "futurePanel": "07 DIC",
    "futureSubtext": "SEIS MESES DESDE QUE NOS CONOCIMOS",
    "song": {
      "file": "music-17.mp3",
      "title": "Daylight — Taylor Swift",
      "start": 0,
      "continuousGroup": "chapter-17"
    },
    "date": "07/12/2026"
  }
];

const supportedExtensions = ["jpg", "jpeg", "png", "webp"];
const titleScreen = document.querySelector("#titleScreen");
const memoryScreen = document.querySelector("#memoryScreen");
const endingScreen = document.querySelector("#endingScreen");
const startButton = document.querySelector("#startButton");
const previousButton = document.querySelector("#previousButton");
const nextButton = document.querySelector("#nextButton");
const replayButton = document.querySelector("#replayButton");
const saveButton = document.querySelector("#saveButton");
const soundButton = document.querySelector("#soundButton");
const saveMessage = document.querySelector("#saveMessage");
const heartCount = document.querySelector("#heartCount");
const levelLabel = document.querySelector("#levelLabel");
const progressDots = document.querySelector("#progressDots");
const memoryCard = document.querySelector("#memoryCard");
const memoryTag = document.querySelector("#memoryTag");
const memoryTitle = document.querySelector("#memoryTitle");
const memoryText = document.querySelector("#memoryText");
const itemName = document.querySelector("#itemName");
const photoCaption = document.querySelector("#photoCaption");
const memoryDate = document.querySelector("#memoryDate");
const musicNow = document.querySelector("#musicNow");
const musicTitle = document.querySelector("#musicTitle");
const pageMusic = document.querySelector("#pageMusic");
const photoGallery = document.querySelector("#photoGallery");
const photoDialog = document.querySelector("#photoDialog");
const dialogImage = document.querySelector("#dialogImage");
const dialogCaption = document.querySelector("#dialogCaption");
const dialogClose = document.querySelector("#dialogClose");
const heartBurst = document.querySelector("#heartBurst");
const screenAnnouncement = document.querySelector("#screenAnnouncement");

let currentMemory = 0;
let imageRequestId = 0;
let soundEnabled = true;
let playbackNeedsRetry = false;
let audioContext = null;
let musicRequestId = 0;
const collectedMemories = new Set();

function showScreen(screen) {
  [titleScreen, memoryScreen, endingScreen].forEach((candidate) => {
    const active = candidate === screen;
    candidate.hidden = !active;
    candidate.classList.toggle("is-active", active);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function buildProgressDots() {
  const fragment = document.createDocumentFragment();

  memories.forEach((memory, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "progress-dot";
    button.setAttribute("aria-label", `Ir al recuerdo ${index + 1}: ${memory.title}`);
    button.addEventListener("click", () => {
      if (index === currentMemory) return;
      currentMemory = index;
      playTone("move");
      renderMemory();
    });
    fragment.appendChild(button);
  });

  progressDots.appendChild(fragment);
}

function updateProgress() {
  [...progressDots.children].forEach((dot, index) => {
    dot.classList.toggle("is-current", index === currentMemory);
    dot.classList.toggle("is-seen", collectedMemories.has(index));
    if (index === currentMemory) {
      dot.setAttribute("aria-current", "step");
    } else {
      dot.removeAttribute("aria-current");
    }
  });
  heartCount.textContent = String(collectedMemories.size);
}

function renderMemory() {
  const memory = memories[currentMemory];
  collectedMemories.add(currentMemory);
  levelLabel.textContent = `MEMORIA ${String(currentMemory + 1).padStart(2, "0")} / ${String(memories.length).padStart(2, "0")}`;
  memoryTag.textContent = memory.tag;
  memoryTitle.textContent = memory.title;
  memoryText.textContent = memory.text;
  itemName.textContent = memory.item;
  photoCaption.textContent = memory.caption;
  memoryDate.textContent = memory.date || "";
  memoryDate.hidden = !memory.date;
  musicTitle.textContent = memory.song?.title || "";
  musicNow.hidden = !memory.song;
  previousButton.disabled = currentMemory === 0;
  nextButton.innerHTML = currentMemory === memories.length - 1
    ? 'LEER MENSAJE <span aria-hidden="true">♥</span>'
    : 'SIGUIENTE <span aria-hidden="true">▶</span>';

  memoryCard.classList.remove("is-changing");
  void memoryCard.offsetWidth;
  memoryCard.classList.add("is-changing");

  updateProgress();
  loadPhotos(memory);
  playMemoryMusic(memory);
  screenAnnouncement.textContent = `Recuerdo ${currentMemory + 1} de ${memories.length}: ${memory.title}`;
}

function playMemoryMusic(memory) {
  const requestId = ++musicRequestId;

  if (!soundEnabled || !memory.song) {
    pageMusic.pause();
    return;
  }

  const source = `assets/music/${memory.song.file}?v=20261207-fix2`;
  pageMusic.loop = memory.song.file === "music-17.mp3";
  const continuesCurrentSong = Boolean(
    memory.song.continuousGroup
      && pageMusic.dataset.file === memory.song.file
      && pageMusic.dataset.continuousGroup === memory.song.continuousGroup
      && !pageMusic.ended,
  );

  if (pageMusic.dataset.file !== memory.song.file) {
    pageMusic.pause();
    pageMusic.src = source;
    pageMusic.dataset.file = memory.song.file;
    pageMusic.dataset.continuousGroup = memory.song.continuousGroup || "";
    pageMusic.load();
  }

  const setStartingPoint = () => {
    if (requestId !== musicRequestId || continuesCurrentSong) return;
    try {
      pageMusic.currentTime = memory.song.start || 0;
    } catch (error) {
      // The browser will set the time as soon as the song metadata is ready.
    }
  };

  if (pageMusic.readyState >= 1) {
    setStartingPoint();
  } else {
    pageMusic.addEventListener("loadedmetadata", setStartingPoint, { once: true });
  }

  const playPromise = pageMusic.play();
  if (playPromise) {
    playPromise.then(() => {
      if (requestId !== musicRequestId) return;
      playbackNeedsRetry = false;
      soundButton.textContent = "MÚSICA: ON";
      soundButton.setAttribute("aria-pressed", "true");
    }).catch(() => {
      if (requestId !== musicRequestId) return;
      soundButton.textContent = "TOCA PARA ACTIVAR MÚSICA";
      soundButton.setAttribute("aria-pressed", "false");
      playbackNeedsRetry = true;
    });
  }
}

function loadPhotos(memory) {
  const requestId = ++imageRequestId;

  if (memory.futurePanel) {
    photoGallery.replaceChildren();
    photoGallery.dataset.photoCount = "0";
    photoGallery.classList.remove("is-collage", "preserve-photos");
    photoGallery.classList.add("is-future");

    const panel = document.createElement("div");
    const label = document.createElement("strong");
    const subtext = document.createElement("span");
    panel.className = "coming-soon-frame";
    label.textContent = memory.futurePanel;
    subtext.textContent = memory.futureSubtext;
    panel.append(label, subtext);
    photoGallery.appendChild(panel);
    return;
  }

  const photos = memory.photos || [{ file: memory.file, caption: memory.caption }];
  photoGallery.replaceChildren();
  photoGallery.dataset.photoCount = String(photos.length);
  photoGallery.classList.remove("is-future");
  photoGallery.classList.toggle("is-collage", photos.length > 1);
  photoGallery.classList.toggle("preserve-photos", Boolean(memory.preservePhotos));

  photos.forEach((photo) => {
    const button = document.createElement("button");
    const image = document.createElement("img");
    const fallback = document.createElement("span");
    const fallbackIcon = document.createElement("span");
    const fallbackText = document.createElement("strong");
    const filename = document.createElement("code");
    const zoomLabel = document.createElement("span");

    button.type = "button";
    button.className = "photo-frame";
    button.disabled = true;
    button.setAttribute("aria-label", `Foto pendiente: ${photo.file}.jpg`);

    image.hidden = true;
    image.alt = photo.caption;

    fallback.className = "photo-fallback";
    fallbackIcon.className = "fallback-icon";
    fallbackIcon.setAttribute("aria-hidden", "true");
    fallbackIcon.textContent = "▣";
    fallbackText.textContent = "COLOCA TU FOTO AQUÍ";
    filename.textContent = `${photo.file}.jpg`;
    fallback.append(fallbackIcon, fallbackText, filename);

    zoomLabel.className = "zoom-label";
    zoomLabel.textContent = "TOCA PARA AMPLIAR";
    button.append(image, fallback, zoomLabel);
    photoGallery.appendChild(button);

    let extensionIndex = 0;
    const tryNextExtension = () => {
      if (requestId !== imageRequestId || extensionIndex >= supportedExtensions.length) return;

      const extension = supportedExtensions[extensionIndex++];
      const source = `assets/photos/${photo.file}.${extension}`;
      const candidate = new Image();

      candidate.onload = () => {
        if (requestId !== imageRequestId) return;
        image.src = source;
        image.hidden = false;
        fallback.hidden = true;
        button.disabled = false;
        button.setAttribute("aria-label", `Ampliar: ${photo.caption}`);
        button.addEventListener("click", () => {
          dialogImage.src = source;
          dialogImage.alt = photo.caption;
          dialogCaption.textContent = photo.caption;
          photoDialog.showModal();
        });
      };

      candidate.onerror = tryNextExtension;
      candidate.src = source;
    };

    tryNextExtension();
  });
}

function goToMemory(index) {
  if (index < 0 || index >= memories.length) return;
  currentMemory = index;
  playTone("move");
  renderMemory();
}

function openEnding() {
  // Keep Daylight playing into the anniversary letter.
  if (soundEnabled) playMemoryMusic(memories[memories.length - 1]);
  playTone("complete");
  showScreen(endingScreen);
  heartCount.textContent = String(collectedMemories.size);
  screenAnnouncement.textContent = "Final desbloqueado. Mensaje para Kiomi.";
  createHeartBurst(18);
  window.setTimeout(() => document.querySelector("#endingTitle").focus?.(), 0);
}

function createHeartBurst(amount = 12) {
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < amount; index += 1) {
    const heart = document.createElement("span");
    heart.className = "burst-heart";
    heart.textContent = index % 4 === 0 ? "✦" : "♥";
    heart.style.left = `${5 + Math.random() * 90}%`;
    heart.style.animationDelay = `${Math.random() * 0.45}s`;
    heart.style.animationDuration = `${1.35 + Math.random() * 0.8}s`;
    fragment.appendChild(heart);
  }

  heartBurst.appendChild(fragment);
  window.setTimeout(() => heartBurst.replaceChildren(), 2700);
}

function playTone(type = "move") {
  if (!soundEnabled) return;

  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const now = audioContext.currentTime;
    const notes = type === "complete" ? [523.25, 659.25, 783.99] : [392];

    notes.forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const start = now + index * 0.09;
      oscillator.type = "square";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.045, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.08);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.085);
    });
  } catch (error) {
    // Navigation sound effects must not disable the actual music.
  }
}

function startAt(index) {
  collectedMemories.clear();
  currentMemory = index;
  showScreen(memoryScreen);
  renderMemory();
  playTone("move");
}

startButton.addEventListener("click", () => startAt(0));
document.querySelector("#continueButton").addEventListener("click", () => startAt(7));

previousButton.addEventListener("click", () => goToMemory(currentMemory - 1));

nextButton.addEventListener("click", () => {
  if (currentMemory === memories.length - 1) {
    openEnding();
  } else {
    goToMemory(currentMemory + 1);
  }
});

replayButton.addEventListener("click", () => {
  currentMemory = 0;
  saveMessage.textContent = "";
  showScreen(memoryScreen);
  renderMemory();
  playTone("move");
});

saveButton.addEventListener("click", () => {
  playTone("complete");
  saveMessage.textContent = "PARTIDA GUARDADA: CONTINUARÁ EN EL PRÓXIMO RECUERDO…";
  createHeartBurst(24);
  saveButton.textContent = "PARTIDA GUARDADA ✓";
  saveButton.disabled = true;
});

soundButton.addEventListener("click", () => {
  soundEnabled = playbackNeedsRetry || !soundEnabled;
  playbackNeedsRetry = false;
  soundButton.textContent = `MÚSICA: ${soundEnabled ? "ON" : "OFF"}`;
  soundButton.setAttribute("aria-pressed", String(soundEnabled));
  if (soundEnabled && (!memoryScreen.hidden || !endingScreen.hidden)) {
    playMemoryMusic(memories[endingScreen.hidden ? currentMemory : memories.length - 1]);
  } else {
    musicRequestId += 1;
    pageMusic.pause();
  }
});

dialogClose.addEventListener("click", () => photoDialog.close());

photoDialog.addEventListener("click", (event) => {
  if (event.target === photoDialog) photoDialog.close();
});

document.addEventListener("keydown", (event) => {
  if (memoryScreen.hidden || photoDialog.open) return;
  if (event.key === "ArrowRight") {
    event.preventDefault();
    currentMemory === memories.length - 1 ? openEnding() : goToMemory(currentMemory + 1);
  }
  if (event.key === "ArrowLeft" && currentMemory > 0) {
    event.preventDefault();
    goToMemory(currentMemory - 1);
  }
});

let touchStartX = 0;
let touchStartY = 0;

memoryScreen.addEventListener(
  "touchstart",
  (event) => {
    touchStartX = event.changedTouches[0].clientX;
    touchStartY = event.changedTouches[0].clientY;
  },
  { passive: true },
);

memoryScreen.addEventListener(
  "touchend",
  (event) => {
    const deltaX = event.changedTouches[0].clientX - touchStartX;
    const deltaY = event.changedTouches[0].clientY - touchStartY;
    if (Math.abs(deltaX) < 65 || Math.abs(deltaX) < Math.abs(deltaY) * 1.3) return;

    if (deltaX < 0) {
      currentMemory === memories.length - 1 ? openEnding() : goToMemory(currentMemory + 1);
    } else if (currentMemory > 0) {
      goToMemory(currentMemory - 1);
    }
  },
  { passive: true },
);

pageMusic.volume = 0.55;
pageMusic.src = "assets/music/music-01.mp3?v=20261207-fix2";
pageMusic.dataset.file = "music-01.mp3";
pageMusic.load();
buildProgressDots();
