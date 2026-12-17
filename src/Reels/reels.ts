import type { Scene } from "./scenes";
import type { Theme } from "./theme";

// Every reel in the "Reels" folder of the Studio. Card slugs match the
// product slugs on elderberrieblue.com, and the photos in public/cards.
// Render them all with: npm run render:reels

export type ReelSpec = { id: string; theme: Theme; scenes: Scene[] };

const BUY: Scene = { type: "buy" };
const END: Scene = { type: "end" };

const spotlight = (
  id: string,
  theme: Theme,
  slug: string,
  label: string,
  note: string,
  extra: Scene[] = [],
): ReelSpec => ({
  id,
  theme,
  scenes: [
    { type: "card", slug, label, note, hands: true },
    ...extra,
    BUY,
    END,
  ],
});

export const REELS: ReelSpec[] = [
  // --- collections ---------------------------------------------------
  {
    id: "christmas-print-tonight",
    theme: "blue",
    scenes: [
      {
        type: "title",
        kicker: "Forgotten someone?",
        title: "Christmas cards you can print tonight",
        cards: [
          "holly-wreath-christmas-card",
          "red-truck-christmas-card",
          "christmas-tree-card-jolly-and-bright",
        ],
        dur: 90,
      },
      {
        type: "carousel",
        caption: "Pick your favourite",
        cards: [
          { slug: "holly-wreath-christmas-card", label: "Have a holly jolly Christmas" },
          { slug: "gingham-christmas-tree-card", label: "Merry Christmas and Happy New Year" },
          { slug: "red-truck-christmas-card", label: "Beginning to look a lot like Christmas" },
          { slug: "mistletoe-geese-christmas-card", label: "Meet me under the mistletoe" },
          { slug: "christmas-tree-card-jolly-and-bright", label: "Jolly and bright" },
          { slug: "nativity-christmas-card-starry-night", label: "For unto us a child is born" },
          { slug: "nativity-christmas-card-snowy-stable", label: "A snowy stable nativity" },
        ],
      },
      { type: "print", slug: "holly-wreath-christmas-card" },
      BUY,
      { type: "end", line: "No post, no waiting, no last posting dates" },
    ],
  },
  {
    id: "kids-birthdays-ages",
    theme: "gingham",
    scenes: [
      {
        type: "title",
        kicker: "Turning 1, 2, 3 or 4?",
        title: "Little birthday cards",
        sub: "For ages one to four, for girls and boys",
      },
      { type: "age", n: "1", label: "Today you are one", cards: ["first-birthday-card-girl", "first-birthday-card-boy"] },
      { type: "age", n: "2", label: "Today you are two", cards: ["second-birthday-card-squirrel", "second-birthday-card-star"] },
      { type: "age", n: "3", label: "Today you are three", cards: ["third-birthday-card-mouse", "third-birthday-card-monkey"] },
      { type: "age", n: "4", label: "Today you are four", cards: ["fourth-birthday-card-butterfly", "fourth-birthday-card-shark"] },
      BUY,
      END,
    ],
  },
  {
    id: "new-baby-collection",
    theme: "cream",
    scenes: [
      {
        type: "title",
        kicker: "For brand new arrivals",
        title: "New baby cards",
        sub: "Welcome the newest little one the same day you hear the news",
      },
      {
        type: "fan",
        caption: "Welcome, little one",
        cards: [
          "new-baby-girl-card",
          "stork-baby-girl-card",
          "welcome-sweet-baby-card",
          "new-mum-card",
          "new-baby-boy-card",
        ],
        sub: "Watercolour geese, storks and teddies",
      },
      { type: "card", slug: "new-baby-boy-card", label: "Welcome little one", note: "In blue stripes, or pink for a girl", hands: true },
      { type: "card", slug: "stork-baby-girl-card", label: "Your little girl is here", note: "A stork with a special delivery" },
      BUY,
      END,
    ],
  },
  {
    id: "baptism-collection",
    theme: "blue",
    scenes: [
      {
        type: "title",
        kicker: "Blessings on your baptism day",
        title: "Baptism and christening cards",
        sub: "Each one with a Bible verse",
      },
      {
        type: "grid",
        caption: "Four to choose from",
        cards: [
          "baptism-card-ocean-wave",
          "baptism-card-dove",
          "baptism-card-floral-cross",
          "baptism-card-bold-wave",
        ],
      },
      { type: "card", slug: "baptism-card-ocean-wave", label: "Ocean wave", note: "Romans 15:13", hands: true },
      { type: "card", slug: "baptism-card-floral-cross", label: "Floral cross", note: "Psalm 139:14" },
      BUY,
      END,
    ],
  },
  {
    id: "pun-cards",
    theme: "blush",
    scenes: [
      {
        type: "title",
        kicker: "For people who love a pun",
        title: "Our punniest cards",
        cards: ["berry-happy-birthday-card", "youre-my-jam-card", "bunny-birthday-card"],
      },
      { type: "pun", pun: "Berry", rest: "happy birthday to you", slug: "berry-happy-birthday-card" },
      { type: "pun", pun: "Hoppy", rest: "birthday!", slug: "bunny-birthday-card" },
      { type: "pun", pun: "Quacking", rest: "birthday!", slug: "quacking-birthday-card" },
      { type: "pun", pun: "Jam", rest: "you're my", slug: "youre-my-jam-card" },
      { type: "pun", pun: "Bunch", rest: "thanks a", slug: "thanks-a-bunch-card" },
      BUY,
      END,
    ],
  },
  {
    id: "thank-you-collection",
    theme: "sage",
    scenes: [
      {
        type: "title",
        kicker: "Say it properly",
        title: "Thank you cards",
        sub: "For friends, carers, neighbours and teachers",
      },
      {
        type: "carousel",
        caption: "Thank you, thank you",
        cards: [
          { slug: "thank-you-card-youre-the-best", label: "You're the best" },
          { slug: "thanks-a-bunch-card", label: "Thanks a bunch" },
          { slug: "eucalyptus-thank-you-card", label: "Eucalyptus wreath" },
          { slug: "wildflower-wreath-thank-you-card", label: "Thank you for everything" },
          { slug: "teacher-thank-you-card-apple", label: "For a teacher" },
          { slug: "teacher-thank-you-card-geese", label: "I've learnt so much with you" },
        ],
      },
      BUY,
      END,
    ],
  },
  {
    id: "love-and-weddings",
    theme: "blush",
    scenes: [
      {
        type: "title",
        kicker: "Engagements, weddings and anniversaries",
        title: "Cards for the happy couple",
      },
      {
        type: "fan",
        caption: "Love is in the air",
        cards: [
          "engagement-card-forget-me-not",
          "engagement-card-paint-a-future",
          "floral-wedding-card",
          "beach-wedding-card",
          "still-falling-for-you-anniversary-card",
        ],
      },
      { type: "card", slug: "floral-wedding-card", label: "Here's to forever", note: "Bride and groom under a rose arch", hands: true },
      { type: "card", slug: "beach-wedding-card", label: "Congratulations to you both", note: "For a wedding by the sea" },
      BUY,
      END,
    ],
  },
  {
    id: "valentines",
    theme: "blush",
    scenes: [
      {
        type: "title",
        kicker: "Valentine's Day, 14 February",
        title: "Cards for your favourite person",
      },
      {
        type: "versus",
        question: "Which would you send?",
        a: { slug: "youre-my-jam-card", label: "You're my jam" },
        b: { slug: "still-falling-for-you-anniversary-card", label: "Still falling for you" },
      },
      { type: "pun", pun: "Jam", rest: "you're my", slug: "youre-my-jam-card" },
      BUY,
      END,
    ],
  },
  {
    id: "pregnancy-announcements",
    theme: "gingham",
    scenes: [
      {
        type: "title",
        kicker: "Got some big news?",
        title: "Tell them with a card",
        sub: "Pregnancy announcement cards",
      },
      {
        type: "versus",
        question: "How will you tell them?",
        a: { slug: "pregnancy-announcement-card-penguins", label: "We're having a baby" },
        b: { slug: "grandparents-pregnancy-announcement-card", label: "Upgraded to grandparents" },
      },
      { type: "card", slug: "grandparents-pregnancy-announcement-card", label: "You're being upgraded", note: "For the soon-to-be grandparents", hands: true },
      BUY,
      END,
    ],
  },
  {
    id: "big-moments",
    theme: "cream",
    scenes: [
      {
        type: "title",
        kicker: "Graduations, new homes and fresh starts",
        title: "Big moments deserve a card",
      },
      {
        type: "carousel",
        caption: "Well done, you",
        cards: [
          { slug: "graduation-card", label: "Happy graduation day" },
          { slug: "good-luck-university-card", label: "All the best at university" },
          { slug: "new-home-card-hermit-crab", label: "Happy moving day" },
          { slug: "retirement-card", label: "Retirement is calling" },
        ],
      },
      BUY,
      END,
    ],
  },
  {
    id: "sympathy",
    theme: "sage",
    scenes: [
      {
        type: "title",
        kicker: "When the words are hard to find",
        title: "Sympathy cards",
        sub: "Gentle cards to let someone know you're thinking of them",
        dur: 95,
      },
      { type: "card", slug: "sympathy-card-forest", label: "I'm so sorry for your loss", note: "A quiet watercolour forest", hands: true, dur: 130 },
      { type: "card", slug: "sympathy-card-here-for-you", label: "I'm here for you", note: "A simple line drawing of a hug", dur: 100 },
      BUY,
      { type: "end", line: "Ready to print the same day, when you need it" },
    ],
  },
  {
    id: "grown-up-birthdays",
    theme: "cream",
    scenes: [
      {
        type: "title",
        kicker: "Florals, sunshine and a little cake",
        title: "Birthday cards for grown-ups",
      },
      {
        type: "grid",
        caption: "Pretty and bright",
        cards: [
          "daisy-bouquet-birthday-card",
          "blooming-birthday-card",
          "ray-of-sunshine-birthday-card",
          "daisy-birthday-card",
        ],
      },
      {
        type: "carousel",
        caption: "Or something sillier",
        cards: [
          { slug: "goose-birthday-card-time-to-celebrate", label: "Time to celebrate" },
          { slug: "big-squeeze-orange-birthday-card", label: "Sending you a big squeeze" },
          { slug: "berry-happy-birthday-card", label: "A berry happy birthday" },
          { slug: "woodland-birthday-card", label: "A little birdie told me" },
        ],
      },
      BUY,
      END,
    ],
  },
  {
    id: "animal-birthdays",
    theme: "gingham",
    scenes: [
      {
        type: "title",
        kicker: "For little ones who love animals",
        title: "Animal birthday cards",
        cards: ["dinosaur-birthday-card", "bunny-birthday-card", "third-birthday-card-monkey"],
      },
      {
        type: "carousel",
        caption: "Who's your favourite?",
        cards: [
          { slug: "dinosaur-birthday-card", label: "Triceratops with balloons" },
          { slug: "bunny-birthday-card", label: "Have a hoppy birthday" },
          { slug: "third-birthday-card-monkey", label: "Cheeky monkey" },
          { slug: "fourth-birthday-card-shark", label: "Sharks under the sea" },
          { slug: "fourth-birthday-card-butterfly", label: "Butterflies" },
          { slug: "third-birthday-card-mouse", label: "Mouse with balloons" },
          { slug: "woodland-birthday-card", label: "Woodland friends" },
        ],
      },
      BUY,
      END,
    ],
  },
  {
    id: "card-bundles",
    theme: "blue",
    scenes: [
      {
        type: "title",
        kicker: "Our card bundles",
        title: "Five cards, one download",
        sub: "Stock up once and you're sorted for the year",
      },
      { type: "photo", src: "cards/birthday-card-bundle.webp", label: "Birthday bundle", note: "Oranges, florals, sunshine and berries" },
      { type: "photo", src: "cards/new-baby-card-bundle.webp", label: "New baby bundle", note: "Five watercolour baby cards" },
      { type: "photo", src: "cards/pun-card-bundle.webp", label: "Pun bundle", note: "For birthdays, love and Father's Day" },
      BUY,
      END,
    ],
  },

  // --- how to buy ----------------------------------------------------
  {
    id: "how-to-buy-website",
    theme: "cream",
    scenes: [
      {
        type: "title",
        kicker: "It only takes a minute",
        title: "How to buy on our website",
        sub: "elderberrieblue.com",
      },
      { type: "phone", slug: "berry-happy-birthday-card", name: "A Berry Happy Birthday Card" },
      { type: "print", slug: "berry-happy-birthday-card" },
      { type: "end", line: "Nothing in the post, so it's ready the same day" },
    ],
  },
  {
    id: "how-to-buy-etsy",
    theme: "gingham",
    scenes: [
      {
        type: "title",
        kicker: "Shopping on Etsy?",
        title: "How to buy our cards on Etsy",
      },
      { type: "step", n: 1, title: "Search ElderberrieBlue", text: "In the Etsy app or on the Etsy website" },
      { type: "step", n: 2, title: "Pick a card and buy", text: "Every card is a printable instant download", slug: "quacking-birthday-card" },
      { type: "step", n: 3, title: "Download your PDF", text: "Find it under Purchases. Etsy emails you a link too." },
      { type: "step", n: 4, title: "Print and fold", text: "Print at 100% on A4 card, then fold down the centre", slug: "dinosaur-birthday-card" },
      END,
    ],
  },
  {
    id: "print-and-fold",
    theme: "blue",
    scenes: [
      {
        type: "title",
        kicker: "No post, no waiting",
        title: "From PDF to card in minutes",
      },
      { type: "print", slug: "dinosaur-birthday-card" },
      { type: "print", slug: "floral-wedding-card", dur: 165 },
      BUY,
      END,
    ],
  },

  // --- this or that ---------------------------------------------------
  {
    id: "this-or-that-birthday",
    theme: "blush",
    scenes: [
      {
        type: "versus",
        question: "Which would you send?",
        a: { slug: "berry-happy-birthday-card", label: "A berry happy birthday" },
        b: { slug: "bunny-birthday-card", label: "Have a hoppy birthday" },
      },
      BUY,
      END,
    ],
  },
  {
    id: "this-or-that-baptism",
    theme: "blue",
    scenes: [
      {
        type: "versus",
        question: "Which baptism card?",
        a: { slug: "baptism-card-bold-wave", label: "Bold wave" },
        b: { slug: "baptism-card-dove", label: "White dove" },
      },
      BUY,
      END,
    ],
  },
  {
    id: "this-or-that-baby",
    theme: "gingham",
    scenes: [
      {
        type: "versus",
        question: "Which for a baby girl?",
        a: { slug: "new-baby-girl-card", label: "Goose in pink stripes" },
        b: { slug: "stork-baby-girl-card", label: "Stork delivery" },
      },
      BUY,
      END,
    ],
  },
  {
    id: "this-or-that-thank-you",
    theme: "sage",
    scenes: [
      {
        type: "versus",
        question: "Which thank you?",
        a: { slug: "eucalyptus-thank-you-card", label: "Eucalyptus wreath" },
        b: { slug: "thank-you-card-youre-the-best", label: "You're the best" },
      },
      BUY,
      END,
    ],
  },

  // --- single card spotlights -----------------------------------------
  spotlight("spotlight-new-baby-boy", "cream", "new-baby-boy-card", "Welcome little one", "A watercolour goose in blue stripes"),
  spotlight("spotlight-dove-baptism", "blue", "baptism-card-dove", "On your baptism", "A white dove and Psalm 139"),
  spotlight("spotlight-dinosaur", "gingham", "dinosaur-birthday-card", "A roar-some birthday card", "A triceratops with balloons", [
    { type: "print", slug: "dinosaur-birthday-card" },
  ]),
  spotlight("spotlight-retirement", "sage", "retirement-card", "Retirement is calling", "A hammock, a cat and a well-earned rest"),
  spotlight("spotlight-new-home", "cream", "new-home-card-hermit-crab", "Happy moving day", "A hermit crab with a brand new shell"),
  spotlight("spotlight-graduation", "blue", "graduation-card", "So proud of you", "For a graduation day"),
  spotlight("spotlight-teacher", "sage", "teacher-thank-you-card-geese", "Thank you, teacher", "I've learnt so much with you this year"),
  spotlight("spotlight-engagement", "blush", "engagement-card-forget-me-not", "You're engaged!", "A wreath of forget-me-nots"),
  spotlight("spotlight-anniversary", "blush", "still-falling-for-you-anniversary-card", "Still falling for you", "For an anniversary or Valentine's Day"),
  spotlight("spotlight-thank-you-for-everything", "sage", "wildflower-wreath-thank-you-card", "Thank you for everything", "For a nurse, a carer or a good friend"),
];
