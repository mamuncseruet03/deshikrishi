import request from '@/utils/request'
import userRoleRequest from '@/utils/RTCSales'

export function loginByUsername(username, password, loginurl) {
  const data = {
    username,
    password
  }
  return request({
    url: '/login/login'+loginurl,
    method: 'post',
    data
  })
}

export function logout() {
  return request({
    url: '/login/logout',
    method: 'post'
  })
}
// export function UserLogin(data) {
//   return userRoleRequest({
//     url: '/otp/verify',
//     method: 'post',
//     data
//   })
// }

export function UserLogin(data) {
  return userRoleRequest({
    url: '/login/'+data.url,
    method: 'post',
    data
  })
}

export function MerchantRegister(data) {
  return userRoleRequest({
    url: '/register/byApi',
    method: 'post',
    data
  })
}


export function ResetPasswordEmail(data) {
  return userRoleRequest({
    url: '/merchant/forgot',
    method: 'post',
    data
  })
}

export function ResetPasswordOTP(data) {
  return userRoleRequest({
    url: '/merchant/verify',
    method: 'post',
    data
  })
}

export function ResetPasswordbyOTP(data) {
  return userRoleRequest({
    url: '/merchant/reset',
    method: 'post',
    data
  })
}


export function UserLogin2(data) {
  return userRoleRequest({
    url: '/login/'+data.url,
    method: 'post',
    data
  })
}
export function getShopOwner(data) {
  return userRoleRequest({
    url: '/getmeshop',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function getUserInfo(token, type) {
  return request({
    url: '/user/info',
    method: 'get',
    params: { token, type }
  })
}
export function getUserDetail(token, type) {
  return userRoleRequest({
    url: '/user/' + type+'/'+token,
    method: 'get'
  })
}

// export function GetSalesMan(token) {
//   return hrmRequest({
//     url: '/employee/' + token,
//     method: 'get'
//   })
// }

