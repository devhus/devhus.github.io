// Marks the document as script-enabled, which is what switches on the scroll
// reveal styles. Without JS the content simply stays visible.
export default defineNuxtPlugin(() => {
  document.documentElement.classList.add('js')
})
