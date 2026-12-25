export const DEFAULT_RAKHI_DATA = {
  senderName: "Nishanth",
  receiverName: "My Dearest Sister & Best Friend",
  sisterNickName: "Aishani",
  relation: "sister_friend",
  senderRole: "brother_friend",
  selectedRakhi: "kundan",
  selectedSweet: "kaju",
  shagunAmount: "₹2,101",
  letterTitle: "To Pakodi,",
  letterBody: "Happy Raksha Bandhan to someone who is not just a dumbass but smartass too, but my absolute best friend and 12 AM sanity check! 💖✨\n\nFrom bursting into laughter at random jokes to giving each other life advice, roasting each other's terrible decisions, and always having each other's back through thick and thin — Sodhi ekkua ayyindi ippatike, job kotti mamalni poshinchu .\n\nThank you for existing - being dumb - smart and diva. Here's to more food outings, crazy forehead jokes, and an unbreakable bond. 🤚🏻 Challaga undu",
  vows: [
    { id: 1, text: "I promise to always be your emergency call whenever you need backup, advice, or a good rant 🛡️", checked: true },
    { id: 2, text: "I promise unlimited food sharing rights (fries tax will be waived occasionally) 🍟", checked: true },
    { id: 3, text: "I promise never to expose your embarrassing secrets to the group without a 24-hr notice 🤫", checked: true },
    { id: 4, text: "I promise mandatory coffee & chai gossip sessions whenever life gets stressful ☕", checked: true },
    { id: 5, text: "I promise unconditional support, pure friendship, and eternal sibling protection forever ❤️", checked: true }
  ],
  memories: [
    {
      id: 1,
      image: "/assets/sister_friend_photo.jpg",
      caption: "Partners in Crime & 10/10 Sibling Energy! 👍✨",
      date: "Forever Vibe",
      tag: "Best Moments"
    },
    {
      id: 2,
      image: "/assets/devil_horns.jpg",
      caption: "Literally born a cute little devil 😈🔥",
      date: "Devil Horns Era",
      tag: "Pure Menace"
    },
    {
      id: 3,
      image: "/assets/goofy_face.jpg",
      caption: "Convinced that this is her resting face 😂",
      date: "100% Drama",
      tag: "Signature Face"
    },
    {
      id: 4,
      image: "/assets/childhood_photo.jpg",
      caption: "The original walker champion with Dhoni the monkey 🐒",
      date: "Childhood Peak",
      tag: "Tiny Menace"
    }
  ],
  quiz: [
    {
      id: 1,
      question: "Who is mom's secret favorite between Nishanth & Aishani?",
      optionA: "Nishanth (The golden boy 😇)",
      optionB: "Aishani (Always pampered 👑)",
      funnyResponse: "Truth is, mom loves whoever isn't arguing right now! 😂"
    },
    {
      id: 2,
      question: "Who steals the last slice of pizza / midnight snacks?",
      optionA: "Nishanth (Midnight fridge raider 🕵️)",
      optionB: "Aishani (Snack hoarder 🍫)",
      funnyResponse: "The empty chocolate wrappers tell no lies! 🍦"
    },
    {
      id: 3,
      question: "Who takes longer to reply to messages?",
      optionA: "Nishanth (Seen 3 days ago ⏳)",
      optionB: "Aishani (Busy in her own world 💅)",
      funnyResponse: "Still typing... estimated reply time: 48 hours! 📱"
    },
    {
      id: 4,
      question: "Who starts dramatic fake fights over the TV remote?",
      optionA: "Nishanth (Oscar-level drama 🎭)",
      optionB: "Aishani (Master of emotional blackmail 🏆)",
      funnyResponse: "Bollywood directors need to hire us for their next blockbuster! 🎬"
    }
  ]
};

export const RAKHI_DESIGNS = [
  {
    id: "kundan",
    name: "Royal Kundan Rakhi",
    subtitle: "Auspicious gold and crimson jewel motif",
    color: "from-amber-400 via-rose-500 to-amber-600",
    badge: "Most Popular",
    icon: "💎"
  },
  {
    id: "rudraksha",
    name: "Sacred Rudraksha",
    subtitle: "Divine protection with auspicious beads",
    color: "from-amber-600 via-yellow-700 to-amber-900",
    badge: "Traditional",
    icon: "📿"
  },
  {
    id: "cartoon",
    name: "Cute Sibling Mascot",
    subtitle: "Playful design for your cute partner-in-crime",
    color: "from-pink-400 via-purple-400 to-indigo-500",
    badge: "Playful",
    icon: "🧸"
  },
  {
    id: "golden",
    name: "Zari Peacock Feather",
    subtitle: "Intricate golden thread with royal elegance",
    color: "from-emerald-400 via-teal-500 to-amber-400",
    badge: "Premium",
    icon: "🦚"
  }
];

export const SWEET_OPTIONS = [
  {
    id: "laddoo",
    name: "Motichoor Laddoo",
    emoji: "🟡",
    desc: "Sweet, melt-in-mouth golden goodness"
  },
  {
    id: "kaju",
    name: "Kaju Katli",
    emoji: "🔶",
    desc: "Silver-foiled cashew royal delicacy"
  },
  {
    id: "gulabjamun",
    name: "Gulab Jamun",
    emoji: "🟤",
    desc: "Warm syrup-soaked heavenly delight"
  },
  {
    id: "jalebi",
    name: "Crispy Jalebi",
    emoji: "🌀",
    desc: "Golden crispy saffron spirals"
  }
];
