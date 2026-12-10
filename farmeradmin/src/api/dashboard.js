import request from '@/utils/RTCSales'
export function getDashboard() {
  return request({
    url: '/dashboard',
    method: 'get'
  })
}

