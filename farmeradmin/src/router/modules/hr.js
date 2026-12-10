/** When your routing table is too long, you can split it into small modules**/

import Layout from '@/views/layout/Layout'

const hrRouter = {
  path: '/hr',
  component: Layout,
  redirect: '/hr',
  name: 'HR & Payroll',
  meta: {
    title: 'HRPayroll',
    icon: 'table',
    roles: ['payroll', 'hr','shopowner']
  },
  children: [
    {
      path: 'employee',
      component: () => import('@/views/hr/Employee'),
      name: 'Employee',
      meta: { title: 'Employee' }
    },
    {
      path: 'employeeTrack',
      component: () => import('@/views/hr/EmployeeTrack'),
      name: 'EmployeeTrack',
      meta: { title: 'EmployeeTrack' }
    },
    {
      path: 'employee-target',
      component: () => import('@/views/hr/EmployeeTarget'),
      name: 'EmployeeTarget',
      meta: { title: 'EmployeeTarget' }
    },
    {
      path: 'employee/add',
      component: () => import('@/views/hr/EmployeeAdd'),
      name: 'AddEmployee',
      meta: { title: 'AddEmployee' }
    },
    {
      path: 'leave',
      component: () => import('@/views/hr/Leave'),
      name: 'Leave',
      meta: { title: 'Leave' }
    },
    {
      path: 'attendance',
      component: () => import('@/views/hr/Attendance'),
      name: 'Attendance',
      meta: { title: 'Attendance' }
    },
    // {
    //   path: 'warehouse',
    //   component: () => import('@/views/config/Warehouse'),
    //   name: 'UnitOfMeasure',
    //   meta: { title: 'Benefit' }
    // },
    {
      path: 'SalaryCalculate',
      component: () => import('@/views/hr/SalaryCalculate'),
      name: 'SalaryCalculate',
      meta: { title: 'Salarycalculation' }
    },
    {
      path: 'HrPayRollSetting',
      component: () => import('@/views/hr/HrPayRollSetting'),
      name: 'HrPayRollSetting',
      meta: { title: 'HRPayrollsettings' }
    }
  ]
}
export default hrRouter
