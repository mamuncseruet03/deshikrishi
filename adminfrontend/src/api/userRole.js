import request from '@/utils/RTCSales'

export function getUser(token) {
  return request({
    url: '/user/' + token,
    method: 'get'
  })
}

export function getUsers(page) {
  return request({
    url: '/users?page=' + page,
    method: 'get'
  })
}

export function createUser(data) {
  return request({
    url: '/user',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function getCompany() {
  return request({
    url: '/company-setting',
    method: 'get'
  })
}
export function createCompany(data) {
  return request({
    url: '/company-setting',
    method: 'post',
    data
  })
}
export function updateCompany(data) {
  return request({
    url: '/company-setting-update',
    method: 'post',
    data
  })
}

export function getRoles() {
  return request({
    url: '/roles',
    method: 'get'
  })
}
export function fetchArticle(id) {
  return request({
    url: '/article/detail',
    method: 'get',
    params: { id }
  })
}

export function fetchPv(pv) {
  return request({
    url: '/article/pv',
    method: 'get',
    params: { pv }
  })
}

export function updateUser(data, id) {
  return request({
    url: '/user/' + id,
    method: 'put',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateRole(data, id) {
  return request({
    url: '/role/' + id,
    method: 'put',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function ChangePassword(data, id) {
  return request({
    url: '/change-password/' + id,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function ChangeRole(data) {
  return request({
    url: '/User/ChangeRole',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
