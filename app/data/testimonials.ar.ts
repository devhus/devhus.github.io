// Arabic for the testimonials in `testimonials.ts`, keyed by the same ids and
// merged over the English record field by field. Company names stay in English,
// like the project names on the rest of the Arabic site.
import type { Testimonial } from './testimonials'

export const testimonialsAr: Record<string, Partial<Testimonial>> = {
  aladham: {
    quote:
      'كنا محتاجين تلات حاجات في نفس الوقت: كورسات المدرسين يقدروا ينشروها بنفسهم، وامتحانات بتصحح لوحدها، ولوحة تحكم شغالة من غير مبرمج. حسام عمل التلاتة، والمنصة شايلة كل كورس بننشره.',
    role: 'المالك'
  },
  bnaturalia: {
    quote:
      'المتجر وحجز الاستشارات كان لازم يشتغلوا كنظام واحد: حساب واحد، دفع واحد، لوحة تحكم واحدة. اتسلّم كده فعلاً، بالدفع والمواعيد بالتوقيتات، وشغال من ساعتها من غير ما نعيد بناءه.',
    role: 'المؤسس'
  },
  projectscma: {
    quote:
      'تلات حاجات للمتحف: لعبتين للأطفال اللي بيشاركوا، وتطبيق AR بيخلي الرسومات تتحرك على الموبايل. التلاتة فتحوا مع المعرض، والزوار بيستخدموهم كل يوم من ساعتها.',
    role: 'المدير'
  }
}
