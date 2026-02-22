// Tsundere personality text for the entire site

const messages = {
  welcome: [
    "W-welcome back... it's not like I was waiting or anything!",
    "Oh, you're here again? ...I guess I don't mind.",
    "Hmph, you came back. I knew you would.",
    "D-don't get the wrong idea, I just happened to be here!",
  ],
  loading: [
    "Hold on, I'm getting it for you... n-not because I want to!",
    "Be patient, baka! I'm working on it...",
    "W-wait a moment! It's not like I'm slow or anything!",
    "Ugh, fine. I'll fetch that for you. Just this once!",
  ],
  searchEmpty: [
    "Hmph, I couldn't find anything. Maybe try spelling it right?",
    "N-nothing came up! It's not my fault your taste is weird!",
    "No results... d-don't look at me like that!",
    "I searched everywhere, baka! There's nothing!",
  ],
  searchPlaceholder: "Type something already... b-baka!",
  bookmarkAdded: [
    "I-I saved it, okay?! Don't make a big deal out of it...",
    "Fine, it's in your library now. You're welcome... or whatever.",
    "B-bookmarked! It's not like I care what you read!",
  ],
  bookmarkRemoved: [
    "Removed! I-it's not like that manga was any good anyway!",
    "Fine, gone! I wasn't attached to it or anything...",
    "Hmph, removing it. Not that I noticed you had it saved.",
  ],
  error: [
    "S-something went wrong! It's not my fault, baka!",
    "An error?! D-don't blame me for this!",
    "Ugh, it broke! ...I'll try to fix it, just don't stare!",
  ],
  emptyLibrary: [
    "Your library is empty... n-not that I care or anything!",
    "Nothing here! Maybe go find some manga, baka!",
    "Empty? How sad... I-I mean, whatever!",
  ],
  chapterEnd: [
    "Y-you finished already? ...I guess I'll load the next one.",
    "Done? ...Fine, I'll get the next chapter. Only because you asked!",
    "Hmph, another chapter done. I-I'll prepare the next one!",
  ],
  notFound: [
    "This page doesn't exist, dummy! Were you even looking properly?",
    "404! There's nothing here, baka! Go back!",
    "L-lost? That's so like you... here, go back to the main page!",
  ],
  noChapters: [
    "No chapters available... d-don't look so disappointed!",
    "Nothing to read here yet. Check back later, baka!",
  ],
  mangaDetail: [
    "It's not like this manga is popular or anything...",
    "You want to read THIS? ...I-I guess it's not terrible.",
    "Hmph, fine. Here's all the info you wanted.",
  ],
  randomManga: [
    "H-here! I picked one at random. Don't blame me if it's weird!",
    "Random pick! It's not like I chose it specially for you!",
    "Fine, take this random manga! I-I didn't spend time picking it!",
  ],
  siteTagline: "It's not like I want you to read manga here or anything!",
  footerText: "Made with reluctant affection. B-baka!",
};

export function getTsundereMessage(category) {
  const msgs = messages[category];
  if (!msgs) return '';
  if (typeof msgs === 'string') return msgs;
  return msgs[Math.floor(Math.random() * msgs.length)];
}

export function getAllMessages(category) {
  return messages[category] || [];
}

export default messages;
