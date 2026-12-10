import request from '@/utils/RTChr'
import erpRequest from '@/utils/RTChr'

export function getDefaultSetting() {
  return request({
    url: '/setting-default',
    method: 'get'
  })
}
export function getFilterBy(column, data) {
  return request({
    url: '/employee/filter/' + column + '/' + data,
    method: 'get'
  })
}

export function getEmployeeInfo(id) {
  return request({
    url: '/employee/' + id,
    method: 'get'
  })
}
export function getEmployeeByEmployeeId(employee_id) {
  return request({
    url: '/get-employee-employee-id/' + employee_id,
    method: 'get'
  })
}
export function makeDefault(id) {
  return request({
    url: '/setting/make-default/' + id,
    method: 'get'
  })
}
export function getEmployeeDetails(token) {
  return request({
    url: '/get-employee/' + token,
    method: 'get'
  })
}
export function getBranches() {
  return erpRequest({
    url: '/branches',
    method: 'get'
  })
}
export function getEmployeeTracks(temp, page) {
  return request({
    url: '/employee-tracks/' + temp.employee_id + '/' + temp.date + '?page=' + page,
    method: 'get'
  })
}
export function getShift() {
  return request({
    url: '/shifts',
    method: 'get'
  })
}
export function getAttendce() {
  return request({
    url: '/attendances',
    method: 'get'
  })
}
export function createItem(data) {
  return request({
    url: '/store',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function searchAttendce(data) {
  return request({
    url: '/attendance/search',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function getEmployees(page) {
  return request({
    url: '/employee?page=' + page,
    method: 'get'
  })
}
export function getEmployeeRoles() {
  return request({
    url: '/employee-role',
    method: 'get'
  })
}
export function getEmployeeType() {
  return request({
    url: '/employee-type',
    method: 'get'
  })
}
export function getAddress() {
  return request({
    url: '/address',
    method: 'get'
  })
}

export function CreateEmployees(data) {
  return request({
    url: '/employee',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function UpdateEmployee(data, id) {
  return request({
    url: '/employee/' + id,
    method: 'put',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function CreateEmploymentStatus(data) {
  return request({
    url: '/employment-status',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function CreateDepartment(data) {
  return request({
    url: '/department',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function CreateAddress(data) {
  return request({
    url: '/address',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function getSettings() {
  return request({
    url: '/setting',
    method: 'get'
  })
}

export function getEmploymentSatus() {
  return request({
    url: '/employment-status',
    method: 'get'
  })
}

export function getDepartment() {
  return request({
    url: '/department',
    method: 'get'
  })
}

export function getHoliday() {
  return request({
    url: '/holiday',
    method: 'get'
  })
}

export function CreateSettings(data) {
  return request({
    url: '/setting',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function calculateSalary(data) {
  return request({
    url: '/calculate-salary',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function CreateHoliday(data) {
  return request({
    url: '/holiday',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function getoffDays() {
  return request({
    url: '/offday',
    method: 'get'
  })
}

export function CreateOffDays(data) {
  return request({
    url: '/offday',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function getOfficeHours() {
  return request({
    url: '/office-hour',
    method: 'get'
  })
}
export function CreateOfficeHours(data) {
  return request({
    url: '/office-hour',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function getLeave(page) {
  return request({
    url: '/leave?page=' + page,
    method: 'get'
  })
}

export function getLeaveCategory() {
  return request({
    url: '/leave-category',
    method: 'get'
  })
}

export function CreateLeaveCategory(data) {
  return request({
    url: '/leave-category',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function ChangeLeaveStatus(data) {
  return request({
    url: '/leave',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function getSalarySetting() {
  return request({
    url: '/salary-setting',
    method: 'get'
  })
}
export function getEmployeeTarget(page, employee_id) {
  return request({
    url: '/employee-target?page=' + page + '&employee_id=' + employee_id,
    method: 'get'
  })
}

export function getEmployeeAllTarget(employee_id) {
  return request({
    url: '/get-all-salesman-target?employee_id=' + employee_id,
    method: 'get'
  })
}

export function getEmployeeTargetStore(data) {
  return request({
    url: '/employee-target',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function getEmployeeTargetUpdate(data) {
  return request({
    url: '/employee-target/' + data.id,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function deleteEmployeeTarget(id) {
  return request({
    url: '/employee-target/' + id,
    method: 'delete',
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function searchTarget(search) {
  return request({
    url: '/employee-target/search' + search,
    method: 'get'
  })
}

export function CreateSalarySetting(data) {
  return request({
    url: '/salary-setting',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function getInvoiceType() {
  return request({
    url: '/InvoiceType',
    method: 'get'
  })
}
export function getBillType() {
  return request({
    url: '/BillType',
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

export function allEmployees() {
  return request({
    url: '/get-all-employee',
    method: 'get'
  })
}
export function getAllSalesMan() {
  return request({
    url: '/get-all-salesman',
    method: 'get'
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

export function updateCurrency(data) {
  return request({
    url: '/Currency/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateBranch(data) {
  return request({
    url: '/Branch/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateWarehouse(data) {
  return request({
    url: '/Warehouse/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateCashBank(data) {
  return request({
    url: '/CashBank/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updatePaymentType(data) {
  return request({
    url: '/PaymentType/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateShipmentType(data) {
  return request({
    url: '/ShipmentType/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateInvoiceType(data) {
  return request({
    url: '/InvoiceType/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateBillType(data) {
  return request({
    url: '/BillType/Update',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function updateGeneral(data, id) {
  return request({
    url: '/setting/' + id,
    method: 'put',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

export function updateoffDay(data, id) {
  return request({
    url: '/offday/' + id,
    method: 'put',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateOfficeHour(data, id) {
  return request({
    url: '/office-hour/' + id,
    method: 'put',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateSalarySetting(data, id) {
  return request({
    url: '/salary-setting/' + id,
    method: 'put',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateleave(data, id) {
  return request({
    url: '/leave-category/' + id,
    method: 'put',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateEmployee(data, id) {
  return request({
    url: '/employment-status/' + id,
    method: 'put',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateDepartment(data, id) {
  return request({
    url: '/department/' + id,
    method: 'put',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateDataAddress(data, id) {
  return request({
    url: '/address/' + id,
    method: 'put',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateHoliday(data, id) {
  return request({
    url: '/holiday/' + id,
    method: 'put',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
export function updateShift(data, id) {
  return request({
    url: '/shifts/' + id,
    method: 'put',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
