// The theatre's own short words, in light Iraqi. Long sentences are the log's;
// these are what a poster shouts. `mine` is this phone's player.

export const WORDS = {
  doubles: 'دبل!',
  thirdDouble: 'دبل ثالث!',
  tie: 'تعادل!',
  tieAgain: 'ارموا مرة لخ',
  firstUp: 'يبدي أول',
  yourTurn: 'دورك!',
  forSale: 'للبيع',
  tabu: 'طابو',
  auction: 'مزاد!',
  sold: 'بيعت!',
  unsold: 'ما أحد اشترى',
  rentMine: 'إيجاري!',
  rentGone: 'راح الإيجار!',
  rent: 'إيجار',
  arrested: 'توقيف!',
  threeDoubles: 'ثلاث دبلات',
  free: 'حر!',
  wasta: 'بواسطة!',
  paidOut: 'دفع الكفالة',
  stillIn: 'بعد تحبس',
  mortgaged: 'مرهون',
  redeemed: 'انفك الرهن',
  debt: 'مديون!',
  bankrupt: 'مفلس',
  dealDone: 'تمت الصفقة!',
  dealOff: 'ما صارت',
  timeUp: 'خلص الوكت!',
  tax: 'ضريبة',
  hotel: 'فندق!',
  houseSold: 'انباع البيت',
} as const

/** On your own phone or about someone else. */
const by = (mine: boolean, yours: string, theirs: string): string => (mine ? yours : theirs)

export const shrugWord = (mine: boolean, name: string): string => by(mine, 'خلّيها', `${name} ما يريدها`)

export const monopolyWord = (mine: boolean, name: string, group: string): string => by(mine, `صار كل ${group} الك!`, `${name} لزم كل ${group}!`)

export const rentMissedSub = (ownerMine: boolean, payerMine: boolean, owner: string, payer: string): string => {
  if (ownerMine) return 'نسيت تطلبه!'
  if (payerMine) return 'ما طلب، طلعت بيها!'
  return `${owner} نسى، و${payer} طلع بيها`
}

export const debtWho = (mine: boolean, name: string): string => by(mine, 'عليك', `على ${name}`)

export const timesWord = (times: number): string => `× ${String(times)}`

export const signed = (amount: number): string => `${amount < 0 ? '−' : '+'}${String(Math.abs(amount))}`
