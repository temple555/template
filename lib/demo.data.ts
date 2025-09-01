// All the demo data that used as fallbacks when there's nothing in the dataset yet

export const title = 'Blog.'

export const description = [
  {
    _key: '9f1a629887fd',
    _type: 'block',
    children: [
      {
        _key: '4a58edd077880',
        _type: 'span',
        marks: [],
        text: 'A statically generated blog example using ',
      },
      {
        _key: '4a58edd077881',
        _type: 'span',
        marks: ['ec5b66c9b1e0'],
        text: 'Next.js',
      },
      {
        _key: '4a58edd077882',
        _type: 'span',
        marks: [],
        text: ' and ',
      },
      {
        _key: '4a58edd077883',
        _type: 'span',
        marks: ['1f8991913ea8'],
        text: 'Sanity',
      },
      {
        _key: '4a58edd077884',
        _type: 'span',
        marks: [],
        text: '.',
      },
    ],
    markDefs: [
      {
        _key: 'ec5b66c9b1e0',
        _type: 'link',
        href: 'https://nextjs.org/',
      },
      {
        _key: '1f8991913ea8',
        _type: 'link',
        href: 'https://sanity.io/',
      },
    ],
    style: 'normal',
  },
]

export const ogImageTitle = 'A Next.js Blog with a Native Authoring Experience'

export const appliances = [
  {
    _type: 'appliance',
    _id: 'c789a0f7-0973-4519-9a32-9442657a8293',
    title: 'Lavadora de Carga Frontal',
    slug: 'lavadora-de-carga-frontal',
    coverImage: {
      _type: 'image',
      url: 'https://source.unsplash.com/random/800x600?washing-machine',
    },
    excerpt: 'Una lavadora de alta eficiencia con múltiples ciclos de lavado.',
  },
  {
    _type: 'appliance',
    _id: 'f5d3b3f4-b96a-4b0e-9f3b-6e7e4e1e0a2a',
    title: 'Refrigerador de dos puertas',
    slug: 'refrigerador-de-dos-puertas',
    coverImage: {
      _type: 'image',
      url: 'https://source.unsplash.com/random/800x600?refrigerator',
    },
    excerpt: 'Un refrigerador espacioso con dispensador de agua y hielo.',
  },
  {
    _type: 'appliance',
    _id: 'a1b2c3d4-e5f6-7890-1234-567890abcdef',
    title: 'Horno de microondas',
    slug: 'horno-de-microondas',
    coverImage: {
      _type: 'image',
      url: 'https://source.unsplash.com/random/800x600?microwave',
    },
    excerpt: 'Un horno de microondas compacto con 10 niveles de potencia.',
  },
]
