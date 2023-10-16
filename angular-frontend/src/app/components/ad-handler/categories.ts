/*
let apartment = {
  name: 'Appartamento',
  title: 'Appartamento feature',
  group: [
    {
      name: 'classe_energetica',
      title: 'Classe energetica',
      options: ['A', 'B', 'C', 'D', 'E'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'residenziale',
      title: 'Residenziale',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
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
      name: 'tot_piani',
      title: 'Totale piani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'anno_costruzione',
      title: 'Anno costruzione',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vani',
      title: 'Numero vani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'arredato',
      title: 'Arredato',
      options: ['SI', 'NO', 'PARZIALMENTE'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'spese_condominio',
      title: 'Spese_condominio',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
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
      name: 'num_camere',
      title: 'Numero camere',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_bagni',
      title: 'Numero bagni',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_terrazzi',
      title: 'Numero terrazzi',
      options: ['ZERO', 'UNO', 'DUE', 'TRE', 'QUATRO', 'PIU_DI_QUATRO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'riscaldamento',
      title: 'Riscaldamento',
      options: ['AUTONOMO', 'CENTRALIZZATO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'climatizzazione',
      title: 'Climatizzazione',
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
    {
      name: 'posto_auto',
      title: 'Posto auto',
      options: ['SI_COPERTO', 'SI_SCOPERTO', 'NO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
  ],
};

let attic = {
  name: 'Attico',
  title: 'Attico/mansarda feature',
  group: [
    {
      name: 'classe_energetica',
      title: 'Classe energetica',
      options: ['A', 'B', 'C', 'D', 'E'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'residenziale',
      title: 'Residenziale',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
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
      name: 'tot_piani',
      title: 'Totale piani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'anno_costruzione',
      title: 'Anno costruzione',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vani',
      title: 'Numero vani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'arredato',
      title: 'Arredato',
      options: ['SI', 'NO', 'PARZIALMENTE'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'spese_condominio',
      title: 'Spese_condominio',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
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
      name: 'num_camere',
      title: 'Numero camere',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_bagni',
      title: 'Numero bagni',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_terrazzi',
      title: 'Numero terrazzi',
      options: ['ZERO', 'UNO', 'DUE', 'TRE', 'QUATRO', 'PIU_DI_QUATRO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'riscaldamento',
      title: 'Riscaldamento',
      options: ['AUTONOMO', 'CENTRALIZZATO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'climatizzazione',
      title: 'Climatizzazione',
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
    {
      name: 'posto_auto',
      title: 'Posto auto',
      options: ['SI_COPERTO', 'SI_SCOPERTO', 'NO'],
      value: null,
      type: 'select',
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
      name: 'classe_energetica',
      title: 'Classe energetica',
      options: ['A', 'B', 'C', 'D', 'E'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'residenziale',
      title: 'Residenziale',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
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
      name: 'tot_piani',
      title: 'Totale piani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'anno_costruzione',
      title: 'Anno costruzione',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vani',
      title: 'Numero vani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'arredato',
      title: 'Arredato',
      options: ['SI', 'NO', 'PARZIALMENTE'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'spese_condominio',
      title: 'Spese_condominio',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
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
      name: 'num_camere',
      title: 'Numero camere',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_bagni',
      title: 'Numero bagni',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_terrazzi',
      title: 'Numero terrazzi',
      options: ['ZERO', 'UNO', 'DUE', 'TRE', 'QUATRO', 'PIU_DI_QUATRO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'riscaldamento',
      title: 'Riscaldamento',
      options: ['AUTONOMO', 'CENTRALIZZATO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'climatizzazione',
      title: 'Climatizzazione',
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
    {
      name: 'posto_auto',
      title: 'Posto auto',
      options: ['SI_COPERTO', 'SI_SCOPERTO', 'NO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'unita_abitatitive',
      title: 'Unita abitatitive',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
  ],
};

let ruralHouse = {
  name: 'Rustico casale',
  title: 'Rustico casale feature',
  group: [
    {
      name: 'classe_energetica',
      title: 'Classe energetica',
      options: ['A', 'B', 'C', 'D', 'E'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'residenziale',
      title: 'Residenziale',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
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
      name: 'tot_piani',
      title: 'Totale piani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'anno_costruzione',
      title: 'Anno costruzione',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vani',
      title: 'Numero vani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'arredato',
      title: 'Arredato',
      options: ['SI', 'NO', 'PARZIALMENTE'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'spese_condominio',
      title: 'Spese_condominio',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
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
      name: 'num_camere',
      title: 'Numero camere',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_bagni',
      title: 'Numero bagni',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_terrazzi',
      title: 'Numero terrazzi',
      options: ['ZERO', 'UNO', 'DUE', 'TRE', 'QUATRO', 'PIU_DI_QUATRO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'riscaldamento',
      title: 'Riscaldamento',
      options: ['AUTONOMO', 'CENTRALIZZATO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'climatizzazione',
      title: 'Climatizzazione',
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
    {
      name: 'posto_auto',
      title: 'Posto auto',
      options: ['SI_COPERTO', 'SI_SCOPERTO', 'NO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'unita_abitatitive',
      title: 'Unita abitatitive',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
  ],
};

let commercial = {
  name: 'Negozio / Locale commerciale',
  title: 'Negozio / Locale commerciale feature',
  group: [
    {
      name: 'classe_energetica',
      title: 'Classe energetica',
      options: ['A', 'B', 'C', 'D', 'E'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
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
      name: 'tot_piani',
      title: 'Totale piani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'anno_costruzione',
      title: 'Anno costruzione',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vani',
      title: 'Numero vani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'arredato',
      title: 'Arredato',
      options: ['SI', 'NO', 'PARZIALMENTE'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'num_camere',
      title: 'Numero camere',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_bagni',
      title: 'Numero bagni',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_terrazzi',
      title: 'Numero terrazzi',
      options: ['ZERO', 'UNO', 'DUE', 'TRE', 'QUATRO', 'PIU_DI_QUATRO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'riscaldamento',
      title: 'Riscaldamento',
      options: ['AUTONOMO', 'CENTRALIZZATO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'climatizzazione',
      title: 'Climatizzazione',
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
      name: 'altezza_soffitti',
      title: 'Altezza soffitti',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vetrine_strada',
      title: 'Numero vetrine strada',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'metri_vetrine_lineari',
      title: 'Metri vetrine lineari',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'bagno_disabili',
      title: 'Bagno_disabili',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'ultima_attivita',
      title: 'Ultima attivita',
      options: [
        'UFFICIO',
        'NEGOZIO_AL_DETTAGLIO',
        'RISTORANTE',
        'BAR_PUB',
        'MAGAZZINO',
        'SPAZIO_POLIFUNZIONALE',
        'STUDIO_MEDICO',
        'CENTRO_FITNESS',
        'NEGOZIO_ALIMENTARI',
        'SALA_RICEVIMENTI',
        'ALTRO',
      ],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
  ],
};

let office = {
  name: 'Ufficio / Studio',
  title: 'Ufficio / Studio feature',
  group: [
    {
      name: 'classe_energetica',
      title: 'Classe energetica',
      options: ['A', 'B', 'C', 'D', 'E'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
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
      name: 'tot_piani',
      title: 'Totale piani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'anno_costruzione',
      title: 'Anno costruzione',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vani',
      title: 'Numero vani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'arredato',
      title: 'Arredato',
      options: ['SI', 'NO', 'PARZIALMENTE'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'num_camere',
      title: 'Numero camere',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_bagni',
      title: 'Numero bagni',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_terrazzi',
      title: 'Numero terrazzi',
      options: ['ZERO', 'UNO', 'DUE', 'TRE', 'QUATRO', 'PIU_DI_QUATRO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'riscaldamento',
      title: 'Riscaldamento',
      options: ['AUTONOMO', 'CENTRALIZZATO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'climatizzazione',
      title: 'Climatizzazione',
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
      name: 'altezza_soffitti',
      title: 'Altezza soffitti',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vetrine_strada',
      title: 'Numero vetrine strada',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'metri_vetrine_lineari',
      title: 'Metri vetrine lineari',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'disposizione_interni',
      title: 'Disposizione interni',
      options: ['DIVISI_DA_PARETI', 'OPEN_SPACE'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
  ],
};

let garage = {
  name: 'Garage / Box auto',
  title: 'Garage / Box auto feature',
  group: [
    {
      name: 'anno_costruzione',
      title: 'Anno costruzione',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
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
    {
      name: 'posto_auto',
      title: 'Posto auto',
      options: ['SI_COPERTO', 'SI_SCOPERTO', 'NO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'capienza_auto',
      title: 'Capienza auto',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'capienza_moto',
      title: 'Capienza moto',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'larghezza_porta',
      title: 'Larghezza porta:',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
  ],
};

let villa = {
  name: 'Villa / Viletta',
  title: 'Villa / Viletta feature',
  group: [
    {
      name: 'classe_energetica',
      title: 'Classe energetica',
      options: ['A', 'B', 'C', 'D', 'E'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'residenziale',
      title: 'Residenziale',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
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
      name: 'tot_piani',
      title: 'Totale piani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'anno_costruzione',
      title: 'Anno costruzione',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vani',
      title: 'Numero vani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'arredato',
      title: 'Arredato',
      options: ['SI', 'NO', 'PARZIALMENTE'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'spese_condominio',
      title: 'Spese_condominio',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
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
      name: 'num_camere',
      title: 'Numero camere',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_bagni',
      title: 'Numero bagni',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_terrazzi',
      title: 'Numero terrazzi',
      options: ['ZERO', 'UNO', 'DUE', 'TRE', 'QUATRO', 'PIU_DI_QUATRO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'riscaldamento',
      title: 'Riscaldamento',
      options: ['AUTONOMO', 'CENTRALIZZATO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'climatizzazione',
      title: 'Climatizzazione',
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
    {
      name: 'posto_auto',
      title: 'Posto auto',
      options: ['SI_COPERTO', 'SI_SCOPERTO', 'NO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'unita_abitatitive',
      title: 'Unita abitatitive',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
  ],
};

let shed = {
  name: 'Cappannone',
  title: 'Cappannone feature',
  group: [
    {
      name: 'classe_energetica',
      title: 'Classe energetica',
      options: ['A', 'B', 'C', 'D', 'E'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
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
      name: 'tot_piani',
      title: 'Totale piani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'anno_costruzione',
      title: 'Anno costruzione',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'riscaldamento',
      title: 'Riscaldamento',
      options: ['AUTONOMO', 'CENTRALIZZATO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'climatizzazione',
      title: 'Climatizzazione',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'altezza_soffitti',
      title: 'Altezza soffitti',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vetrine_strada',
      title: 'Numero vetrine strada',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'metri_vetrine_lineari',
      title: 'Metri vetrine lineari',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_campate',
      title: 'Numero campate',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'tipo_campate',
      title: 'Tipo campate',
      options: ['CON_PILASTRI', 'SENZA_PILASTRI'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'altezza_sottotrave',
      title: 'Altezza sottotrave',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
  ],
};

let loft = {
  name: 'Loft',
  title: 'Loft feature',
  group: [
    {
      name: 'classe_energetica',
      title: 'Classe energetica',
      options: ['A', 'B', 'C', 'D', 'E'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'residenziale',
      title: 'Residenziale',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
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
      name: 'tot_piani',
      title: 'Totale piani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'anno_costruzione',
      title: 'Anno costruzione',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vani',
      title: 'Numero vani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'arredato',
      title: 'Arredato',
      options: ['SI', 'NO', 'PARZIALMENTE'],
      value: null,
      type: 'select',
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
      name: 'num_camere',
      title: 'Numero camere',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_bagni',
      title: 'Numero bagni',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_terrazzi',
      title: 'Numero terrazzi',
      options: ['ZERO', 'UNO', 'DUE', 'TRE', 'QUATRO', 'PIU_DI_QUATRO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'riscaldamento',
      title: 'Riscaldamento',
      options: ['AUTONOMO', 'CENTRALIZZATO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'climatizzazione',
      title: 'Climatizzazione',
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
    {
      name: 'posto_auto',
      title: 'Posto auto',
      options: ['SI_COPERTO', 'SI_SCOPERTO', 'NO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
  ],
};

let warehouse = {
  name: 'Magazzino',
  title: 'Magazzino feature',
  group: [
    {
      name: 'classe_energetica',
      title: 'Classe energetica',
      options: ['A', 'B', 'C', 'D', 'E'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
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
      name: 'tot_piani',
      title: 'Totale piani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'anno_costruzione',
      title: 'Anno costruzione',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vani',
      title: 'Numero vani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
  ],
};

let farmland = {
  name: 'Terreno agricolo',
  title: 'Terreno agricolo feature',
  group: [
    {
      name: 'dislivello',
      title: 'Dislivello',
      options: ['NESSUNO', 'LEGGERO', 'MODERATO', 'FORTE'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'accesso_strada',
      title: 'Accesso strada',
      options: ['NON_PRESENTE', 'STERRATO', 'ASFALTATO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'altezza_edificabile',
      title: 'Altezza edificabile',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'area_edificabile',
      title: 'Area edificabile',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'qualifica_urbanistica',
      title: 'Qualifica urbanistica',
      options: ['SINGOLA_UNITA', 'CONDOMINIO', 'PALAZZINA'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
  ],
};

let buildableLand = {
  name: 'Terreno edificabile',
  title: 'Terreno edificabile feature',
  group: [
    {
      name: 'dislivello',
      title: 'Dislivello',
      options: ['NESSUNO', 'LEGGERO', 'MODERATO', 'FORTE'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'accesso_strada',
      title: 'Accesso strada',
      options: ['NON_PRESENTE', 'STERRATO', 'ASFALTATO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'altezza_edificabile',
      title: 'Altezza edificabile',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'area_edificabile',
      title: 'Area edificabile',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'qualifica_urbanistica',
      title: 'Qualifica urbanistica',
      options: ['SINGOLA_UNITA', 'CONDOMINIO', 'PALAZZINA'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
  ],
};

export let commons = [
    {
      name: 'Global required',
      title: 'Luxury Listings / form advertisement',
      group: [
        {
          name: 'superficie',
          title: 'Superficie',
          type: 'number',
          value: null,
          validators: {
            required: true,
            pattern: '^[1-9]\\d*$',
          },
        },
        {
          name: 'type_superficie',
          title: 'Typo Superficie',
          options: ['m', 'm²', 'ft²', 'ac'],
          value: null,
          type: 'select',
          validators: {
            required: true,
          },
        },
        {
          name: 'prezzo',
          title: 'Prezzo',
          value: null,
          type: 'number',
          validators: {
            required: true,
            pattern: '^[1-9]\\d*$',
          },
        },
        {
          name: 'disponibilita',
          title: 'Disponibilita',
          options: ['LIBERO', 'OCCUPATO'],
          value: null,
          type: 'select',
          validators: {
            required: true,
          },
        },
        {
          name: 'dati_catastali',
          title: 'Dati catastali',
          value: '',
          type: 'textarea',
          validators: {
            required: true,
            minLength: 10,
            pattern: '^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9\\s]*$',
          },
        },
        
        {
          name: "categoria",
          title: "Categoria",
          options: [],
          value: '',
          type: "select"
          
        }
        
      ],
    },
  ];




export let categories = {
    "Appartamento": apartment, 
    "Attico mansarda": attic, 
    "Casa indipendente": indipendentHouse, 
    "Rustico casale": ruralHouse, 
    "Negozio / Locale commerciale": commercial, 
    "Ufficio / Studio": office, 
    "Garage / Box auto": garage, 
    "Villa / Viletta": villa, 
    "Capannone": shed, 
    "Loft": loft, 
    "Magazzino": warehouse, 
    "Terreno agricolo": farmland, 
    "Terreno edificabile": buildableLand
}

*/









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
          pattern: '^[a-zA-Z\\s]+$'
        },
      },
      {
        name: 'provincia',
        title: 'Provincia',
        type: 'text',
        value: null,
        readonly: '',
        validators: {
        },
      },
      {
        name: 'regione',
        title: 'Regione',
        type: 'text',
        value: null,
        readonly: '',
        validators: {
        },
      },
      {
        name: 'cap',
        title: 'Cap',
        type: 'text',
        value: null,
        readonly: '',
        validators: {
        },
      },
      {
        name: 'via',
        title: 'Inserisci la via',
        type: 'text',
        value: null,
        validators: {
          required: true,
          pattern: '^[a-zA-Z\\s]+$'
        },
      },
      {
        name: 'civico',
        title: 'Inserisci il numero civico',
        type: 'text',
        value: null,
        validators: {
          required: true,
          pattern: '^[0-9]+$'
        },
      }
    ]
  }
];



// caratteristiche globali
export let characteristics = [
  {
    name: 'characteristics',
    title: 'Caratteristiche',
    group: [
      {
        name: 'superficie',
        title: 'Superficie',
        type: 'number',
        value: null,
        validators: {
          required: true,
          pattern: '^[1-9]\\d*$',
        },
      },
      {
        name: 'type_superficie',
        title: 'Typo Superficie',
        options: ['m', 'm²', 'ft²', 'ac'],
        value: null,
        type: 'select',
        validators: {
          required: true,
        },
      },
      {
        name: 'dati_catastali',
        title: 'Dati catastali',
        value: '',
        type: 'textarea',
        validators: {
          required: true,
          minLength: 10,
          pattern: '^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9\\s]*$',
        },
      },
    ]
  }
];


// caratteristiche in base alla categoria dell'immobile
let apartment = {
  name: 'Appartamento',
  title: 'Appartamento feature',
  group: [
    {
      name: 'classe_energetica',
      title: 'Classe energetica',
      options: ['A', 'B', 'C', 'D', 'E'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'residenziale',
      title: 'Residenziale',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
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
      name: 'tot_piani',
      title: 'Totale piani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'anno_costruzione',
      title: 'Anno costruzione',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vani',
      title: 'Numero vani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'arredato',
      title: 'Arredato',
      options: ['SI', 'NO', 'PARZIALMENTE'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'spese_condominio',
      title: 'Spese_condominio',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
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
      name: 'num_camere',
      title: 'Numero camere',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_bagni',
      title: 'Numero bagni',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_terrazzi',
      title: 'Numero terrazzi',
      options: ['ZERO', 'UNO', 'DUE', 'TRE', 'QUATRO', 'PIU_DI_QUATRO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'riscaldamento',
      title: 'Riscaldamento',
      options: ['AUTONOMO', 'CENTRALIZZATO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'climatizzazione',
      title: 'Climatizzazione',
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
    {
      name: 'posto_auto',
      title: 'Posto auto',
      options: ['SI_COPERTO', 'SI_SCOPERTO', 'NO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
  ],
};

let attic = {
  name: 'Attico',
  title: 'Attico/mansarda feature',
  group: [
    {
      name: 'classe_energetica',
      title: 'Classe energetica',
      options: ['A', 'B', 'C', 'D', 'E'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'residenziale',
      title: 'Residenziale',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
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
      name: 'tot_piani',
      title: 'Totale piani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'anno_costruzione',
      title: 'Anno costruzione',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vani',
      title: 'Numero vani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'arredato',
      title: 'Arredato',
      options: ['SI', 'NO', 'PARZIALMENTE'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'spese_condominio',
      title: 'Spese_condominio',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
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
      name: 'num_camere',
      title: 'Numero camere',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_bagni',
      title: 'Numero bagni',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_terrazzi',
      title: 'Numero terrazzi',
      options: ['ZERO', 'UNO', 'DUE', 'TRE', 'QUATRO', 'PIU_DI_QUATRO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'riscaldamento',
      title: 'Riscaldamento',
      options: ['AUTONOMO', 'CENTRALIZZATO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'climatizzazione',
      title: 'Climatizzazione',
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
    {
      name: 'posto_auto',
      title: 'Posto auto',
      options: ['SI_COPERTO', 'SI_SCOPERTO', 'NO'],
      value: null,
      type: 'select',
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
      name: 'classe_energetica',
      title: 'Classe energetica',
      options: ['A', 'B', 'C', 'D', 'E'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'residenziale',
      title: 'Residenziale',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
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
      name: 'tot_piani',
      title: 'Totale piani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'anno_costruzione',
      title: 'Anno costruzione',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vani',
      title: 'Numero vani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'arredato',
      title: 'Arredato',
      options: ['SI', 'NO', 'PARZIALMENTE'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'spese_condominio',
      title: 'Spese_condominio',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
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
      name: 'num_camere',
      title: 'Numero camere',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_bagni',
      title: 'Numero bagni',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_terrazzi',
      title: 'Numero terrazzi',
      options: ['ZERO', 'UNO', 'DUE', 'TRE', 'QUATRO', 'PIU_DI_QUATRO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'riscaldamento',
      title: 'Riscaldamento',
      options: ['AUTONOMO', 'CENTRALIZZATO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'climatizzazione',
      title: 'Climatizzazione',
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
    {
      name: 'posto_auto',
      title: 'Posto auto',
      options: ['SI_COPERTO', 'SI_SCOPERTO', 'NO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'unita_abitatitive',
      title: 'Unita abitatitive',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
  ],
};

let ruralHouse = {
  name: 'Rustico casale',
  title: 'Rustico casale feature',
  group: [
    {
      name: 'classe_energetica',
      title: 'Classe energetica',
      options: ['A', 'B', 'C', 'D', 'E'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'residenziale',
      title: 'Residenziale',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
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
      name: 'tot_piani',
      title: 'Totale piani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'anno_costruzione',
      title: 'Anno costruzione',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vani',
      title: 'Numero vani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'arredato',
      title: 'Arredato',
      options: ['SI', 'NO', 'PARZIALMENTE'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'spese_condominio',
      title: 'Spese_condominio',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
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
      name: 'num_camere',
      title: 'Numero camere',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_bagni',
      title: 'Numero bagni',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_terrazzi',
      title: 'Numero terrazzi',
      options: ['ZERO', 'UNO', 'DUE', 'TRE', 'QUATRO', 'PIU_DI_QUATRO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'riscaldamento',
      title: 'Riscaldamento',
      options: ['AUTONOMO', 'CENTRALIZZATO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'climatizzazione',
      title: 'Climatizzazione',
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
    {
      name: 'posto_auto',
      title: 'Posto auto',
      options: ['SI_COPERTO', 'SI_SCOPERTO', 'NO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'unita_abitatitive',
      title: 'Unita abitatitive',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
  ],
};

let commercial = {
  name: 'Negozio / Locale commerciale',
  title: 'Negozio / Locale commerciale feature',
  group: [
    {
      name: 'classe_energetica',
      title: 'Classe energetica',
      options: ['A', 'B', 'C', 'D', 'E'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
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
      name: 'tot_piani',
      title: 'Totale piani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'anno_costruzione',
      title: 'Anno costruzione',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vani',
      title: 'Numero vani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'arredato',
      title: 'Arredato',
      options: ['SI', 'NO', 'PARZIALMENTE'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'num_camere',
      title: 'Numero camere',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_bagni',
      title: 'Numero bagni',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_terrazzi',
      title: 'Numero terrazzi',
      options: ['ZERO', 'UNO', 'DUE', 'TRE', 'QUATRO', 'PIU_DI_QUATRO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'riscaldamento',
      title: 'Riscaldamento',
      options: ['AUTONOMO', 'CENTRALIZZATO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'climatizzazione',
      title: 'Climatizzazione',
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
      name: 'altezza_soffitti',
      title: 'Altezza soffitti',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vetrine_strada',
      title: 'Numero vetrine strada',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'metri_vetrine_lineari',
      title: 'Metri vetrine lineari',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'bagno_disabili',
      title: 'Bagno_disabili',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'ultima_attivita',
      title: 'Ultima attivita',
      options: [
        'UFFICIO',
        'NEGOZIO_AL_DETTAGLIO',
        'RISTORANTE',
        'BAR_PUB',
        'MAGAZZINO',
        'SPAZIO_POLIFUNZIONALE',
        'STUDIO_MEDICO',
        'CENTRO_FITNESS',
        'NEGOZIO_ALIMENTARI',
        'SALA_RICEVIMENTI',
        'ALTRO',
      ],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
  ],
};

let office = {
  name: 'Ufficio / Studio',
  title: 'Ufficio / Studio feature',
  group: [
    {
      name: 'classe_energetica',
      title: 'Classe energetica',
      options: ['A', 'B', 'C', 'D', 'E'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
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
      name: 'tot_piani',
      title: 'Totale piani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'anno_costruzione',
      title: 'Anno costruzione',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vani',
      title: 'Numero vani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'arredato',
      title: 'Arredato',
      options: ['SI', 'NO', 'PARZIALMENTE'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'num_camere',
      title: 'Numero camere',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_bagni',
      title: 'Numero bagni',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_terrazzi',
      title: 'Numero terrazzi',
      options: ['ZERO', 'UNO', 'DUE', 'TRE', 'QUATRO', 'PIU_DI_QUATRO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'riscaldamento',
      title: 'Riscaldamento',
      options: ['AUTONOMO', 'CENTRALIZZATO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'climatizzazione',
      title: 'Climatizzazione',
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
      name: 'altezza_soffitti',
      title: 'Altezza soffitti',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vetrine_strada',
      title: 'Numero vetrine strada',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'metri_vetrine_lineari',
      title: 'Metri vetrine lineari',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'disposizione_interni',
      title: 'Disposizione interni',
      options: ['DIVISI_DA_PARETI', 'OPEN_SPACE'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
  ],
};

let garage = {
  name: 'Garage / Box auto',
  title: 'Garage / Box auto feature',
  group: [
    {
      name: 'anno_costruzione',
      title: 'Anno costruzione',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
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
    {
      name: 'posto_auto',
      title: 'Posto auto',
      options: ['SI_COPERTO', 'SI_SCOPERTO', 'NO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'capienza_auto',
      title: 'Capienza auto',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'capienza_moto',
      title: 'Capienza moto',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'larghezza_porta',
      title: 'Larghezza porta:',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
  ],
};

let villa = {
  name: 'Villa / Viletta',
  title: 'Villa / Viletta feature',
  group: [
    {
      name: 'classe_energetica',
      title: 'Classe energetica',
      options: ['A', 'B', 'C', 'D', 'E'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'residenziale',
      title: 'Residenziale',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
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
      name: 'tot_piani',
      title: 'Totale piani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'anno_costruzione',
      title: 'Anno costruzione',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vani',
      title: 'Numero vani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'arredato',
      title: 'Arredato',
      options: ['SI', 'NO', 'PARZIALMENTE'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'spese_condominio',
      title: 'Spese_condominio',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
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
      name: 'num_camere',
      title: 'Numero camere',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_bagni',
      title: 'Numero bagni',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_terrazzi',
      title: 'Numero terrazzi',
      options: ['ZERO', 'UNO', 'DUE', 'TRE', 'QUATRO', 'PIU_DI_QUATRO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'riscaldamento',
      title: 'Riscaldamento',
      options: ['AUTONOMO', 'CENTRALIZZATO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'climatizzazione',
      title: 'Climatizzazione',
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
    {
      name: 'posto_auto',
      title: 'Posto auto',
      options: ['SI_COPERTO', 'SI_SCOPERTO', 'NO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'unita_abitatitive',
      title: 'Unita abitatitive',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
  ],
};

let shed = {
  name: 'Cappannone',
  title: 'Cappannone feature',
  group: [
    {
      name: 'classe_energetica',
      title: 'Classe energetica',
      options: ['A', 'B', 'C', 'D', 'E'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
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
      name: 'tot_piani',
      title: 'Totale piani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'anno_costruzione',
      title: 'Anno costruzione',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'riscaldamento',
      title: 'Riscaldamento',
      options: ['AUTONOMO', 'CENTRALIZZATO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'climatizzazione',
      title: 'Climatizzazione',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
    {
      name: 'altezza_soffitti',
      title: 'Altezza soffitti',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vetrine_strada',
      title: 'Numero vetrine strada',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'metri_vetrine_lineari',
      title: 'Metri vetrine lineari',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_campate',
      title: 'Numero campate',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'tipo_campate',
      title: 'Tipo campate',
      options: ['CON_PILASTRI', 'SENZA_PILASTRI'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'altezza_sottotrave',
      title: 'Altezza sottotrave',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
  ],
};

let loft = {
  name: 'Loft',
  title: 'Loft feature',
  group: [
    {
      name: 'classe_energetica',
      title: 'Classe energetica',
      options: ['A', 'B', 'C', 'D', 'E'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'residenziale',
      title: 'Residenziale',
      value: false,
      type: 'checkbox',
      validators: {
        required: true,
      },
    },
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
      name: 'tot_piani',
      title: 'Totale piani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'anno_costruzione',
      title: 'Anno costruzione',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vani',
      title: 'Numero vani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'arredato',
      title: 'Arredato',
      options: ['SI', 'NO', 'PARZIALMENTE'],
      value: null,
      type: 'select',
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
      name: 'num_camere',
      title: 'Numero camere',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_bagni',
      title: 'Numero bagni',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_terrazzi',
      title: 'Numero terrazzi',
      options: ['ZERO', 'UNO', 'DUE', 'TRE', 'QUATRO', 'PIU_DI_QUATRO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'riscaldamento',
      title: 'Riscaldamento',
      options: ['AUTONOMO', 'CENTRALIZZATO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'climatizzazione',
      title: 'Climatizzazione',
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
    {
      name: 'posto_auto',
      title: 'Posto auto',
      options: ['SI_COPERTO', 'SI_SCOPERTO', 'NO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
  ],
};

let warehouse = {
  name: 'Magazzino',
  title: 'Magazzino feature',
  group: [
    {
      name: 'classe_energetica',
      title: 'Classe energetica',
      options: ['A', 'B', 'C', 'D', 'E'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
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
      name: 'tot_piani',
      title: 'Totale piani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'anno_costruzione',
      title: 'Anno costruzione',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'num_vani',
      title: 'Numero vani',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
  ],
};

let farmland = {
  name: 'Terreno agricolo',
  title: 'Terreno agricolo feature',
  group: [
    {
      name: 'dislivello',
      title: 'Dislivello',
      options: ['NESSUNO', 'LEGGERO', 'MODERATO', 'FORTE'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'accesso_strada',
      title: 'Accesso strada',
      options: ['NON_PRESENTE', 'STERRATO', 'ASFALTATO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'altezza_edificabile',
      title: 'Altezza edificabile',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'area_edificabile',
      title: 'Area edificabile',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'qualifica_urbanistica',
      title: 'Qualifica urbanistica',
      options: ['SINGOLA_UNITA', 'CONDOMINIO', 'PALAZZINA'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
  ],
};

let buildableLand = {
  name: 'Terreno edificabile',
  title: 'Terreno edificabile feature',
  group: [
    {
      name: 'dislivello',
      title: 'Dislivello',
      options: ['NESSUNO', 'LEGGERO', 'MODERATO', 'FORTE'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'accesso_strada',
      title: 'Accesso strada',
      options: ['NON_PRESENTE', 'STERRATO', 'ASFALTATO'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
    {
      name: 'altezza_edificabile',
      title: 'Altezza edificabile',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'area_edificabile',
      title: 'Area edificabile',
      value: null,
      type: 'number',
      validators: {
        required: true,
        pattern: '^[1-9]\\d*$',
      },
    },
    {
      name: 'qualifica_urbanistica',
      title: 'Qualifica urbanistica',
      options: ['SINGOLA_UNITA', 'CONDOMINIO', 'PALAZZINA'],
      value: null,
      type: 'select',
      validators: {
        required: true,
      },
    },
  ],
};




export let categories = {
  "Appartamento": apartment, 
  "Attico mansarda": attic, 
  "Casa indipendente": indipendentHouse, 
  "Rustico casale": ruralHouse, 
  "Negozio / Locale commerciale": commercial, 
  "Ufficio / Studio": office, 
  "Garage / Box auto": garage, 
  "Villa / Viletta": villa, 
  "Capannone": shed, 
  "Loft": loft, 
  "Magazzino": warehouse, 
  "Terreno agricolo": farmland, 
  "Terreno edificabile": buildableLand
}


// prezzo e costi globali
export let price = [
  {
    name: 'price',
    title: 'Prezzo e costi',
    group: [
      {
        name: 'prezzo',
        title: 'Prezzo',
        value: null,
        type: 'number',
        validators: {
          required: true,
          pattern: '^[1-9]\\d*$',
        },
      },
      {
        name: 'disponibilita',
        title: 'Disponibilita',
        options: ['LIBERO', 'OCCUPATO'],
        value: null,
        type: 'select',
        validators: {
          required: true,
        },
      }
      
    ],
  },
];







// agenzia o privato? inserizione 
export let advertisement = [
  {
    name: 'advertisementAgen',
    title: 'Caratteristiche inserizione',
    group: [
      ,
      {
        name: 'agenzia',
        title: 'Agenzia',
        value: false,
        type: 'checkbox',
        validators: {
          required: true,
        },
      }
      
    ]
  }
];




// Caratteristiche inserizione privato
export let advertisementPriv = [
  {
    name: 'advertisementPriv',
    title: 'Caratteristiche inserizione',
    group: [
      {
        name: 'descrizione',
        title: 'Descrizione',
        value: '',
        type: 'textarea',
        validators: {
          required: true,
          minLength: 10,
          pattern: '^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9\\s]*$',
        },
      },
       {
        name: 'stato',
        title: 'Stato',
        options: ['ATTIVO', 'SOSPESO', 'CHIUSO'],
        value: null,
        type: 'select',
        validators: {
          required: true,
        },
      },
       {
        name: 'inserizione',
        title: 'Inserizione',
        value: null,
        type: 'date',
        validators: {
          required: true,
        },
      },
      {
        name: 'type',
        title: 'Typo Inserizione',
        options: ['AFFITTO', 'VENDITA', 'ASTA'],
        value: null,
        type: 'select',
        validators: {
          required: true,
        },
      },
      {
        name: 'cauzione',
        title: 'Cauzione',
        type: 'number',
        value: null,
        validators: {
          required: true,
          pattern: '^[1-9][0-9]*([,.][0-9]+)?$'
        },
      }
      
    ]
  }
];


// Caratteristiche inserizione pagenzia
export let advertisementAgen = [
  {
    name: 'advertisementAgen',
    title: 'Caratteristiche inserizione',
    group: [
      ,
      {
        name: 'agenzia',
        title: 'Agenzia',
        value: false,
        type: 'checkbox',
        validators: {
          required: true,
        },
      },
      {
        name: 'percentuale_agenzia',
        title: 'Percentuale Agenzia',
        type: 'number',
        value: null,
        validators: {
          required: true,
          pattern: '^[1-9]\\d*$',
        },
      },
      {
        name: 'url_agenzia',
        title: 'URL agenzia',
        type: 'text',
        value: null,
        validators: {
          required: true,
        },
      },
      {
        name: 'img_logo',
        title: 'Logo',
        type: 'string',
        value: null,
        validators: {
          required: true
        },
      },
      
    ]
  }
];








// foto immobile
export let immagini = [
  {
    name: 'images',
    title: 'Foto e planimetrie',
    group: [
      {
        name: 'picByte',
        title: 'Foto',
        value: null,
        type: 'string[]',
        validators: {
          required: true,
          minLength: 1
        },
      }
    ],
  },
];


/*
    creato_da: User;
    categoria: Categoria;
    immobile: Immobile;
    img_logo: string;
*/



// Contatti
export let contacts = [
  {
    name: 'contacts',
    title: 'Contatti',
    group: [
      {
        name: 'nome_contatto',
        title: 'Nome contatto',
        type: 'text',
        value: null,
        validators: {
          required: true,
          pattern: '^[a-zA-Z\\s]+$'
        },
      },
      {
        name: 'numero_telefono',
        title: 'Numero di telefono',
        type: 'text',
        value: null,
        validators: {
          required: true,
          "pattern": "^[0-9]+$"
        },
      },
      {
        email_contatto: {
          name: 'email_contatto',
          title: 'Email contatto',
          type: 'email',
          value: null,
          validators: {
            required: true,
            pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$'
          }
      }
    }  
    ],
  }
];



/*


// Contatti
export let user = [
  {
    name: 'create_for',
    title: 'Creato da',
    group: [
      {
        name: 'name',
        title: 'Nome',
        type: 'text',
        value: null,
        validators: {
          required: true,
          pattern: '^[a-zA-Z\\s]+$'
        },
      },
    ],
  }
];

*/