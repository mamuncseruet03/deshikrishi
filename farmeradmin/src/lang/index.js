import Vue from 'vue'
import VueI18n from 'vue-i18n'
import Cookies from 'js-cookie'
//import elementEnLocale from 'element-ui/lib/locale/lang/en' // element-ui lang
import elementZhLocale from 'element-ui/lib/locale/lang/zh-CN'// element-ui lang
import elementEsLocale from 'element-ui/lib/locale/lang/es'// element-ui lang
import elementEnLocale from './el/en' // element-ui copy lang
import elementBnLocale from './el/bn' // element-ui copy lang
import elementJpLocale from './el/jp' // element-ui copy lang
import enLocale from './en'
import zhLocale from './zh'
import esLocale from './es'
import bnLocale from './bn'
import jpLocale from './jp'

Vue.use(VueI18n)

const messages = {
  en: {
    ...enLocale,
    ...elementEnLocale
  },
  zh: {
    ...zhLocale,
    ...elementZhLocale
  },
  es: {
    ...esLocale,
    ...elementEsLocale
  },
  bn: {
    ...bnLocale,
    ...elementBnLocale
  },
  jp: {
    ...jpLocale,
    ...elementJpLocale
  }
}

const i18n = new VueI18n({
  // set locale
  // options: en | zh | es
  locale: Cookies.get('language') || 'en',
  // set locale messages
  messages,
  silentTranslationWarn: true
})

export default i18n
