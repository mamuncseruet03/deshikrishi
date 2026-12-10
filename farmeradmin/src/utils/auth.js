import Cookies from 'js-cookie'

const TokenKey = 'Rtc-Erp-Token'
const userTypeKey = 'Rtc-Erp-User-Type'
const xKey = 'Rtc-Erp-xKey'

export function getToken() {
  return Cookies.get(TokenKey)
}

export function setToken(token) {
  return Cookies.set(TokenKey, token)
}
export function setXKEY(token) {
  return Cookies.set(xKey, token)
}
export function getXKey() {
  return Cookies.get(xKey)
}
export function removeToken() {
  return Cookies.remove(TokenKey)
}

export function getusertype() {
  return Cookies.get(userTypeKey)
}

export function setusertype(usertype) {
  return Cookies.set(userTypeKey, usertype)
}
