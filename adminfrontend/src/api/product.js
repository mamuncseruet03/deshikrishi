import request from '@/utils/request'

export function fetchList(query) {
  return request({
    url: '/products',
    method: 'get',
    params: query
  })
}

export function getProductBranch(barnchID) {
  return request({
    url: '/Branch',
    method: 'get'
  })
}

export function fetchNewList() {
  return request({
    url: '/products',
    method: 'get'
  })
}

export function getData(data, id) {
  return request({
    url: '/product/detail',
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

export function createArticle(data) {
  return request({
    url: '/article/create',
    method: 'post',
    data
  })
}

export function updateArticle(data) {
  return request({
    url: '/article/update',
    method: 'post',
    data
  })
}
