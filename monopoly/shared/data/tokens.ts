// The eight tokens of the box, Iraq's. A token's colour marks everything its player owns.

export type TokenId = 'tuktuk' | 'istikan' | 'dallah' | 'fish' | 'boat' | 'camel' | 'palm' | 'pigeon'

export const TOKEN_IDS: readonly TokenId[] = ['tuktuk', 'istikan', 'dallah', 'fish', 'boat', 'camel', 'palm', 'pigeon']

export const TOKENS: Readonly<Record<TokenId, { name: string; color: string; line: string }>> = {
  tuktuk: { name: 'التكتك', color: '#e4322b', line: 'يدخل بكل زاغور' },
  istikan: { name: 'الاستكان', color: '#c9791d', line: 'شاي مهيّل على الفحم' },
  dallah: { name: 'الدلّة', color: '#d4a017', line: 'أصل القهوة والضيافة' },
  fish: { name: 'السمچة', color: '#2a9fd6', line: 'مسگوف من دجلة' },
  boat: { name: 'البلم', color: '#7a4bd1', line: 'يشگ شط العرب' },
  camel: { name: 'الجمل', color: '#b5733c', line: 'صبور ويوصل' },
  palm: { name: 'النخلة', color: '#1f9d55', line: 'واگفة بكل الظروف' },
  pigeon: { name: 'الحمامة', color: '#e0559a', line: 'تطير فوگ سطوح بغداد' },
}

export const isTokenId = (v: unknown): v is TokenId => typeof v === 'string' && (TOKEN_IDS as readonly string[]).includes(v)
