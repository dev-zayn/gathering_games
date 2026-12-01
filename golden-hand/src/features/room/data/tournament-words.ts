import type { RoomMatch } from '@/lib/gathering/bridge'

/**
 * What a refusal from `tournament.create` / `tournament.join` means, in
 * words (neutral Arabic). The app's own sheets word the platform's
 * refusals; these are the ones that reach the page. `cancelled` (the sheet
 * closed) says nothing.
 */
export const TOURNAMENT_WORDS: Readonly<Record<string, string>> = {
  in_room: 'أنت في غرفة الآن.',
  not_a_room_game: 'هذه اللعبة لا تُلعب في بطولات.',
  not_found: 'هذه اللعبة غير متاحة للبطولات الآن.',
  invalid_code: 'هذا ليس رمز بطولة.',
  another_game: 'هذا الرمز لبطولة لعبة أخرى.',
  tournament_not_found: 'لم نجد بطولة بهذا الرمز.',
  tournament_closed: 'انتهت هذه البطولة.',
  tournament_started: 'بدأت هذه البطولة، لا يمكنك دخولها الآن.',
  tournament_full: 'هذه البطولة ممتلئة.',
  friends_only: 'هذه البطولة لأصدقاء المنظّم فقط.',
  removed: 'أخرجك المنظّم من هذه البطولة.',
  offline: 'لا يوجد اتصال؛ اتصل وحاول مرة أخرى.',
  timeout: 'الشبكة بطيئة؛ حاول مرة أخرى.',
  not_supported: 'البطولات متاحة داخل تطبيق گعدة فقط.',
}

export const tournamentWords = (code: string): string => TOURNAMENT_WORDS[code] ?? 'تعذّر ذلك؛ حاول مرة أخرى.'

/** A knockout stage as a player says it. */
export function stageName(stage: number, stages: number): string {
  const left = stages - stage
  if (left === 0) return 'النهائي'
  if (left === 1) return 'نصف النهائي'
  if (left === 2) return 'ربع النهائي'
  return `الدور ${String(stage)}`
}

/** What is at stake: the stage and how many rounds decide it, or the league's round. */
export function matchLine(m: RoomMatch): string {
  if (m.format === 'knockout') {
    return `${stageName(m.stage, m.stages)} · ${m.bestOf > 1 ? `الأفضل من ${String(m.bestOf)}` : 'جولة واحدة حاسمة'}`
  }
  return `الجولة ${String(Math.min(m.played + 1, Math.max(m.rounds, 1)))} من ${String(m.rounds)}`
}
