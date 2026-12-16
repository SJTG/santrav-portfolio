const img = (file) => `${import.meta.env.BASE_URL}${file}`;

export const EMAIL = 'santinotravasso@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/santino-travasso-garnier-0144572b9/';
export const GITHUB = 'https://github.com/SJTG';

export const projects = [
  {
    name: 'Shiv',
    image: img('shiv.png'),
    stack: ['Go', 'JavaScript'],
    github: 'https://github.com/SJTG/Shiv',
    description:
      'Adapta tu CV a una oferta laboral. Pegás la oferta, cargás tu propia API key de un modelo de lenguaje y Shiv reordena y reescribe tu experiencia según lo que pide el puesto.',
  },
  {
    name: 'Midnight',
    image: img('midnight.webp'),
    stack: ['Godot'],
    status: 'En desarrollo',
    description:
      'Juego de terror en primera persona. Estás encerrado en un auto parado en una ruta de noche: tenés que administrar la batería, desempañar el parabrisas y escuchar lo que pasa afuera.',
    pending: 'Falta: la radio, los eventos aleatorios y la niebla volumétrica.',
  },
  {
    name: 'Colossus',
    image: img('gymtrack.png'),
    stack: ['React', 'TypeScript'],
    github: 'https://github.com/SJTG/Gym-Tracker-Colossus',
    description:
      'Registro de entrenamientos de fuerza. Armás rutinas por semana, anotás peso, repeticiones y RPE de cada serie, y la app lleva los cronómetros de serie y descanso y guarda el historial.',
  },
  {
    name: 'Gravitas',
    image: img('gravitas.png'),
    stack: ['React'],
    description:
      'Panel para una agencia de marketing que trabaja con estudios jurídicos: seguimiento de prospectos, agenda, métricas de campañas y reportes, con acceso por roles.',
  },
  {
    name: 'RitmoFit',
    image: img('ritmofit.png'),
    stack: ['React Native', 'Expo'],
    github: 'https://github.com/sofiacanzian/Apps_Grupo9_ReactNative',
    description:
      'App para socios de un gimnasio, hecha en grupo para la facultad: reserva de clases con cupos, credencial con QR para entrar y calificación de clases.',
  },
];

const tool = (name, file) => ({ name, image: img(`Herramientas/${file}`) });

export const toolGroups = [
  {
    label: 'Web',
    tools: [
      tool('JavaScript', 'javascript.png'),
      tool('React', 'react.png'),
      tool('HTML', 'html.png'),
      tool('CSS', 'css.png'),
    ],
  },
  {
    label: 'Backend y datos',
    tools: [
      tool('Java', 'java.png'),
      tool('Go', 'go.svg'),
      tool('Python', 'python.svg'),
      tool('SQL', 'SQL.png'),
      tool('MongoDB', 'mongodb.png'),
      tool('Redis', 'Redis.png'),
      tool('Cassandra', 'Cassandra.png'),
      tool('Neo4j', 'Neo4j.png'),
      tool('JSON', 'json.svg'),
    ],
  },
  {
    label: 'Mobile',
    tools: [tool('React Native / Expo', 'expo.png'), tool('Android Studio', 'Android.png')],
  },
  {
    label: 'Juegos y 3D',
    tools: [tool('Godot', 'godot.png'), tool('Blender', 'blender.png'), tool('Photoshop', 'photoshop.png')],
  },
  {
    label: 'IA',
    tools: [tool('Claude', 'claude.svg'), tool('Gemini', 'googlegemini.svg')],
  },
];
