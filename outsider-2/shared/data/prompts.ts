// Typed talk's ready lines: a question for a thumb that can't think of one, a
// quick answer for a thumb in a hurry. Questions fit any category, so the one
// outside the talk can use them too without giving themselves away.

export const QUESTIONS: readonly string[] = [
  'وين تلگاه؟',
  'تحبه؟',
  'شكد سعره تقريباً؟',
  'تستعمله كل يوم؟',
  'شنو لونه؟',
  'أكبر من الموبايل؟',
  'يذكرك بشي؟',
  'تاخذه ويّاك بالسفرة؟',
  'الصغار يحبوه؟',
  'إله ريحة؟',
  'بالصيف لو بالشتا؟',
  'تگدر تشيله بإيدك؟',
  'تلگاه بالعراق؟',
  'أمك تحبه؟',
  'تشتريه لو تسوّيه؟',
  'يصير هدية؟',
]

export const ANSWERS: readonly string[] = ['إي', 'لا', 'أحياناً', 'يعتمد', 'أكيد', 'مستحيل', 'شوية', 'لا تسألني 😅']

/** How long a typed line may be: a question, an answer. Kept short for the relay's frame. */
export const LIMITS = { question: 70, answer: 40 } as const
