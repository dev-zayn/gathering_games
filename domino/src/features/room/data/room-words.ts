/**
 * What a refusal from `room.create` / `room.join` means, in words (neutral Arabic:
 * this game does not use the arcade's Iraqi wording). `cancelled` (the Join sheet closed) says nothing.
 */
export const ROOM_WORDS: Readonly<Record<string, string>> = {
  in_room: 'أنت في غرفة الآن.',
  not_a_room_game: 'هذه اللعبة لا تُلعب في غرف.',
  in_another_room: 'أنت في غرفة أخرى الآن؛ عُد إليها من التنبيه في الأسفل.',
  room_not_found: 'لم نجد غرفة بهذا الرمز.',
  room_closed: 'أُغلقت هذه الغرفة.',
  another_game: 'هذا الرمز لغرفة لعبة أخرى.',
  room_full: 'الغرفة ممتلئة.',
  room_started: 'بدأ اللعب في هذه الغرفة، لا يمكنك دخولها الآن.',
  friends_only: 'هذه الغرفة لأصدقاء المضيف فقط.',
  kicked: 'أخرجك المضيف من هذه الغرفة.',
  not_found: 'هذه اللعبة غير متاحة للغرف الآن.',
  invalid_code: 'هذا ليس رمز غرفة.',
  offline: 'لا يوجد اتصال؛ اتصل وحاول مرة أخرى.',
  timeout: 'الشبكة بطيئة؛ حاول مرة أخرى.',
  not_supported: 'الغرف متاحة داخل تطبيق گعدة فقط.',
  unknown_action: 'حدّث گعدة لتنشئ غرفة من داخل اللعبة.',
}

export const roomWords = (code: string): string => ROOM_WORDS[code] ?? 'تعذّر ذلك؛ حاول مرة أخرى.'
