import type { MonopolyOptions } from '@shared/protocol'

/** The set-up in one line, for a folded row: the rent's way, how long, how many house rules. */
export function optionsSummary(o: MonopolyOptions): string {
  const house = [o.pot, o.goDouble, o.quickStart].filter(Boolean).length
  return [
    o.rent === 'ask' ? 'الإيجار تطلبه بنفسك' : 'الإيجار تلقائي',
    o.limitMin === 0 ? 'لآخر واحد' : `${String(o.limitMin)} دقيقة`,
    house === 0 ? 'بلا قواعد بيت' : house === 1 ? 'قاعدة بيت وحدة' : `${String(house)} قواعد بيت`,
  ].join(' · ')
}
