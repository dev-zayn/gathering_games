import { CATEGORIES } from '@shared/data/categories'

/** A built-in category's line under its name; the group's own say whose they are. */
export const blurbOf = (category: string): string => CATEGORIES[category]?.blurb ?? 'من مصطلحات الشلة'
