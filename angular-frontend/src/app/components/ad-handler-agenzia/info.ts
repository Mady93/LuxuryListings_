export let address = [
  {
    name: 'address',
    title: 'Indirizzo',
    group: [
      {
        name: 'comune',
        title: 'Inserisci il comune',
        type: 'autocomplete',
        value: null,
        options: [],
        validators: {
          required: true,
          pattern: '^[a-zA-Z\\s]+$',
        },
      },
      {
        name: 'provincia',
        title: 'Provincia',
        type: 'text',
        value: null,
        readonly: '',
        validators: {},
      },
      {
        name: 'regione',
        title: 'Regione',
        type: 'text',
        value: null,
        readonly: '',
        validators: {},
      },
      {
        name: 'cap',
        title: 'Cap',
        type: 'text',
        value: null,
        readonly: '',
        validators: {},
      },
      {
        name: 'via',
        title: 'Inserisci la via',
        type: 'text',
        value: null,
        validators: {
          required: true,
          pattern: '^[a-zA-Z\\s]+$',
        },
      },
      {
        name: 'civico',
        title: 'Inserisci il numero civico',
        type: 'text',
        value: null,
        validators: {
          required: true,
          pattern: '^[0-9]+$',
        },
      },
    ],
  },
];

// caratteristiche globali
export let characteristics = [
  {
    name: 'characteristics',
    title: 'Caratteristiche',
    group: [
      {
        name: 'superficie',
        title: 'm²',
        type: 'number',
        value: null,
        validators: {
          required: true,
          pattern: '^[0-9]\\d*$',
        },
      }
    ],
  },
];

// caratteristiche in base alla categoria dell'immobile
let apartment = {
  name: 'Appartamento',
  title: 'Appartamento feature',
  group: [
    {
      name: 'num_piano',
      title: 'Numero Piano',
      options: [
        'INTERRATO',
        'SEMITERRATO',
        'TERRA',
        'UNO',
        'DUE',
        'TRE',
        'QUATRO',
        'CINQUE',
        'SEI',
        'SETTE',
        'OTTO',
        'NOVE',
        'DIECI',
        'PIU_DI_DIECI',
        'ATTICO',
        'ALTRO',
      ],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'ascensore',
      title: 'Ascensore',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'cucina_abitabile',
      title: 'Cucina abitabile',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'cucinotto',
      title: 'Cucinotto',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'cucina_vista',
      title: 'Cucina a vista',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'studiolo',
      title: 'Studiolo',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'ripostiglio',
      title: 'Ripostiglio',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'cantina',
      title: 'Cantina',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'garage',
      title: 'Garage',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
  ],
};

let attic = {
  name: 'Attico_mansarda',
  title: 'Attico/mansarda feature',
  group: [
    {
      name: 'num_piano',
      title: 'Numero Piano',
      options: [
        'INTERRATO',
        'SEMITERRATO',
        'TERRA',
        'UNO',
        'DUE',
        'TRE',
        'QUATRO',
        'CINQUE',
        'SEI',
        'SETTE',
        'OTTO',
        'NOVE',
        'DIECI',
        'PIU_DI_DIECI',
        'ATTICO',
        'ALTRO',
      ],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'ascensore',
      title: 'Ascensore',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'cucina_abitabile',
      title: 'Cucina abitabile',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'cucinotto',
      title: 'Cucinotto',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'cucina_vista',
      title: 'Cucina a vista',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'studiolo',
      title: 'Studiolo',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'ripostiglio',
      title: 'Ripostiglio',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'cantina',
      title: 'Cantina',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'garage',
      title: 'Garage',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
  ],
};

let indipendentHouse = {
  name: 'Casa indipendente',
  title: 'Casa indipendente feature',
  group: [
    {
      name: 'num_piano',
      title: 'Numero Piano',
      options: [
        'INTERRATO',
        'SEMITERRATO',
        'TERRA',
        'UNO',
        'DUE',
        'TRE',
        'QUATRO',
        'CINQUE',
        'SEI',
        'SETTE',
        'OTTO',
        'NOVE',
        'DIECI',
        'PIU_DI_DIECI',
        'ATTICO',
        'ALTRO',
      ],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'ascensore',
      title: 'Ascensore',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'cucina_abitabile',
      title: 'Cucina abitabile',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'cucinotto',
      title: 'Cucinotto',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'cucina_vista',
      title: 'Cucina a vista',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'studiolo',
      title: 'Studiolo',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'ripostiglio',
      title: 'Ripostiglio',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'cantina',
      title: 'Cantina',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'garage',
      title: 'Garage',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
  ],
};

let villa = {
  name: 'Villa / Viletta',
  title: 'Villa / Viletta feature',
  group: [
    {
      name: 'num_piano',
      title: 'Numero Piano',
      options: [
        'INTERRATO',
        'SEMITERRATO',
        'TERRA',
        'UNO',
        'DUE',
        'TRE',
        'QUATRO',
        'CINQUE',
        'SEI',
        'SETTE',
        'OTTO',
        'NOVE',
        'DIECI',
        'PIU_DI_DIECI',
        'ATTICO',
        'ALTRO',
      ],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'ascensore',
      title: 'Ascensore',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'cucina_abitabile',
      title: 'Cucina abitabile',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'cucinotto',
      title: 'Cucinotto',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'cucina_vista',
      title: 'Cucina a vista',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'studiolo',
      title: 'Studiolo',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'ripostiglio',
      title: 'Ripostiglio',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'cantina',
      title: 'Cantina',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'garage',
      title: 'Garage',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
  ],
};

export let categories = {
  Appartamento: apartment,
  Attico_mansarda: attic,
  Casa_indipendente: indipendentHouse,
  Villa_Viletta: villa,
};


// agenzia o privato? inserizione
export let advertisement = [
  {
    name: 'advertisement',
    title: 'Quando vuoi mettere in vendita questo immobile?',
    group: [
      {
        name: 'seleziona',
        title: 'Seleziona',
        options: ['Entro 3 mesi', 'Nei prossimi 6 mesi', 'Tra 6 o piu mesi'],
        value: null,
        type: 'select',
        validators: {
          required: true,
        },
      },
      {
        name: 'advertisementt',
        title: 'Sei proprietaria/o dell immobile?',
        group: [
          {
            name: 'seleziona',
            title: 'Seleziona',
            options: [
              'Si, unico proprietario',
              'Si, comproprietario',
              'No, familiare o rappresentante',
            ],
            value: null,
            type: 'select',
            validators: {
              required: true,
            },
          },
        ],
      },

      {
        name: 'advertisementtt',
        title: 'Lo hai già pubblicato su un altro sito?',
        group: [
          {
            name: 'seleziona',
            title: 'Seleziona',
            options: [
              'No, non ancora',
              'Si, per conto mio',
              'Si, attraverso un angenzia immobiliare',
            ],
            value: null,
            type: 'select',
            validators: {
              required: true,
            },
          },
        ],
      },



      {
        name: 'advertisementttt',
        title: 'Perché lo stai mettendo in vendita?',
        group: [
          {
            name: 'seleziona',
            title: 'Seleziona',
            options: [
              'È una seconda residenza e voglio venderla',
              'È un eredità',
              'Ho comprato / sto per comprare un altra casa',
              'Ho bisogno di liquidità per un altro progetto',
              'Mi voglio spostare in un altro quartiere, città o paese',
              'Per un divorzio',
              'Altro motivo'
            ],
            value: null,
            type: 'select',
            validators: {
              required: true,
            },
          },
        ],
      },
      
      {
        name: 'advertisementtttt',
        title: 'Qual è il prezzo di vendita desiderato?',
        group: [
          {
            name: 'prezzo',
            title: 'Prezzo',
            value: null,
            type: 'number',
            validators: {
              required: true,
              pattern: '^[0-9]\\d*$',
            },
          }
        ],
      },


    ],
  },
];

//immagini immobile
/*
export let immagini = [
  {
    name: 'images',
    title: 'Foto e planimetrie',
    group: [
      {
        name: 'picBytes',
        title: 'Foto',
        value: null,
        type: 'images',
        multiple: true, // Allow multiple image uploads
        validators: {
          required: true,
          minLength: 1,
        },
      },
    ],
  },
];*/

// Contatti
export let contacts = [
  {
    name: 'contacts',
    title: 'Inserisci i tuoi dati',
    group: [
      {
        name: 'nome_contatto',
        title: 'Nome contatto',
        type: 'text',
        value: null,
        validators: {
          required: true,
          pattern: '^[a-zA-Z\\s]+$',
        },
      },
      {
        name: 'numero_telefono',
        title: 'Numero di telefono',
        type: 'tel',
        value: null,
        validators: {
          required: true,
          pattern: '^[0-9]{10}$',
        },
      },
      {
        name: 'email_contatto',
        title: 'Email contatto',
        type: 'email',
        value: null,
        validators: {
          required: true,
          pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
        },
      },
    ],
  },
];
