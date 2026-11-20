// Juniper, the Dark Horse Healing Lodge chatbot: name, words and colours.

export const GUIDE = {
  name: 'Juniper',
  role: 'AI guide to the lodge',
  greeting:
    "Hello. I'm Juniper, an AI chatbot for Dark Horse Healing Lodge. I can answer questions about renting the studio and fire pits, rates, house rules and how to book. I'm not a person; for that, the hostesses are a message away.",
  starters: [
    'What does it cost to rent the studio?',
    'How many people can the space hold?',
    'How do I book a date?',
  ],
  placeholder: 'Ask about the lodge',
  footnote:
    'Not for crisis support. In Canada or the US, call or text 988. Chats are not saved here.',
}

// Hosts allowed to call the chatbot. A leading dot allows any subdomain.
export const GUIDE_ALLOWED_HOSTS = ['darkhorsehealinglodge.com', '.darkhorsehealinglodge.com']
// Vercel preview addresses for this project start with this.
export const GUIDE_VERCEL_PREFIX = 'dark-horse-healing-lodge'

export const GUIDE_STYLE = {
  launcher: 'bg-charcoal-light/95 border-gold/60 hover:border-gold',
  panel: 'bg-charcoal-light border-gold/40 text-cream font-sans',
  title: 'font-serif text-cream',
  accent: 'text-gold',
  muted: 'text-cream/60',
  rule: 'border-cream/15',
  chip: 'border-cream/20 text-cream/80 hover:border-gold/60 hover:text-cream',
  userBubble: 'bg-wood-dark text-cream',
  input: 'bg-charcoal border-cream/20 text-cream placeholder:text-cream/50 focus:border-gold',
  button: 'border-gold text-gold hover:bg-gold/10',
  link: 'text-gold-light decoration-gold/50 hover:text-gold',
}
