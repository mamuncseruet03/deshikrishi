import { param2Obj } from '@/utils'

const userMap = {
  admin: {
    roles: ['sales', 'purchase'],
    token: 'admin',
    introduction: '我是超级管理员',
    avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
    name: 'Admin'
  },
  editor: {
    roles: ['editor', 'accountant'],
    token: 'editor',
    introduction: '我是编辑',
    avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
    name: 'Normal Editor'
  },
  super_admin: {
    roles: ['super_admin'],
    token: 'super_admin',
    introduction: 'super_admin',
    avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
    name: 'Super Admin'
  },
  accountant: {
    roles: ['accountant'],
    token: 'accountant',
    introduction: 'accountant',
    avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
    name: 'Accountant'
  },
  sales: {
    roles: ['sales'],
    token: 'sales',
    introduction: 'sales',
    avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
    name: 'Sales'
  },
  purchase: {
    roles: ['purchase'],
    token: 'purchase',
    introduction: 'purchase',
    avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
    name: 'Purchase'
  },
  hr: {
    roles: ['hr'],
    token: 'hr',
    introduction: 'hr',
    avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
    name: 'Hr'
  },
  payroll: {
    roles: ['payroll'],
    token: 'payroll',
    introduction: 'payroll',
    avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
    name: 'Payroll'
  }
}

export default {
  loginByUsername: config => {
    const { username } = JSON.parse(config.body)
    return userMap[username]
  },
  getUserInfo: config => {
    const { token } = param2Obj(config.url)
    if (userMap[token]) {
      return userMap[token]
    } else {
      return false
    }
  },
  logout: () => 'success'
}
