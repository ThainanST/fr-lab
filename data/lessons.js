// Single JS data source for browsers (works over file:// and http://)
window.LESSONS_DATA = {
  "site": {
    "title": "Mes Leçons de Français",
    "description": "Diálogos A1 com traduções e exercícios",
    "defaultRate": 0.9
  },
  "lessons": [
    {
      "id": "lesson-1",
      "number": 1,
      "slug": "se-presenter",
      "title": "Se Présenter",
      "level": "A1",
      "lang": "fr",
      "metaDescription": "Saudações básicas e como se apresentar em francês.",
      "status": "published",
      "cards": {
        "title": "Se Présenter",
        "description": "Aprenda saudações básicas, nomes e como iniciar uma conversa casual."
      },
      "dialogue": [
        { "id": "1.0", "speaker": "Thomas", "role": 1, "text": "Salut ! Je m'appelle Thomas. Comment tu t'appelles ?", "translation": "Oi! Eu me chamo Thomas. Como você se chama?" },
        { "id": "1.1", "speaker": "Sophie", "role": 2, "text": "Salut Thomas ! Moi, c'est Sophie. Enchantée.", "translation": "Oi Thomas! Eu sou a Sophie. Prazer em te conhecer." },
        { "id": "1.2", "speaker": "Thomas", "role": 1, "text": "Enchanté, Sophie. Est-ce que tu es française ?", "translation": "Prazer, Sophie. Você é francesa?" },
        { "id": "1.3", "speaker": "Sophie", "role": 2, "text": "Oui, je suis de Lyon. Et toi, tu habites où ?", "translation": "Sim, eu sou de Lyon. E você, onde você mora?" },
        { "id": "1.4", "speaker": "Thomas", "role": 1, "text": "J'habite à Paris maintenant, mais je suis canadien.", "translation": "Eu moro em Paris agora, mas eu sou canadense." },
        { "id": "1.5", "speaker": "Sophie", "role": 2, "text": "Oh, c'est super ! Bienvenue ici alors.", "translation": "Oh, que legal! Bem-vindo aqui então." }
      ],
      "grammar": {
        "sections": [
          { "title": "Verbes", "items": [ { "fr": "S'appeler", "pt": "Chamar-se" }, { "fr": "Être", "pt": "Ser / Estar" }, { "fr": "Habiter", "pt": "Morar" } ] },
          { "title": "Vocabulaire", "items": [ { "fr": "Enchanté(e)", "pt": "Prazer em conhecer" }, { "fr": "Comment ?", "pt": "Como?" }, { "fr": "Où ?", "pt": "Onde?" } ] }
        ]
      },
      "createdAt": "2026-01-08"
    },
    {
      "id": "lesson-2",
      "number": 2,
      "slug": "nombres-et-argent",
      "title": "Nombres et Argent",
      "level": "A1",
      "lang": "fr",
      "metaDescription": "Números e vocabulário para compras.",
      "status": "published",
      "cards": {
        "title": "Nombres et Argent",
        "description": "Pratique números, preços e vocabulário para compras e pagamentos."
      },
      "dialogue": [
        { "id": "2.0", "speaker": "Thomas", "role": 1, "text": "Bonjour Sophie ! Combien coûtent ces oranges ?", "translation": "Bom dia Sophie! Quanto custam estas laranjas?" },
        { "id": "2.1", "speaker": "Sophie", "role": 2, "text": "Elles coûtent trois euros le kilo. C'est un bon prix.", "translation": "Elas custam três euros o quilo. É um bom preço." },
        { "id": "2.2", "speaker": "Thomas", "role": 1, "text": "D'accord. Je prends deux kilos, s'il vous plaît.", "translation": "Tudo bem. Eu levo dois quilos, por favor." },
        { "id": "2.3", "speaker": "Sophie", "role": 2, "text": "Ça fait six euros. Est-ce que tu as de la monnaie ?", "translation": "Isso dá seis euros. Você tem troco (moedas)?" },
        { "id": "2.4", "speaker": "Thomas", "role": 1, "text": "Non, j'ai seulement un billet de cinquante euros.", "translation": "Não, eu tenho apenas uma nota de cinquenta euros." },
        { "id": "2.5", "speaker": "Sophie", "role": 2, "text": "Pas de problème, je peux te rendre quarante-quatre euros.", "translation": "Sem problema, eu posso te devolver quarenta e quatro euros." }
      ],
      "grammar": { "sections": [] },
      "createdAt": "2026-01-08"
    },
    {
      "id": "lesson-3",
      "number": 3,
      "slug": "directions",
      "title": "Directions",
      "level": "A1",
      "lang": "fr",
      "metaDescription": "Como pedir e entender direções na cidade.",
      "status": "published",
      "cards": {
        "title": "Directions",
        "description": "Como pedir informações de localização e entender direções na cidade."
      },
      "dialogue": [
        { "id": "3.0", "speaker": "Thomas", "role": 1, "text": "Pardon Sophie, je suis perdu. Où est la station de métro ?", "translation": "Com licença Sophie, estou perdido. Onde fica a estação de metrô?" },
        { "id": "3.1", "speaker": "Sophie", "role": 2, "text": "C'est facile ! Continue tout droit jusqu'au feu rouge.", "translation": "É fácil! Continue direto até o semáforo." },
        { "id": "3.2", "speaker": "Thomas", "role": 1, "text": "Et après le feu, est-ce que je dois tourner à gauche ?", "translation": "E depois do sinal, eu devo virar à esquerda?" },
        { "id": "3.3", "speaker": "Sophie", "role": 2, "text": "Non, tourne à droite. La station est juste à côté de la banque.", "translation": "Não, vire à direita. A estação é logo ao lado do banco." }
      ],
      "grammar": { "sections": [] },
      "createdAt": "2026-01-08"
    },
    {
      "id": "lesson-4",
      "number": 4,
      "slug": "au-restaurant",
      "title": "Restaurant / Café",
      "level": "A1",
      "lang": "fr",
      "metaDescription": "Pedir no restaurante, pedir a conta, pagar.",
      "status": "published",
      "cards": {
        "title": "Restaurant",
        "description": "Diálogos sobre como fazer pedidos e interagir em cafés."
      },
      "dialogue": [
        { "id": "4.0", "speaker": "Serveur", "role": 1, "text": "Bonjour ! Une table pour combien ?", "translation": "Bom dia! Uma mesa para quantas pessoas?" },
        { "id": "4.1", "speaker": "Client", "role": 2, "text": "Bonjour. Pour deux personnes, s'il vous plaît.", "translation": "Bom dia. Para duas pessoas, por favor." },
        { "id": "4.2", "speaker": "Serveur", "role": 1, "text": "Voici la carte. Voulez-vous quelque chose à boire ?", "translation": "Aqui está o cardápio. Você quer algo para beber?" },
        { "id": "4.3", "speaker": "Client", "role": 2, "text": "Oui, un café et un verre d'eau, s'il vous plaît.", "translation": "Sim, um café e um copo de água, por favor." },
        { "id": "4.4", "speaker": "Serveur", "role": 1, "text": "Très bien. Vous désirez commander maintenant ?", "translation": "Muito bem. Deseja pedir agora?" },
        { "id": "4.5", "speaker": "Client", "role": 2, "text": "Je voudrais une salade et une soupe, s'il vous plaît.", "translation": "Eu gostaria de uma salada e uma sopa, por favor." },
        { "id": "4.6", "speaker": "Serveur", "role": 1, "text": "Très bien. C'est noté. Bon appétit !", "translation": "Muito bem. Está anotado. Bom apetite!" },
        { "id": "4.7", "speaker": "Client", "role": 2, "text": "L'addition, s'il vous plaît.", "translation": "A conta, por favor." },
        { "id": "4.8", "speaker": "Serveur", "role": 1, "text": "Voilà l'addition. Voulez-vous payer en espèces ou par carte ?", "translation": "Aqui está a conta. Deseja pagar em dinheiro ou no cartão?" },
        { "id": "4.9", "speaker": "Client", "role": 2, "text": "Par carte, merci.", "translation": "No cartão, obrigado." }
      ],
      "grammar": { "sections": [] },
      "createdAt": "2026-01-08"
    }
  ]
};
