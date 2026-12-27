export interface ChatMessage {
  id: string;
  own: boolean;
  text: string;
  time: string;
  edited?: boolean;
  deleted?: boolean;
}

export interface Conversation {
  id: string;
  name: string;
  description: string;
  unread: number;
  ended?: boolean;
  time: string;
  messages: ChatMessage[];
}

export const CONVERSATIONS: Conversation[] = [
  {
    id: "hugo",
    name: "Hugo Lefèvre",
    description: "Suivi depuis septembre · Programme force, semaine 6",
    unread: 0,
    time: "18:21",
    messages: [
      {
        id: "h1",
        own: false,
        time: "18:02",
        text: "Séance terminée ! Squat à 110 kg, 5 séries de 5.",
      },
      {
        id: "h2",
        own: false,
        time: "18:02",
        text: "Par contre j'ai senti une gêne au genou gauche sur la dernière série.",
      },
      {
        id: "h3",
        own: true,
        time: "18:10",
        text: "Bien joué pour la séance ! C'est une douleur vive ou plutôt une tension ?",
      },
      { id: "h4", own: false, time: "18:14", text: "", deleted: true },
      { id: "h5", own: false, time: "18:15", text: "Plutôt une tension, ça passe en marchant." },
      {
        id: "h6",
        own: true,
        time: "18:20",
        edited: true,
        text: "Ok. Regarde le placement des genoux ici : https://vulcan.app/exercices/squat",
      },
      {
        id: "h7",
        own: true,
        time: "18:21",
        text: "On garde 110 kg jeudi. Dis-moi si la gêne revient.",
      },
    ],
  },
  {
    id: "ines",
    name: "Inès Garnier",
    description: "Suivi depuis octobre · Programme remise en forme",
    unread: 2,
    time: "17:41",
    messages: [
      { id: "i1", own: true, time: "09:12", text: "Comment s'est passée la séance d'hier ?" },
      { id: "i2", own: false, time: "17:40", text: "Très bien, j'ai tenu les 4 tours !" },
      { id: "i3", own: false, time: "17:41", text: "J'ai décalé la séance de demain à 7 h." },
    ],
  },
  {
    id: "theo",
    name: "Théo Morel",
    description: "Suivi depuis juin · Programme hypertrophie",
    unread: 0,
    time: "15:08",
    messages: [{ id: "t1", own: true, time: "15:08", text: "Pense à filmer ta dernière série." }],
  },
  {
    id: "sarah",
    name: "Sarah Benali",
    description: "Nouvelle cliente · Programme découverte",
    unread: 1,
    time: "Hier",
    messages: [
      { id: "s1", own: false, time: "Hier", text: "Merci pour le programme, je commence lundi !" },
    ],
  },
  {
    id: "emma",
    name: "Emma Durand",
    description: "Suivi terminé le 12 décembre",
    unread: 0,
    ended: true,
    time: "12 déc.",
    messages: [
      {
        id: "e1",
        own: false,
        time: "10:12",
        text: "Dernière séance du cycle validée. Merci pour ces six mois !",
      },
      {
        id: "e2",
        own: true,
        time: "10:30",
        text: "Merci à toi Emma, quel chemin parcouru. Bonne continuation !",
      },
    ],
  },
];
