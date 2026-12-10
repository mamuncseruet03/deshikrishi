import request from '@/utils/RTCSales'

export function getMerchant(token) {
  return request({
    url: '/merchant/' + token,
    method: 'get'
  })
}



export function getAllstatus(){
  //data = {token:token}
  return request({
    url: '/merchant/allstatus',
    method: 'post',
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function getMall(data){
  //data = {token:token}
  return request({
    url: '/mallitembyowner',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function getMerchantByID(data){
  //data = {token:token}
  return request({
    url: '/shopinfo?page=1',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function getAutofill(data){
  return request({
    url: '/merchant/zipcode/' + data,
    method: 'get',
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// export function getMerchants(data){
//   return request({
//     url: '/shopinfo?page=1',
//     method: 'post',
//     data,
//     headers: {
//       'Content-Type': 'application/json;charset=UTF-8'
//     }
//   })
// }

export function getMerchants(querystring=null) {
  var url = '/merchant'
  if(querystring != null){
    url=url+'?'+querystring
  }
  return request({
    url: url,
    method: 'get'
  })
}
export function getMallItemss(type, page=1, mall_type='all') {
  var qr=type+'?page='+page
  if(mall_type != 'all'){
    qr = qr + '&mall_type='+mall_type
  }
  return request({
    url: '/mallitems/'+qr,
    method: 'get'
  })
}
export function getShoppingMall(type = 'all') {
  return request({
    url: '/shopping-mall?mall_type='+type,
    method: 'get'
  })
}
export function createShoppingMall(data) {
  return request({
    url: '/shopping-mall',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateShoppingMall(data,id) {
  return request({
    url: '/shopping-mall-update/' + id,
    method: 'post',
    data
  })
}
export function deleteShoppingMall(id) {
  return request({
    url: '/shopping-mall/' + id,
    method: 'delete'
  })
}

export function createMerchant(data) {
  return request({
    url: '/addmerchant',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function createActiveInactive(data) {
  return request({
    url: '/merchant/activeinactive',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}


export function updateMerchant(data, id) {
  return request({
    url: '/merchant-update/' + id,
    method: 'post',
    data
  })
}


export function deleteMerchant(id) {
  return request({
    url: '/merchant/' + id,
    method: 'delete'
  })
}
