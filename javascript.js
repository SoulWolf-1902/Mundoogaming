// ============================================================================
// MUNDO GAMING 3077 - BASE DE DATOS DE 100 JUEGOS + LÓGICA DE TIENDA CYBERPUNK
// ============================================================================

// Utilidad para generar ilustraciones SVG personalizadas de alta nitidez (sin enlaces rotos)
// Cada juego recibe su portada temática única con su título, género y estética cyberpunk
function generateGameArtwork(id, title, genre, c1, c2) {
    const safeTitle = title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const safeGenre = genre.toUpperCase();
    const code = String(id).padStart(3, '0');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
        <defs>
            <linearGradient id="bg${id}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#070812"/>
                <stop offset="50%" stop-color="${c1}"/>
                <stop offset="100%" stop-color="${c2}"/>
            </linearGradient>
            <pattern id="grid${id}" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
            </pattern>
        </defs>
        <rect width="600" height="360" fill="url(#bg${id})"/>
        <rect width="600" height="360" fill="url(#grid${id})"/>
        <polygon points="0,260 600,190 600,360 0,360" fill="rgba(5,7,15,0.82)"/>
        <polygon points="440,0 600,0 600,140" fill="rgba(252,238,10,0.18)"/>
        <circle cx="490" cy="110" r="68" fill="none" stroke="#00f3ff" stroke-width="2" stroke-dasharray="14 6"/>
        <circle cx="490" cy="110" r="46" fill="rgba(0,243,255,0.12)" stroke="#ff007f" stroke-width="2"/>
        <text x="490" y="116" text-anchor="middle" fill="#fcee0a" font-family="monospace" font-size="20" font-weight="bold">#${code}</text>
        <rect x="28" y="32" width="170" height="26" fill="#07080f" stroke="#00f3ff" stroke-width="1.5"/>
        <text x="113" y="50" text-anchor="middle" fill="#00f3ff" font-family="sans-serif" font-size="13" font-weight="bold">${safeGenre}</text>
        <text x="28" y="255" fill="#ffffff" font-family="sans-serif" font-size="25" font-weight="900">${safeTitle.slice(0, 28)}</text>
        <text x="28" y="285" fill="#fcee0a" font-family="sans-serif" font-size="21" font-weight="800">${safeTitle.length > 28 ? safeTitle.slice(28, 56) : ''}</text>
        <line x1="28" y1="308" x2="340" y2="308" stroke="#ff007f" stroke-width="3"/>
        <text x="28" y="334" fill="#cbd5e1" font-family="monospace" font-size="13">MUNDO GAMING 3077 // EDICIÓN DIGITAL</text>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

// Paleta por género para que cada categoría tenga identidad visual propia
const GENRE_COLORS = {
    "Acción": ["#3b0764", "#be123c"],
    "Aventura": ["#064e3b", "#0284c7"],
    "Fantasía": ["#311042", "#6d28d9"],
    "Soulslike": ["#1f1218", "#991b1b"],
    "Metroidvania": ["#0f172a", "#0d9488"],
    "Mundo Abierto": ["#1e3a8a", "#0369a1"],
    "Carreras": ["#7c2d12", "#ca8a04"],
    "Anime": ["#831843", "#4f46e5"],
    "Terror": ["#18181b", "#7f1d1d"],
    "Tercera Persona": ["#1e293b", "#2563eb"],
    "Lucha": ["#701a75", "#e11d48"]
};

// Catálogo maestro de 100 videojuegos reales y variados en COP
const RAW_GAMES = [
    // ACCIÓN (1 - 10)
    { id: 1, title: "Cyberpunk 2077: Phantom Liberty", genre: "Acción", platforms: ["PC", "PS5", "Xbox"], price: 149900, discount: 35, desc: "RPG de acción futurista en Night City. Encarna a V como mercenario cibernético en una trama de espionaje y alta tecnología." },
    { id: 2, title: "DOOM Eternal", genre: "Acción", platforms: ["PC", "PS5", "Xbox"], price: 89900, discount: 50, desc: "Conviértete en el Slayer y desata una furia imparable contra legiones demoníacas con combate frenético en primera persona." },
    { id: 3, title: "Devil May Cry 5 Special Edition", genre: "Acción", platforms: ["PC", "PS5", "Xbox"], price: 109900, discount: 40, desc: "Acción estilizada al límite con Dante, Nero y Vergil enfrentando la invasión demoníaca en Red Grave City." },
    { id: 4, title: "Helldivers 2", genre: "Acción", platforms: ["PC", "PS5"], price: 159900, discount: 0, desc: "Shooter cooperativo táctico en tercera persona donde luchas por la libertad de la Supertierra contra hordas alienígenas." },
    { id: 5, title: "Titanfall 2 Ultimate Edition", genre: "Acción", platforms: ["PC", "PS5", "Xbox"], price: 59900, discount: 60, desc: "Combate ágil de pilotos con parkour y titanes mecánicos gigantes en una de las mejores campañas de ciencia ficción." },
    { id: 6, title: "Ghostrunner 2", genre: "Acción", platforms: ["PC", "PS5", "Xbox"], price: 119900, discount: 30, desc: "Acción cyberpunk slasher en primera persona a velocidad vertiginosa con katana monomolecular y persecuciones en moto." },
    { id: 7, title: "Armored Core VI: Fires of Rubicon", genre: "Acción", platforms: ["PC", "PS5", "Xbox"], price: 189900, discount: 25, desc: "Pilota y personaliza mechas de combate pesados en batallas tridimensionales de alta intensidad creadas por FromSoftware." },
    { id: 8, title: "Call of Duty: Black Ops 6", genre: "Acción", platforms: ["PC", "PS5", "Xbox"], price: 269900, discount: 15, desc: "Thriller de acción bélica y espionaje con campaña cinematográfica, multijugador táctico y modo Zombis por rondas." },
    { id: 9, title: "Hi-Fi RUSH", genre: "Acción", platforms: ["PC", "PS5", "Xbox"], price: 94900, discount: 35, desc: "Acción rítmica vibrante donde cada golpe, esquive y combo sincroniza al compás de una banda sonora rockera." },
    { id: 10, title: "Space Marine 2", genre: "Acción", platforms: ["PC", "PS5", "Xbox"], price: 219900, discount: 20, desc: "Encarna a un Marine Espacial sobrehumano y aniquila enjambres tiránidos con armas devastadoras y combate brutal." },

    // AVENTURA (11 - 19)
    { id: 11, title: "God of War Ragnarök", genre: "Aventura", platforms: ["PC", "PS5"], price: 229900, discount: 25, desc: "Kratos y Atreus recorren los Nueve Reinos nórdicos enfrentando dioses y monstruos antes del fin del mundo." },
    { id: 12, title: "Uncharted: Colección Legado de los Ladrones", genre: "Aventura", platforms: ["PC", "PS5"], price: 139900, discount: 45, desc: "Acompaña a Nathan Drake y Chloe Frazer en expediciones llenas de tesoros perdidos, acertijos y tiroteos." },
    { id: 13, title: "A Plague Tale: Requiem", genre: "Aventura", platforms: ["PC", "PS5", "Xbox"], price: 129900, discount: 40, desc: "Amicia y Hugo emprenden un viaje desesperado hacia el sur buscando una cura en una Europa devastada." },
    { id: 14, title: "Star Wars Jedi: Survivor", genre: "Aventura", platforms: ["PC", "PS5", "Xbox"], price: 179900, discount: 35, desc: "Cal Kestis continúa su lucha contra el Imperio Galáctico dominando nuevas posturas de sable de luz y poderes de la Fuerza." },
    { id: 15, title: "Tomb Raider: Definitive Survivor Trilogy", genre: "Aventura", platforms: ["PC", "PS5", "Xbox"], price: 99900, discount: 55, desc: "La trilogía completa del origen de Lara Croft explorando tumbas mortales y sobreviviendo en entornos hostiles." },
    { id: 16, title: "It Takes Two", genre: "Aventura", platforms: ["PC", "PS5", "Xbox"], price: 114900, discount: 50, desc: "Aventura cooperativa creativa donde dos personajes convertidos en muñecos deben superar desafíos ingeniosos." },
    { id: 17, title: "Stray", genre: "Aventura", platforms: ["PC", "PS5", "Xbox"], price: 84900, discount: 30, desc: "Explora una ciudad ciberpunk decadente habitada por robots desde la perspectiva de un gato callejero." },
    { id: 18, title: "Kena: Bridge of Spirits", genre: "Aventura", platforms: ["PC", "PS5", "Xbox"], price: 95900, discount: 40, desc: "Como guía espiritual, reúne pequeños espíritus llamados Rot para purificar un bosque sagrado corrupto." },
    { id: 19, title: "Indiana Jones y el Gran Círculo", genre: "Aventura", platforms: ["PC", "PS5", "Xbox"], price: 249900, discount: 15, desc: "Vive una aventura arqueológica en primera persona resolviendo misterios ancestrales alrededor del planeta." },

    // FANTASÍA (20 - 28)
    { id: 20, title: "Baldur's Gate 3", genre: "Fantasía", platforms: ["PC", "PS5", "Xbox"], price: 219900, discount: 20, desc: "RPG épico basado en Dungeons & Dragons con libertad absoluta de decisiones, combate táctico y narrativa profunda." },
    { id: 21, title: "The Witcher 3: Wild Hunt Complete Edition", genre: "Fantasía", platforms: ["PC", "PS5", "Xbox"], price: 89900, discount: 60, desc: "Caza monstruos como Geralt de Rivia en un mundo de fantasía oscura repleto de magia, intrigas y expansiones." },
    { id: 22, title: "Final Fantasy XVI", genre: "Fantasía", platforms: ["PC", "PS5"], price: 199900, discount: 30, desc: "Clive Rosfield desata el poder de los Eikons en combates colosales dentro del reino de Valisthea." },
    { id: 23, title: "Hogwarts Legacy", genre: "Fantasía", platforms: ["PC", "PS5", "Xbox"], price: 169900, discount: 40, desc: "Asiste al colegio Hogwarts en el siglo XIX, aprende hechizos, prepara pociones y descubre la magia antigua." },
    { id: 24, title: "Dragon's Dogma 2", genre: "Fantasía", platforms: ["PC", "PS5", "Xbox"], price: 214900, discount: 25, desc: "RPG de acción y fantasía donde exploras reinos medievales acompañado por peones aliados contra dragones." },
    { id: 25, title: "Final Fantasy VII Rebirth", genre: "Fantasía", platforms: ["PC", "PS5"], price: 239900, discount: 20, desc: "Cloud y su grupo salen de Midgar hacia un vasto mundo abierto para detener a Sefirot." },
    { id: 26, title: "Metaphor: ReFantazio", genre: "Fantasía", platforms: ["PC", "PS5", "Xbox"], price: 229900, discount: 20, desc: "RPG de fantasía política y arquetipos mágicos creado por los mentes detrás de Persona." },
    { id: 27, title: "Diablo IV", genre: "Fantasía", platforms: ["PC", "PS5", "Xbox"], price: 179900, discount: 35, desc: "RPG de acción oscuro en Santuario donde enfrentas el regreso de Lilith con clases personalizables y botín infinito." },
    { id: 28, title: "The Elder Scrolls V: Skyrim Anniversary", genre: "Fantasía", platforms: ["PC", "PS5", "Xbox"], price: 79900, discount: 55, desc: "Conviértete en el Sangre de Dragón y forja tu leyenda en la provincia nórdica de Tamriel." },

    // SOULSLIKE (29 - 38)
    { id: 29, title: "Elden Ring: Shadow of the Erdtree Edition", genre: "Soulslike", platforms: ["PC", "PS5", "Xbox"], price: 249900, discount: 20, desc: "La obra maestra de fantasía oscura de Miyazaki con las Tierras Sombrías, jefes legendarios y exploración libre." },
    { id: 30, title: "Dark Souls III: The Fire Fades Edition", genre: "Soulslike", platforms: ["PC", "PS5", "Xbox"], price: 119900, discount: 45, desc: "Enfrenta a los Señores de la Ceniza en un mundo agonizante con combates exigentes y atmósfera inolvidable." },
    { id: 31, title: "Sekiro: Shadows Die Twice GOTY", genre: "Soulslike", platforms: ["PC", "PS5", "Xbox"], price: 139900, discount: 40, desc: "Domina el choque de espadas y el sigilo shinobi en el Japón Sengoku para rescatar a tu joven maestro." },
    { id: 32, title: "Lies of P", genre: "Soulslike", platforms: ["PC", "PS5", "Xbox"], price: 159900, discount: 35, desc: "Una oscura reinvención Belle Époque de Pinocho donde ensamblarás armas mecánicas contra marionetas descontroladas." },
    { id: 33, title: "Black Myth: Wukong", genre: "Soulslike", platforms: ["PC", "PS5"], price: 229900, discount: 15, desc: "Basado en Viaje al Oeste, encarna al Predestinado usando el bastón mágico y transformaciones mitológicas." },
    { id: 34, title: "Demon's Souls Remake", genre: "Soulslike", platforms: ["PS5"], price: 189900, discount: 35, desc: "El clásico que inició el género reconstruido desde cero para PS5 con gráficos de nueva generación." },
    { id: 35, title: "Nioh 2: The Complete Edition", genre: "Soulslike", platforms: ["PC", "PS5"], price: 114900, discount: 50, desc: "Combate samurái técnico con posturas de armas y poderes Yokai en un Japón feudal infestado de demonios." },
    { id: 36, title: "Lords of the Fallen (2023)", genre: "Soulslike", platforms: ["PC", "PS5", "Xbox"], price: 149900, discount: 40, desc: "Viaja entre el reino de los vivos y el reino de los muertos usando una lámpara umbral para derrotar a Adyr." },
    { id: 37, title: "Remnant II", genre: "Soulslike", platforms: ["PC", "PS5", "Xbox"], price: 134900, discount: 35, desc: "Soulslike con armas de fuego y mundos generados dinámicamente para jugar solo o en cooperativo." },
    { id: 38, title: "Dark Souls Remastered", genre: "Soulslike", platforms: ["PC", "PS5", "Xbox"], price: 89900, discount: 40, desc: "Regresa a Lordran en alta definición y supera las trampas, dragones y caballeros del legendario RPG." },

    // METROIDVANIA (39 - 47)
    { id: 39, title: "Hollow Knight: Voidheart Edition", genre: "Metroidvania", platforms: ["PC", "PS5", "Xbox"], price: 49900, discount: 40, desc: "Desciende al reino subterráneo de Hallownest en un mundo dibujado a mano lleno de insectos guerreros y secretos." },
    { id: 40, title: "Blasphemous 2", genre: "Metroidvania", platforms: ["PC", "PS5", "Xbox"], price: 89900, discount: 35, desc: "El Penitente despierta en una tierra maldita con tres armas sagradas y combate visceral de pixel art." },
    { id: 41, title: "Ori and the Will of the Wisps", genre: "Metroidvania", platforms: ["PC", "Xbox"], price: 69900, discount: 55, desc: "Plataformas emotivo y visualmente deslumbrante con habilidades espirituales fluidas y jefes gigantes." },
    { id: 42, title: "Prince of Persia: The Lost Crown", genre: "Metroidvania", platforms: ["PC", "PS5", "Xbox"], price: 129900, discount: 40, desc: "Controla el tiempo y el espacio como Sargon en el mitológico Monte Qaf con combates acrobáticos." },
    { id: 43, title: "Castlevania Advance Collection", genre: "Metroidvania", platforms: ["PC", "PS5", "Xbox"], price: 54900, discount: 35, desc: "Cuatro clásicos indispensables de cazadores de vampiros con exploración de castillos góticos." },
    { id: 44, title: "Dead Cells: Medley of Pain Bundle", genre: "Metroidvania", platforms: ["PC", "PS5", "Xbox"], price: 79900, discount: 45, desc: "Roguevania frenético de acción 2D con cientos de armas, mutaciones y castillos cambiantes." },
    { id: 45, title: "Bloodstained: Ritual of the Night", genre: "Metroidvania", platforms: ["PC", "PS5", "Xbox"], price: 74900, discount: 50, desc: "Sucesor espiritual de Castlevania creado por Koji Igarashi con alquimia, demonios y personalización profunda." },
    { id: 46, title: "Ender Lilies: Quietus of the Knights", genre: "Metroidvania", platforms: ["PC", "PS5", "Xbox"], price: 64900, discount: 45, desc: "Purifica espíritus caídos en Finisterra y utiliza sus habilidades espectrales para proteger a la joven Lily." },
    { id: 47, title: "Nine Sols", genre: "Metroidvania", platforms: ["PC", "PS5", "Xbox"], price: 84900, discount: 25, desc: "Metroidvania taopunk dibujado a mano con sistema de desvío inspirado en Sekiro y mitología oriental." },

    // MUNDO ABIERTO (48 - 56)
    { id: 48, title: "Red Dead Redemption 2", genre: "Mundo Abierto", platforms: ["PC", "PS5", "Xbox"], price: 119900, discount: 60, desc: "La épica historia de Arthur Morgan y la banda de Van der Linde en el corazón salvaje de Estados Unidos en 1899." },
    { id: 49, title: "Grand Theft Auto V: Premium Edition", genre: "Mundo Abierto", platforms: ["PC", "PS5", "Xbox"], price: 79900, discount: 50, desc: "Explora Los Santos con Michael, Franklin y Trevor y accede al universo multijugador de GTA Online." },
    { id: 50, title: "Horizon Forbidden West Complete Edition", genre: "Mundo Abierto", platforms: ["PC", "PS5"], price: 179900, discount: 35, desc: "Aloy viaja al Oeste Prohibido para enfrentar colosales máquinas salvajes y salvar la biosfera." },
    { id: 51, title: "Ghost of Tsushima Director's Cut", genre: "Mundo Abierto", platforms: ["PC", "PS5"], price: 189900, discount: 30, desc: "Libera la isla de Tsushima de la invasión mongola dominando el camino del samurái y el Fantasma." },
    { id: 52, title: "Marvel's Spider-Man 2", genre: "Mundo Abierto", platforms: ["PC", "PS5"], price: 229900, discount: 20, desc: "Balancéate por Nueva York alternando entre Peter Parker y Miles Morales contra Venom y Kraven." },
    { id: 53, title: "Assassin's Creed Valhalla Complete", genre: "Mundo Abierto", platforms: ["PC", "PS5", "Xbox"], price: 129900, discount: 60, desc: "Lidera incursiones vikingas desde Noruega hasta Inglaterra y construye tu propio asentamiento." },
    { id: 54, title: "No Man's Sky", genre: "Mundo Abierto", platforms: ["PC", "PS5", "Xbox"], price: 99900, discount: 50, desc: "Explora un universo infinito con trillones de planetas procedimentales, naves espaciales y construcción de bases." },
    { id: 55, title: "Death Stranding Director's Cut", genre: "Mundo Abierto", platforms: ["PC", "PS5", "Xbox"], price: 109900, discount: 50, desc: "Reconecta una sociedad fragmentada tras un cataclismo sobrenatural en la obra visionaria de Hideo Kojima." },
    { id: 56, title: "Avatar: Frontiers of Pandora", genre: "Mundo Abierto", platforms: ["PC", "PS5", "Xbox"], price: 159900, discount: 45, desc: "Vuela sobre un Ikran y defiende la frontera occidental de Pandora como un guerrero Na'vi." },

    // CARRERAS (57 - 65)
    { id: 57, title: "Forza Horizon 5 Premium Edition", genre: "Carreras", platforms: ["PC", "Xbox"], price: 149900, discount: 45, desc: "Conduce cientos de superdeportivos en los vibrantes paisajes de México con clima dinámico y eventos online." },
    { id: 58, title: "Gran Turismo 7", genre: "Carreras", platforms: ["PS5"], price: 199900, discount: 30, desc: "El simulador de conducción definitivo con física realista, ray tracing y más de 400 vehículos legendarios." },
    { id: 59, title: "Need for Speed Unbound", genre: "Carreras", platforms: ["PC", "PS5", "Xbox"], price: 99900, discount: 65, desc: "Carreras callejeras clandestinas en Lakeshore con estética urbana anime, tuning extremo y persecuciones policiales." },
    { id: 60, title: "F1 24 Champions Edition", genre: "Carreras", platforms: ["PC", "PS5", "Xbox"], price: 179900, discount: 40, desc: "Compite en el Campeonato Mundial de Fórmula 1 con manejo renovado y modo carrera de piloto." },
    { id: 61, title: "Assetto Corsa Competizione", genre: "Carreras", platforms: ["PC", "PS5", "Xbox"], price: 79900, discount: 55, desc: "Simulación oficial de GT World Challenge con circuitos escaneados por láser y telemetría profesional." },
    { id: 62, title: "The Crew Motorfest", genre: "Carreras", platforms: ["PC", "PS5", "Xbox"], price: 129900, discount: 50, desc: "Festival automovilístico en la isla de O'ahu en Hawái con autos, motos, lanchas y aviones." },
    { id: 63, title: "Dirt Rally 2.0 GOTY", genre: "Carreras", platforms: ["PC", "PS5", "Xbox"], price: 54900, discount: 70, desc: "Domina tramos de rally extremos en grava, barro y nieve donde el más mínimo error cuesta la carrera." },
    { id: 64, title: "Crash Team Racing Nitro-Fueled", genre: "Carreras", platforms: ["PS5", "Xbox"], price: 89900, discount: 50, desc: "Derrapes turbo, potenciadores locos y pistas clásicas remasterizadas con todo el elenco de Crash." },
    { id: 65, title: "Wreckfest Complete Edition", genre: "Carreras", platforms: ["PC", "PS5", "Xbox"], price: 69900, discount: 55, desc: "Carreras de demolición con física de deformación de metal realista y choques espectaculares." },

    // ANIME (66 - 74)
    { id: 66, title: "Dragon Ball: Sparking! ZERO", genre: "Anime", platforms: ["PC", "PS5", "Xbox"], price: 229900, discount: 15, desc: "El regreso legendario de Budokai Tenkaichi con más de 180 luchadores, destrucción de escenarios y choques de ki." },
    { id: 67, title: "Dragon Ball Xenoverse 2 Deluxe", genre: "Anime", platforms: ["PC", "PS5", "Xbox"], price: 94900, discount: 50, desc: "Crea tu propio patrullero del tiempo, entrena con Goku y Vegeta y protege la línea temporal de Dragon Ball." },
    { id: 68, title: "Naruto X Boruto Ultimate Ninja Storm Connections", genre: "Anime", platforms: ["PC", "PS5", "Xbox"], price: 149900, discount: 40, desc: "La mayor reunión de ninjas en la historia de Storm con combates cinematográficos y jutsus devastadores." },
    { id: 69, title: "Demon Slayer -Kimetsu no Yaiba- The Hinokami Chronicles", genre: "Anime", platforms: ["PC", "PS5", "Xbox"], price: 119900, discount: 45, desc: "Revive la historia de Tanjiro Kamado usando las técnicas de respiración del Agua y del Fuego." },
    { id: 70, title: "Persona 5 Royal", genre: "Anime", platforms: ["PC", "PS5", "Xbox"], price: 139900, discount: 50, desc: "Únete a los Ladrones Fantasma de Corazones en Tokio combinando vida estudiantil y combates por turnos." },
    { id: 71, title: "One Piece Odyssey", genre: "Anime", platforms: ["PC", "PS5", "Xbox"], price: 114900, discount: 55, desc: "Embárcate con Luffy y los Sombrero de Paja en una isla misteriosa en este RPG por turnos." },
    { id: 72, title: "Jujutsu Kaisen Cursed Clash", genre: "Anime", platforms: ["PC", "PS5", "Xbox"], price: 129900, discount: 40, desc: "Batallas de hechicería 2 contra 2 con Yuji Itadori, Megumi, Nobara y Satoru Gojo." },
    { id: 73, title: "Attack on Titan 2: Final Battle", genre: "Anime", platforms: ["PC", "PS5", "Xbox"], price: 134900, discount: 45, desc: "Usa el equipo de maniobras tridimensionales para surcar los cielos y abatir titanes." },
    { id: 74, title: "Bleach: Rebirth of Souls", genre: "Anime", platforms: ["PC", "PS5", "Xbox"], price: 199900, discount: 10, desc: "Despierta tu Zanpakuto y libera tu Bankai en duelos de espadas llenos de energía espiritual." },

    // TERROR (75 - 83)
    { id: 75, title: "Resident Evil 4 Remake", genre: "Terror", platforms: ["PC", "PS5", "Xbox"], price: 139900, discount: 45, desc: "Leon S. Kennedy viaja a un pueblo europeo aislado para rescatar a la hija del presidente en este survival horror." },
    { id: 76, title: "Silent Hill 2 Remake", genre: "Terror", platforms: ["PC", "PS5"], price: 219900, discount: 20, desc: "James Sunderland regresa al pueblo envuelto en niebla tras recibir una carta de su esposa fallecida." },
    { id: 77, title: "Alan Wake 2", genre: "Terror", platforms: ["PC", "PS5", "Xbox"], price: 169900, discount: 35, desc: "Thriller psicológico donde Saga Anderson y Alan Wake investigan asesinatos rituales en Bright Falls." },
    { id: 78, title: "Dead Space Remake", genre: "Terror", platforms: ["PC", "PS5", "Xbox"], price: 129900, discount: 55, desc: "Isaac Clarke debe sobrevivir a bordo de la nave minera USG Ishimura infestada de necromorfos." },
    { id: 79, title: "Outlast Trinity", genre: "Terror", platforms: ["PC", "PS5", "Xbox"], price: 59900, discount: 65, desc: "Armado solo con una cámara de visión nocturna, sobrevive a horrores indescriptibles sin poder luchar." },
    { id: 80, title: "Resident Evil Village Gold Edition", genre: "Terror", platforms: ["PC", "PS5", "Xbox"], price: 109900, discount: 50, desc: "Ethan Winters enfrenta a Lady Dimitrescu y los cuatro jerarcas en una aldea nevada llena de pesadillas." },
    { id: 81, title: "The Evil Within 2", genre: "Terror", platforms: ["PC", "PS5", "Xbox"], price: 54900, discount: 70, desc: "El detective Sebastian Castellanos desciende al mundo mental de STEM para salvar a su hija Lily." },
    { id: 82, title: "Phasmophobia", genre: "Terror", platforms: ["PC", "PS5", "Xbox"], price: 64900, discount: 20, desc: "Terror psicológico cooperativo donde investigas actividad paranormal con medidores EMF y spirit boxes." },
    { id: 83, title: "Little Nightmares II", genre: "Terror", platforms: ["PC", "PS5", "Xbox"], price: 69900, discount: 50, desc: "Mono y Six atraviesan un mundo distorsionado por la transmisión de una torre siniestra." },

    // TERCERA PERSONA (84 - 92)
    { id: 84, title: "The Last of Us Part I", genre: "Tercera Persona", platforms: ["PC", "PS5"], price: 179900, discount: 35, desc: "Joel y Ellie cruzan unos Estados Unidos postapocalípticos en una historia inolvidable de supervivencia." },
    { id: 85, title: "Control Ultimate Edition", genre: "Tercera Persona", platforms: ["PC", "PS5", "Xbox"], price: 69900, discount: 65, desc: "Domina poderes telequinéticos y el Arma de Servicio dentro de la misteriosa Casa Inmemorial." },
    { id: 86, title: "Returnal", genre: "Tercera Persona", platforms: ["PC", "PS5"], price: 159900, discount: 40, desc: "Selene queda atrapada en un bucle temporal en un planeta alienígena hostil con acción bullet-hell." },
    { id: 87, title: "Gears 5", genre: "Tercera Persona", platforms: ["PC", "Xbox"], price: 74900, discount: 60, desc: "Kait Diaz descubre los orígenes del Enjambre en intensos tiroteos tácticos con cobertura." },
    { id: 88, title: "Mass Effect Legendary Edition", genre: "Tercera Persona", platforms: ["PC", "PS5", "Xbox"], price: 89900, discount: 70, desc: "La trilogía completa del Comandante Shepard salvando la galaxia de la amenaza de los Segadores." },
    { id: 89, title: "Stellar Blade", genre: "Tercera Persona", platforms: ["PC", "PS5"], price: 219900, discount: 20, desc: "EVE lucha para recuperar la Tierra de los Naytibos con combate rápido de espada y jefes épicos." },
    { id: 90, title: "Warframe: Edición Cyber-Pack", genre: "Tercera Persona", platforms: ["PC", "PS5", "Xbox"], price: 49900, discount: 30, desc: "Conviértete en un guerrero Tenno con exotrajes biomecánicos de alta movilidad en el sistema Origen." },
    { id: 91, title: "Mafia: Definitive Edition", genre: "Tercera Persona", platforms: ["PC", "PS5", "Xbox"], price: 64900, discount: 65, desc: "Vive el ascenso de Tommy Angelo en el crimen organizado durante la época de la Ley Seca." },
    { id: 92, title: "Max Payne 3 Complete", genre: "Tercera Persona", platforms: ["PC", "Xbox"], price: 49900, discount: 65, desc: "Tiroteos cinematográficos con Bullet Time en las calles de São Paulo." },

    // LUCHA (93 - 100)
    { id: 93, title: "Tekken 8", genre: "Lucha", platforms: ["PC", "PS5", "Xbox"], price: 219900, discount: 30, desc: "El choque definitivo entre Jin Kazama y Kazuya Mishima con el agresivo sistema Heat y gráficos Unreal Engine 5." },
    { id: 94, title: "Street Fighter 6", genre: "Lucha", platforms: ["PC", "PS5", "Xbox"], price: 169900, discount: 40, desc: "Domina el sistema Drive Impact, recorre el modo World Tour y compite en el circuito mundial de lucha." },
    { id: 95, title: "Mortal Kombat 1", genre: "Lucha", platforms: ["PC", "PS5", "Xbox"], price: 159900, discount: 45, desc: "Un nuevo universo creado por el Dios del Fuego Liu Kang con luchadores Kameo y Fatalities brutales." },
    { id: 96, title: "Guilty Gear -Strive-", genre: "Lucha", platforms: ["PC", "PS5", "Xbox"], price: 119900, discount: 45, desc: "Animación 2.5D espectacular, banda sonora heavy metal y mecánicas accesibles pero profundas." },
    { id: 97, title: "Dragon Ball FighterZ", genre: "Lucha", platforms: ["PC", "PS5", "Xbox"], price: 79900, discount: 70, desc: "Combates 3 contra 3 ultra rápidos desarrollados por Arc System Works fieles al anime." },
    { id: 98, title: "The King of Fighters XV", genre: "Lucha", platforms: ["PC", "PS5", "Xbox"], price: 89900, discount: 60, desc: "Equipos de tres luchadores icónicos con rollback netcode y combos explosivos." },
    { id: 99, title: "Skullgirls 2nd Encore", genre: "Lucha", platforms: ["PC", "PS5", "Xbox"], price: 49900, discount: 55, desc: "Juego de lucha 2D dibujado fotograma a fotograma con estética dark deco y jazz." },
    { id: 100, title: "Soulcalibur VI", genre: "Lucha", platforms: ["PC", "PS5", "Xbox"], price: 69900, discount: 70, desc: "Duelos con armas blancas en escenarios 3D donde cada guerrero lucha por las espadas espirituales." }
];

// Construir array final de 100 juegos con precio final calculado e imagen generada
const GAMES_DB = RAW_GAMES.map(g => {
    const colors = GENRE_COLORS[g.genre] || ["#1e1b4b", "#0284c7"];
    const finalPrice = g.discount > 0
        ? Math.round((g.price * (1 - g.discount / 100)) / 100) * 100
        : g.price;

    return {
        ...g,
        finalPrice,
        image: generateGameArtwork(g.id, g.title, g.genre, colors[0], colors[1])
    };
});

// ============================================================================
// ESTADO DE LA APLICACIÓN (LOCALSTORAGE)
// ============================================================================
let cart = JSON.parse(localStorage.getItem("mg3077_cart")) || [];
let currentUser = JSON.parse(localStorage.getItem("mg3077_user")) || null;
let usersDB = JSON.parse(localStorage.getItem("mg3077_users_db")) || [];

// Formateador de Pesos Colombianos (COP)
function formatCOP(value) {
    return "$" + value.toLocaleString("es-CO") + " COP";
}

// ============================================================================
// INICIALIZACIÓN
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
    renderHomeGenres();
    renderFeaturedGames();
    renderCatalog(GAMES_DB);
    renderOffers();
    updateCartUI();
    updateAuthUI();
});

// Navegación entre vistas
function navigateTo(sectionId) {
    document.querySelectorAll(".page-section").forEach(sec => sec.classList.remove("active"));
    document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.remove("active"));

    const targetSec = document.getElementById("sec-" + sectionId);
    if (targetSec) targetSec.classList.add("active");

    const targetBtn = document.querySelector(`.nav-btn[data-section="${sectionId}"]`);
    if (targetBtn) targetBtn.classList.add("active");

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// ============================================================================
// RENDERIZADO DE TARJETAS Y SECCIONES
// ============================================================================
function createGameCardHTML(game) {
    const platformsHTML = game.platforms.map(p => {
        const cls = p.toLowerCase();
        return `<span class="plat-tag ${cls}">${p}</span>`;
    }).join("");

    const discountBadge = game.discount > 0
        ? `<span class="discount-ribbon">-${game.discount}%</span>`
        : "";

    const priceHTML = game.discount > 0
        ? `<span class="old-price">${formatCOP(game.price)}</span>
           <span class="current-price">${formatCOP(game.finalPrice)}</span>`
        : `<span class="current-price">${formatCOP(game.finalPrice)}</span>`;

    return `
        <article class="game-card">
            <div class="card-img-wrap" onclick="openGameDetails(${game.id})">
                <img src="${game.image}" alt="${game.title}" loading="lazy">
                ${discountBadge}
                <span class="genre-badge">${game.genre}</span>
            </div>
            <div class="card-body">
                <div class="platform-tags">${platformsHTML}</div>
                <h3 class="game-title" onclick="openGameDetails(${game.id})">${game.title}</h3>
                <p class="game-desc">${game.desc}</p>
                <div class="card-footer">
                    <div class="price-box">${priceHTML}</div>
                    <div class="card-actions">
                        <button class="btn-info" onclick="openGameDetails(${game.id})" title="Ver información completa">INFO</button>
                        <button class="btn-add-cart" onclick="addToCart(${game.id})">+ CARRITO</button>
                    </div>
                </div>
            </div>
        </article>
    `;
}

function renderHomeGenres() {
    const genres = [
        "Acción", "Aventura", "Fantasía", "Soulslike",
        "Metroidvania", "Mundo Abierto", "Carreras", "Anime",
        "Terror", "Tercera Persona", "Lucha"
    ];
    const container = document.getElementById("home-genres");
    container.innerHTML = genres.map(g => `
        <div class="genre-chip" onclick="filterByGenreFromHome('${g}')">
            ${g.toUpperCase()}
        </div>
    `).join("");
}

function filterByGenreFromHome(genre) {
    navigateTo("catalogo");
    document.getElementById("genre-filter").value = genre;
    applyFilters();
}

function renderFeaturedGames() {
    // Selecciona 8 títulos icónicos de distintas categorías
    const featuredIds = [1, 29, 66, 75, 48, 93, 39, 57];
    const featured = GAMES_DB.filter(g => featuredIds.includes(g.id));
    document.getElementById("featured-games-grid").innerHTML = featured.map(createGameCardHTML).join("");
}

function renderCatalog(list) {
    const grid = document.getElementById("catalog-games-grid");
    document.getElementById("visible-count").textContent = list.length;
    if (list.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding:40px; color:var(--neon-yellow);">No se encontraron juegos con esos filtros. Intenta otra búsqueda.</p>`;
        return;
    }
    grid.innerHTML = list.map(createGameCardHTML).join("");
}

function renderOffers() {
    const offers = GAMES_DB.filter(g => g.discount >= 40);
    document.getElementById("offers-games-grid").innerHTML = offers.map(createGameCardHTML).join("");
}

// ============================================================================
// FILTROS Y BÚSQUEDA
// ============================================================================
function applyFilters() {
    const query = document.getElementById("search-input").value.toLowerCase().trim();
    const genre = document.getElementById("genre-filter").value;
    const platform = document.getElementById("platform-filter").value;
    const sort = document.getElementById("sort-filter").value;

    let filtered = GAMES_DB.filter(game => {
        const matchesQuery = game.title.toLowerCase().includes(query) || game.desc.toLowerCase().includes(query);
        const matchesGenre = genre === "ALL" || game.genre === genre;
        const matchesPlatform = platform === "ALL" || game.platforms.includes(platform);
        return matchesQuery && matchesGenre && matchesPlatform;
    });

    if (sort === "price-asc") {
        filtered.sort((a, b) => a.finalPrice - b.finalPrice);
    } else if (sort === "price-desc") {
        filtered.sort((a, b) => b.finalPrice - a.finalPrice);
    } else if (sort === "name-asc") {
        filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    renderCatalog(filtered);
}

function resetFilters() {
    document.getElementById("search-input").value = "";
    document.getElementById("genre-filter").value = "ALL";
    document.getElementById("platform-filter").value = "ALL";
    document.getElementById("sort-filter").value = "default";
    renderCatalog(GAMES_DB);
}

// ============================================================================
// MODAL DETALLES DEL JUEGO
// ============================================================================
function openGameDetails(gameId) {
    const game = GAMES_DB.find(g => g.id === gameId);
    if (!game) return;

    const platformsHTML = game.platforms.map(p => `<span class="plat-tag ${p.toLowerCase()}">${p}</span>`).join(" ");
    const body = document.getElementById("game-modal-body");

    body.innerHTML = `
        <div class="detail-grid">
            <div>
                <img src="${game.image}" alt="${game.title}">
            </div>
            <div>
                <span class="cyber-tag">${game.genre.toUpperCase()}</span>
                <h2 style="margin: 8px 0; color:#fff;">${game.title}</h2>
                <div style="margin-bottom: 12px;">Plataformas disponibles: ${platformsHTML}</div>
                <p style="color:#cbd5e1; margin-bottom:16px; font-size:1.05rem;">${game.desc}</p>
                <div style="background:var(--bg-dark); padding:12px; border-left:3px solid var(--neon-yellow); margin-bottom:16px;">
                    ${game.discount > 0 ? `<div class="old-price">Precio normal: ${formatCOP(game.price)} (-${game.discount}%)</div>` : ""}
                    <div class="current-price" style="font-size:1.35rem;">${formatCOP(game.finalPrice)}</div>
                    <small style="color:var(--neon-cyan);">✔ Entrega digital inmediata en tu cuenta</small>
                </div>
                <button class="cyber-btn-primary full-width" onclick="addToCart(${game.id}); closeModal('game-modal');">
                    AÑADIR AL CARRITO
                </button>
            </div>
        </div>
    `;

    document.getElementById("game-modal").classList.add("open");
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove("open");
}

// ============================================================================
// CARRITO DE COMPRAS
// ============================================================================
function toggleCart() {
    document.getElementById("cart-drawer").classList.toggle("open");
    document.getElementById("cart-backdrop").classList.toggle("show");
}

function addToCart(gameId) {
    const game = GAMES_DB.find(g => g.id === gameId);
    if (!game) return;

    const existing = cart.find(item => item.id === gameId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id: game.id, title: game.title, price: game.finalPrice, image: game.image, qty: 1 });
    }

    saveCart();
    updateCartUI();
    showToast(`✔ "${game.title}" añadido al carrito`);
}

function changeQty(gameId, delta) {
    const item = cart.find(i => i.id === gameId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== gameId);
    }
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem("mg3077_cart", JSON.stringify(cart));
}

function updateCartUI() {
    const container = document.getElementById("cart-items-container");
    const badge = document.getElementById("cart-badge");
    const totalEl = document.getElementById("cart-total-price");

    const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
    const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

    badge.textContent = totalItems;
    totalEl.textContent = formatCOP(totalPrice);

    if (cart.length === 0) {
        container.innerHTML = `<p style="text-align:center; color:var(--text-muted); margin-top:40px;">Tu carrito está vacío. Explora los 100 juegos del catálogo.</p>`;
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item-row">
            <img src="${item.image}" alt="${item.title}">
            <div class="cart-item-info">
                <h4>${item.title}</h4>
                <span>${formatCOP(item.price * item.qty)}</span>
            </div>
            <div class="qty-controls">
                <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
            </div>
        </div>
    `).join("");
}

// ============================================================================
// SISTEMA DE CUENTAS (INICIAR SESIÓN / CREAR CUENTA)
// ============================================================================
function openAuthModal() {
    if (currentUser) {
        openLibraryModal();
        return;
    }
    document.getElementById("auth-modal").classList.add("open");
}

function switchAuthTab(tab) {
    const loginForm = document.getElementById("login-form");
    const regForm = document.getElementById("register-form");
    const tabLogin = document.getElementById("tab-login");
    const tabReg = document.getElementById("tab-register");

    if (tab === "login") {
        loginForm.classList.remove("hidden");
        regForm.classList.add("hidden");
        tabLogin.classList.add("active");
        tabReg.classList.remove("active");
    } else {
        loginForm.classList.add("hidden");
        regForm.classList.remove("hidden");
        tabLogin.classList.remove("active");
        tabReg.classList.add("active");
    }
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim().toLowerCase();
    const phone = document.getElementById("reg-phone").value.trim();
    const password = document.getElementById("reg-password").value;

    if (usersDB.some(u => u.email === email)) {
        showToast("⚠ Este correo ya está registrado. Inicia sesión.");
        switchAuthTab("login");
        return;
    }

    const newUser = { name, email, phone, password, library: [] };
    usersDB.push(newUser);
    localStorage.setItem("mg3077_users_db", JSON.stringify(usersDB));

    currentUser = newUser;
    localStorage.setItem("mg3077_user", JSON.stringify(currentUser));

    updateAuthUI();
    closeModal("auth-modal");
    showToast(`✔ Cuenta creada. ¡Bienvenido, ${name}!`);
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;

    const found = usersDB.find(u => u.email === email && u.password === password);
    if (!found) {
        showToast("❌ Credenciales incorrectas o cuenta no encontrada.");
        return;
    }

    currentUser = found;
    localStorage.setItem("mg3077_user", JSON.stringify(currentUser));
    updateAuthUI();
    closeModal("auth-modal");
    showToast(`✔ Sesión iniciada como ${found.name}`);
}

function logoutUser() {
    currentUser = null;
    localStorage.removeItem("mg3077_user");
    updateAuthUI();
    closeModal("library-modal");
    showToast("Sesión cerrada correctamente.");
}

function updateAuthUI() {
    const userLabel = document.getElementById("user-display-name");
    const libBtn = document.getElementById("library-btn");
    const libCount = document.getElementById("library-count");

    if (currentUser) {
        userLabel.textContent = "👤 " + currentUser.name.toUpperCase();
        libBtn.classList.remove("hidden");
        libCount.textContent = currentUser.library ? currentUser.library.length : 0;
    } else {
        userLabel.textContent = "ACCEDER / CREAR CUENTA";
        libBtn.classList.add("hidden");
    }
}

// ============================================================================
// PASARELA DE PAGOS Y ENTREGA EN CUENTA
// ============================================================================
function openCheckoutModal() {
    if (cart.length === 0) {
        showToast("⚠ Añade al menos un juego al carrito primero.");
        return;
    }

    if (!currentUser) {
        toggleCart();
        showToast("⚠ Inicia sesión o crea una cuenta para asociar tus juegos.");
        openAuthModal();
        return;
    }

    toggleCart();
    const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
    const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

    document.getElementById("checkout-user-label").textContent = `${currentUser.name} (${currentUser.email})`;
    document.getElementById("checkout-items-count").textContent = totalItems;
    document.getElementById("checkout-total-label").textContent = formatCOP(totalPrice);

    document.getElementById("checkout-modal").classList.add("open");
}

function updatePaymentFields() {
    const method = document.querySelector('input[name="payMethod"]:checked').value;
    const container = document.getElementById("dynamic-payment-fields");

    if (method === "Nequi" || method === "DaviPlata") {
        container.innerHTML = `
            <div class="form-group">
                <label>Número de Celular ${method}</label>
                <input type="tel" required placeholder="Ej: 3114713702">
            </div>`;
    } else if (method === "PSE") {
        container.innerHTML = `
            <div class="form-group">
                <label>Selecciona tu Banco (PSE)</label>
                <select required>
                    <option value="Bancolombia">Bancolombia</option>
                    <option value="Davivienda">Davivienda</option>
                    <option value="Banco de Bogotá">Banco de Bogotá</option>
                    <option value="BBVA">BBVA Colombia</option>
                    <option value="Nequi PSE">Nequi vía PSE</option>
                </select>
            </div>`;
    } else if (method === "Tarjeta Crédito / Débito") {
        container.innerHTML = `
            <div class="form-group">
                <label>Número de Tarjeta (Visa / Mastercard)</label>
                <input type="text" required placeholder="4532 •••• •••• 8890" maxlength="19">
            </div>`;
    } else if (method === "Efecty") {
        container.innerHTML = `
            <div class="form-group">
                <label>Cédula del Pagador (Convenio Efecty #110945)</label>
                <input type="text" required placeholder="Número de documento">
            </div>`;
    } else {
        container.innerHTML = `
            <div class="form-group">
                <label>ID de Transacción / Wallet USDT (Red TRC20)</label>
                <input type="text" required placeholder="TXid o dirección de billetera">
            </div>`;
    }
}

function processPayment(e) {
    e.preventDefault();
    const method = document.querySelector('input[name="payMethod"]:checked').value;

    if (!currentUser.library) currentUser.library = [];

    cart.forEach(item => {
        const randomKey = "MG3077-" + Math.random().toString(36).substring(2, 6).toUpperCase() + "-" + Math.floor(1000 + Math.random() * 9000);
        currentUser.library.push({
            id: item.id,
            title: item.title,
            image: item.image,
            key: randomKey,
            method: method,
            date: new Date().toLocaleDateString("es-CO")
        });
    });

    // Actualizar usuario en almacenamiento
    const idx = usersDB.findIndex(u => u.email === currentUser.email);
    if (idx !== -1) usersDB[idx] = currentUser;
    localStorage.setItem("mg3077_users_db", JSON.stringify(usersDB));
    localStorage.setItem("mg3077_user", JSON.stringify(currentUser));

    cart = [];
    saveCart();
    updateCartUI();
    updateAuthUI();
    closeModal("checkout-modal");

    showToast(`🎉 ¡Pago con ${method} exitoso! Tus juegos ya están en tu cuenta.`);
    openLibraryModal();
}

function openLibraryModal() {
    if (!currentUser) return;
    const container = document.getElementById("user-library-list");
    const lib = currentUser.library || [];

    if (lib.length === 0) {
        container.innerHTML = `<p style="color:var(--text-muted);">Aún no tienes juegos adquiridos en esta cuenta.</p>`;
    } else {
        container.innerHTML = lib.map(g => `
            <div class="lib-card">
                <img src="${g.image}" alt="${g.title}">
                <h4>${g.title}</h4>
                <small style="color:var(--text-muted);">Pagado vía ${g.method} (${g.date})</small>
                <span class="lib-key">CLAVE: ${g.key}</span>
            </div>
        `).join("");
    }

    document.getElementById("library-modal").classList.add("open");
}

// ============================================================================
// SOPORTE Y TICKETS DE REEMBOLSO
// ============================================================================
function submitSupportTicket(e) {
    e.preventDefault();
    const name = document.getElementById("sup-name").value;
    const reason = document.getElementById("sup-reason").value;

    document.getElementById("support-form").reset();
    showToast(`📩 Ticket enviado para ${name}. También puedes escribir al 3114713702 o mundogaming307719@gmail.com`);
}

// ============================================================================
// NOTIFICACIÓN TOAST
// ============================================================================
let toastTimeout;
function showToast(msg) {
    const toast = document.getElementById("cyber-toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 3800);
}
