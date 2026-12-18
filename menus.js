/* Catalogue des menus : ajoutez autant de niveaux que nécessaire.
   Chaque entrée possède un titre, une page HTML de présentation et,
   au choix, une URL externe ou un tableau d'enfants « children ».
   Les identifiants doivent être uniques. */
window.PORTAIL_MENUS = [
  { id: 'langues', title: 'Langues', icon: 'languages', page: 'presentations/langues.html', children: [
    { id: 'cartes-memoire', title: 'Cartes mémoire', icon: 'cards', page: 'presentations/cartes-memoire.html', url: 'https://flashcards.techno-melh.xyz/' }
  ]},
  { id: 'technologie', title: 'Technologie et sciences', icon: 'science', page: 'presentations/technologie.html', children: [
    { id: 'vectorisation', title: 'Vectorisation images', icon: 'vector', page: 'presentations/vectorisation.html', url: 'https://vectorisation.techno-melh.xyz/' },
    { id: 'fablab', title: 'Créations Fablab', icon: 'tools', page: 'presentations/fablab.html', children: [
      { id: 'photophores', title: 'Photophores', icon: 'lantern', page: 'presentations/photophores.html', url: 'https://techno-melh-xyz.github.io/photophore/' },
      { id: 'boites-rangement', title: 'Boites de rangement', icon: 'cube', page: 'presentations/boites-rangement.html', url: 'https://techno-melh-xyz.github.io/boites-rangement/' }
    ]},
    { id: 'modelisation', title: 'Modélisation 3D', icon: 'cube', page: 'presentations/modelisation.html', url: 'https://modelisation-3d.techno-melh.fr/' }
  ]},
  { id: 'ia', title: 'IA', icon: 'ai', page: 'presentations/ia.html', children: [
    { id: 'chatbot-melh', title: 'Chatbot des Loges', icon: 'chat', page: 'presentations/chatbot-melh.html', url: 'https://techno-melh-xyz.github.io/chatbot-melh/' },
    { id: 'simulateur-llm', title: 'Comparateur de modèles LLM', icon: 'compare', page: 'presentations/simulateur-llm.html', url: 'https://techno-melh-xyz.github.io/simulateur-llm/' },
    { id: 'tokeniseur', title: 'Comparateur de Tokeniseur', icon: 'tokens', page: 'presentations/tokeniseur.html', url: 'https://techno-melh-xyz.github.io/tokeniseur/' },
    { id: 'analyseur-sentiments', title: 'Analyseur de sentiments', icon: 'sentiment', page: 'presentations/analyseur-sentiments.html', url: 'https://techno-melh-xyz.github.io/analyseur-sentiments/' },
    { id: 'classification-images', title: 'Classificateur de photos', icon: 'photo', page: 'presentations/classification-images.html', url: 'https://techno-melh-xyz.github.io/classification-images/' }
  ]},
  { id: 'arts', title: 'Arts', icon: 'palette', page: 'presentations/arts.html', children: [
    // Ajouter ici la propriété url lorsque l’adresse de Pixel art sera connue.
    { id: 'pixel-art', title: 'Pixel art', icon: 'pixels', page: 'presentations/pixel-art.html' }
  ]},
  { id: 'eleves', title: 'Élèves', icon: 'students', page: 'presentations/eleves.html', children: [] },
  { id: 'divers', title: 'Divers', icon: 'grid', page: 'presentations/divers.html', children: [
    { id: 'gestion-classe', title: 'Gestion de classe', icon: 'students', page: 'presentations/gestion-classe.html', url: 'https://techno-melh-xyz.github.io/gestion-classe/' }
  ]}
];
