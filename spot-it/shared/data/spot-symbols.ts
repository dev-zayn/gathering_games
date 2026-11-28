// لگطها's 57 symbols: one per point of the deck's plane (engine/games/spot-it/deck.ts),
// so the index of a symbol here is the number a card carries: never reorder.
// They are 57 things from سوگ الشورجة, each drawn as the game's own sticker
// (src/art/symbols/<slug>.tsx, in this order in src/art/symbols/index.ts), so a
// card looks the same on every phone. Neighbours differ in shape or colour.
// The name is what a screen reader says and what the catch line says; never
// just «صينية», the screens' word for a card (a tray).

export interface SpotSymbol {
  /** The art's file and component name in src/art/symbols. */
  slug: string
  name: string
}

export const SYMBOLS: readonly SpotSymbol[] = [
  { slug: 'Istikan', name: 'استكان' },
  { slug: 'Dallah', name: 'دلّة' },
  { slug: 'Samovar', name: 'سماور' },
  { slug: 'Teapot', name: 'قوري' },
  { slug: 'Sammoun', name: 'صمونة' },
  { slug: 'Kubba', name: 'كبّة' },
  { slug: 'Dates', name: 'تمر' },
  { slug: 'Watermelon', name: 'رگية' },
  { slug: 'Pomegranate', name: 'رمّانة' },
  { slug: 'Orange', name: 'برتقالة' },
  { slug: 'Grapes', name: 'عنب' },
  { slug: 'Lemon', name: 'ليمونة' },
  { slug: 'Eggplant', name: 'باذنجانة' },
  { slug: 'Chili', name: 'فلفلة' },
  { slug: 'Onion', name: 'بصلة' },
  { slug: 'Fish', name: 'سمچة' },
  { slug: 'Baklava', name: 'بقلاوة' },
  { slug: 'Fan', name: 'مهفّة' },
  { slug: 'Balloon', name: 'بالون' },
  { slug: 'Scale', name: 'ميزان' },
  { slug: 'Lantern', name: 'فانوس' },
  { slug: 'Bulb', name: 'گلوب' },
  { slug: 'Key', name: 'مفتاح' },
  { slug: 'Padlock', name: 'قفل' },
  { slug: 'Clock', name: 'منبّه' },
  { slug: 'Umbrella', name: 'شمسية' },
  { slug: 'Beads', name: 'سبحة' },
  { slug: 'Ring', name: 'محبس' },
  { slug: 'Agal', name: 'عگال' },
  { slug: 'Shemagh', name: 'يشماغ' },
  { slug: 'Slipper', name: 'نعال' },
  { slug: 'Glasses', name: 'مناظر' },
  { slug: 'Scissors', name: 'مقص' },
  { slug: 'Comb', name: 'مشط' },
  { slug: 'Mirror', name: 'مراية' },
  { slug: 'Book', name: 'كتاب' },
  { slug: 'Pencil', name: 'قلم' },
  { slug: 'EyeBead', name: 'خرزة' },
  { slug: 'Palm', name: 'نخلة' },
  { slug: 'Rose', name: 'وردة' },
  { slug: 'Sun', name: 'شمس' },
  { slug: 'Crescent', name: 'هلال' },
  { slug: 'Star', name: 'نجمة' },
  { slug: 'Camel', name: 'جمل' },
  { slug: 'Cat', name: 'بزّونة' },
  { slug: 'Rooster', name: 'ديچ' },
  { slug: 'Pigeon', name: 'حمامة' },
  { slug: 'Turtle', name: 'رگّة' },
  { slug: 'Die', name: 'زار' },
  { slug: 'Football', name: 'طوبة' },
  { slug: 'Kite', name: 'طيّارة ورق' },
  { slug: 'Tuktuk', name: 'تكتك' },
  { slug: 'Bicycle', name: 'بايسكل' },
  { slug: 'Boat', name: 'بلم' },
  { slug: 'Drum', name: 'دنبك' },
  { slug: 'Oud', name: 'عود' },
  { slug: 'Bell', name: 'جرس' },
]
