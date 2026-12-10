import request from '@/utils/postCodeAutofill'


// export function createMerchant(data) {
//   return request({
//     url: '/addmerchant',
//     method: 'post',
//     data,
//     headers: {
//       'Content-Type': 'application/json;charset=UTF-8'
//     }
//   })
// }

// export function updateMerchant(data, id) {
//   return request({
//     url: '/merchant-update/' + id,
//     method: 'post',
//     data
//   })
// }

export function clicktoAutofill(data) {
  return request({
    url: '/search?zipcode=' +data,
    method: 'post',
    data
  })
}

// export function getAutofill(data){
//   return request({
//     url: '/search?zipcode=' +data,
//     method: 'get',
//     data,
//     headers: {
//       'Content-Type': 'application/json;charset=UTF-8'
//     }
//   })
// }

