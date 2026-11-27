import { asset } from '../utils/assets';

export interface GalleryTab {
  id: string;
  tabLabel: string;
  emoji: string;
  title: string;
  subtitle: string;
  gif: string;
  actionButtonText: string;
  actionReaction: string;
  isDualKneel?: boolean;
  duduKneelGif?: string;
  bubuFacingGif?: string;
  pattingGif?: string;
  dairyMilkImage?: string;
  clickedGif?: string;
  emotionalComfortGif?: string;
  reverseTitle?: string;
  reverseSubtitle?: string;
  clickedButtonText?: string;
  clickedReaction?: string;
}

export interface ApologyConfig {
  recipientName: string;
  senderName: string;
  apologyTitle: string;
  apologySubtitle: string;
  bubuDuduImage: string;
  yesButtonLabel: string;
  noButtonPleas: string[];
  noButtonFinalLabel: string;
  game: {
    title: string;
    subtitle: string;
    maxSmashes: number;
    quotes: string[];
    completeMessage: string;
    backButtonLabel: string;
  };
  celebrationTabs: GalleryTab[];
  celebration: {
    whatsappMessage: string;
    whatsappButtonLabel: string;
    restartButtonLabel: string;
  };
}

export const CONFIG: ApologyConfig = {
  recipientName: 'Gori',
  senderName: 'Omkar',
  apologyTitle: 'I am so so sorry! 🥺👉👈',
  apologySubtitle: 'I messed up and I really want to make you smile. Will you forgive me?',
  bubuDuduImage: asset('bubu-dudu.png'),
  yesButtonLabel: 'YES, I forgive you! 💖',
  noButtonPleas: [
    'No 💔',
    'Sorry Bubu 🥺',
    'Kuchu puchu please 🥺👉👈',
    'Maaf kardo na Gori! 💔',
    'Mela babu gussa mat ho 🧸',
    'So sorry my Bubu 💕',
    'Kuchu puchu baby please? 🥰',
    'Dudu is crying, sorry! 😭',
    'I love you so much Gori 💖',
    'Can’t catch me! 🏃‍♂️💨',
    'Meri pyari Bubu maan jao na 🥰',
    'Only YES allowed! ✨💖',
  ],
  noButtonFinalLabel: 'Sorry Bubu kuchu puchu 🥺💕',
  game: {
    title: 'Smash Dudu Game 🔨💥',
    subtitle: 'Still angry? Bonk Dudu as many times as you need to vent your rage!',
    maxSmashes: 8,
    quotes: [
      'Ouch! 🥺',
      'Bonk! 💥',
      'My bad! 😭',
      'I deserve this! 🤕',
      'Ow ow ow! 💫',
      'Still sorry! 🥺',
      'Almost forgiven? 🩹',
      'I will be the best boy ever! 🧸💕',
    ],
    completeMessage: 'All anger released! Dudu has learned his lesson! 🧸💖',
    backButtonLabel: 'Okay, I am ready to forgive 💖',
  },
  celebrationTabs: [
    {
      id: 'knees',
      tabLabel: 'Begging',
      emoji: '🙇‍♂️',
      title: 'Dudu on his knees begging Gori 🥺',
      subtitle: 'Omkar is on his knees with folded paws begging Gori for forgiveness!',
      gif: asset('gifs/dudu-kneel-hands.gif'),
      isDualKneel: true,
      duduKneelGif: asset('gifs/dudu-kneel-hands.gif'),
      bubuFacingGif: asset('gifs/bubu-arms-crossed.gif'),
      pattingGif: asset('gifs/dudu-bubu-pat.gif'),
      actionButtonText: 'Give Dudu head pats 🧸',
      clickedButtonText: 'Pat Dudu again! 🧸💕',
      reverseTitle: 'Gori gives Dudu head pats! 🥰✨',
      reverseSubtitle: 'Bubu’s hand pats Dudu gently on his little head. Dudu is so relieved!',
      actionReaction: 'Pat pat pat! Dudu feels so loved and forgiven! 🥺💖',
      clickedReaction: 'Extra head pats delivered! Dudu’s heart is melting! 🥰🧸',
    },
    {
      id: 'kisses',
      tabLabel: 'Kisses',
      emoji: '💋',
      title: 'Dudu giving kisses to Bubu! 💋',
      subtitle: 'Omkar showering Gori with a million soft kisses until she smiles!',
      gif: asset('gifs/dudu-kiss-bubu.gif'),
      clickedGif: asset('gifs/bubu-kiss-dudu.gif'),
      actionButtonText: 'Send a Smooch back to Dudu 💖',
      clickedButtonText: 'Send more smooches! 💋',
      reverseTitle: 'Role Reversed! Bubu kisses Dudu! 💋🥰',
      reverseSubtitle: 'Gori gave sweet kisses right back to Omkar on his cheek!',
      actionReaction: 'Smooch delivered right back to Dudu! 🥰💋',
      clickedReaction: 'Million kisses back! Dudu is blushing red! 😳💋',
    },
    {
      id: 'hugs',
      tabLabel: 'Big Hugs',
      emoji: '🫂',
      title: 'Dudu giving hugs to Bubu! 🫂',
      subtitle: 'Omkar wrapping both arms around Gori in the warmest cuddle!',
      gif: asset('gifs/dudu-hug-bubu.gif'),
      clickedGif: asset('gifs/bubu-hug-dudu.gif'),
      actionButtonText: 'Give Dudu a hug back 🤗',
      clickedButtonText: 'Squeeze even tighter! 🫂',
      reverseTitle: 'Bubu gives a warm hug to Dudu! 🫂💖',
      reverseSubtitle: 'Gori wrapped her arms around Omkar in the coziest bear hug ever!',
      actionReaction: 'Squished into the coziest bear cuddle ever! 🧸💕',
      clickedReaction: 'Maximum cozy hug squeeze! Never letting go! 🫂✨',
    },
    {
      id: 'treats',
      tabLabel: 'Treats',
      emoji: '🍫',
      title: 'Dairy Milk (Fruit & Nut) for Gori! 🍫😋',
      subtitle: 'Gori’s favorite Cadbury Dairy Milk Fruit & Nut chocolate bar is 100% on Omkar!',
      gif: asset('gifs/snack-treat.gif'),
      dairyMilkImage: asset('dairymilk-fruit-and-nut.png'),
      clickedGif: asset('gifs/bubu-eating-treat.gif'),
      actionButtonText: 'Claim Dairy Milk (Fruit & Nut) 🍫😋',
      clickedButtonText: 'Claim another Dairy Milk! 🍫',
      reverseTitle: 'Dairy Milk Given to Bubu! 🍫🥰',
      reverseSubtitle: 'Cadbury Dairy Milk (Fruit & Nut) given to Gori! Bubu is happily munching in chocolate paradise!',
      actionReaction: 'Cadbury Dairy Milk (Fruit & Nut) given to Gori! 🍫😋 Happy munching!',
      clickedReaction: 'Extra Dairy Milk Fruit & Nut bar opened! Gori’s chocolate stash is infinite! 🍫💖',
    },
    {
      id: 'forever',
      tabLabel: 'Forever',
      emoji: '💖',
      title: 'Lock in Love Forever! 🔒💖',
      subtitle: 'Official besties, partners in crime, and forever lovers!',
      gif: asset('gifs/love-forever.gif'),
      clickedGif: asset('gifs/kiss-head-bed.gif'),
      emotionalComfortGif: asset('gifs/bubu-dudu-wipe-tears.gif'),
      actionButtonText: 'Lock in Love 🔒💖',
      clickedButtonText: 'Hug & Kiss on head again 🥺💋',
      reverseTitle: 'Dudu kisses Bubu on the head! 🥺💖',
      reverseSubtitle: 'Sitting together, Dudu gently kisses Gori on the head while she gets all emotional with happy tears!',
      actionReaction: 'Dudu kisses Gori on the head! Gori is all emotional with happy tears! 🥺💖',
      clickedReaction: 'More gentle head kisses and cuddles for emotional Gori! 🥺💕',
    },
  ],
  celebration: {
    whatsappMessage:
      'Hey {senderName}, I saw your cute Bubu & Dudu app and I officially forgive you! 🥰 Make sure you honor all the kisses, hugs, and treats now! 🧸💕',
    whatsappButtonLabel: 'Send Love on WhatsApp 💌',
    restartButtonLabel: 'Start Over 🔄',
  },
};
