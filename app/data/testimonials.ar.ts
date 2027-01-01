// Arabic for the testimonials in `testimonials.ts`, keyed by the same ids and
// merged over the English record field by field. A record here may also carry
// the name, the role and the company, because an Arabic client is named and
// described in Arabic on the Arabic page.
import type { Testimonial } from './testimonials'

export const testimonialsAr: Record<string, Partial<Testimonial>> = {
  aladham: {
    // The client's own words, sent on 2027-01-01 and kept exactly as written,
    // including the paragraph break before the closing line.
    quote:
      'من التجارب المميزة التي أعتز بها العمل مع المهندس، فقد تولّى تصميم موقعي التعليمي، وكان مثالًا للاحترافية والالتزام. يتميز بالدقة في المواعيد، وجودة التنفيذ، وحسن المتابعة، والحرص على أدق التفاصيل. والأهم من ذلك امتلاكه عقلية متطورة تسعى دائمًا للتجديد ومواكبة كل ما هو حديث في عالم التقنية.\n\nمهندس يجمع بين الإبداع والاحترافية والالتزام، وكل التقدير لجهده وعمله المتميز.',
    name: 'اسلام الباسوسي',
    // "اسلام الباسوسي" initials itself as "اا", so the badge takes the letter
    // that carries the family name instead.
    initials: 'اب',
    role: 'صاحب منصة الأدهم التعليمية',
    // The role already names the platform, so the company is not repeated.
    company: ''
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
