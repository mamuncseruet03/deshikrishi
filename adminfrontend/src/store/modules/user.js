import { loginByUsername, logout, getUserInfo, UserLogin, getUserDetail } from '@/api/login'
import { getusertype,setusertype,getToken, setToken, removeToken, getXKey, setXKEY } from '@/utils/auth'
function FetchRoles(roles) {
  const res = []

  roles.forEach(role => {
    res.push(role.name)
  })

  return res
}
const user = {
  state: {
    userInfo: {
      taxsettings:[],
    },
    status: '',
    code: '',
    xkey:'',
    token: getToken(),
    employee_id: '',
    employee_employee_id: '',
    branch_id: '',
    name: '',
    avatar: '',
    usertype:getusertype(),
    introduction: '',
    roles: [],
    setting: {
      articlePlatform: []
    }
  },

  mutations: {
    SET_CODE: (state, code) => {
      state.code = code
    },
    SET_ID: (state, id) => {
      state.employee_id = id
    },
    SET_BRANCH_ID: (state, branch_id) => {
      state.branch_id = branch_id
    },
    SET_EMPLOYEE_ID: (state, employee_employee_id) => {
      state.employee_employee_id = employee_employee_id
    },
    SET_TOKEN: (state, token) => {
      state.token = token
    },
    SET_XKEY: (state, xkey) => {
      state.xkey = xkey
    },
    SET_INTRODUCTION: (state, introduction) => {
      state.introduction = introduction
    },
    SET_SETTING: (state, setting) => {
      state.setting = setting
    },
    SET_STATUS: (state, status) => {
      state.status = status
    },
    SET_USERINFO: (state, data) => {
      console.log('userinfo')
      state.userInfo = data
    },
    SET_TAXSETTINGS: (state, data) => {
      console.log('SET_TAXSETTINGS ==============>>>> Store', data)
      state.userInfo.taxsettings = data
    },
    SET_NAME: (state, name) => {
      state.name = name
    },
    SET_AVATAR: (state, avatar) => {
      state.avatar = avatar
    },
    SET_ROLES: (state, roles) => {
      state.roles = roles
    },
    SET_USER_TYPE: (state, usertype) => {
      state.usertype = usertype
    }
  },

  actions: {
    // 用户名登录
    LoginByUsername({ commit }, userInfo) {
      console.log(userInfo.username)
      const username = userInfo.username.trim()
      return new Promise((resolve, reject) => {
        loginByUsername(username, userInfo.password,userInfo.url).then(response => {
          const data = response.data
          console.log(data)
          commit('SET_TOKEN', data.token)
          
          setToken(response.data.token)
          resolve()
        }).catch(error => {
          reject(error)
        })
      })
    },
    Login({ commit }, credential) {
      return new Promise((resolve, reject) => {        
        console.log('credential ', credential)
        UserLogin(credential).then(response => {
          if(!response.data.success){
            reject('errorMessage.messageEmailOrPassword')
            return
          }
          const data = response.data.response
          commit('SET_USER_TYPE', credential.usertype)
          commit('SET_TOKEN', data.token)
         console.log('xkey ',response.data.xkey)
          commit('SET_XKEY', response.data.xkey)

          commit('SET_USERINFO', 'data')
          commit('SET_ID', data.id)
          commit('SET_BRANCH_ID', data.branch_id)          
          // commit('SET_EMPLOYEE_ID', data.employee_id)
          console.log('xkey ',response.data.xkey)
          setToken(data.token)
          setXKEY(response.data.xkey)
          setusertype(credential.usertype)
          console.log('token ' + data.token)
          resolve()
        }).catch(error => {
          reject(error)
        })
      })
    },

    // 获取用户信息
    GetUserInfo({ commit, state }) {
      return new Promise((resolve, reject) => {
        getUserInfo(state.token, state.usertype).then(response => {
          if (!response.data) { // 由于mockjs 不支持自定义状态码只能这样hack
            reject('error')
          }
          const data = response.data
          console.log('data ', data)

          if (data.roles && data.roles.length > 0) { // 验证返回的roles是否是一个非空数组
            commit('SET_ROLES', data.roles)
          } else {
            reject('getInfo: roles must be a non-null array !')
          }

          commit('SET_USER', data)
          commit('SET_NAME', data.name)
          commit('SET_AVATAR', data.avatar)
          commit('SET_INTRODUCTION', data.introduction)
          resolve(response)
        }).catch(error => {
          reject(error)
        })
      })
    },
    // 获取用户信息
    getUserDetail({ commit, state }) {
      return new Promise((resolve, reject) => {
        getUserDetail(state.token,state.usertype).then(response => {
          if (!response.data) { // 由于mockjs 不支持自定义状态码只能这样hack
            reject('error')
          }
          const data = response.data.data
          let { roles } = data
          roles = FetchRoles(roles)
          console.log(roles)

          if (roles && roles.length > 0) { // Verify that the returned roles are a non-null array
            commit('SET_ROLES', roles)
          } else {
            reject('getInfo: roles must be a non-null array !')
          }
          console.log('get detail called')
          commit('SET_USERINFO', data)
          commit('SET_ID', data.id)
          commit('SET_BRANCH_ID', data.branch_id)
          // commit('SET_EMPLOYEE_ID', data.employee_id)
          commit('SET_NAME', data.name)
          commit('SET_AVATAR', 'dummy.jpg')
          commit('SET_INTRODUCTION', data.id)
          resolve(response)
        }).catch(error => {
          reject(error)
        })
      })
    },
    // 获取用户信息
    // GetSalesMan({ commit, state }) {
    //   return new Promise((resolve, reject) => {
    //     GetSalesMan(state.token).then(response => {
    //       if (!response.data) { // 由于mockjs 不支持自定义状态码只能这样hack
    //         reject('error')
    //       }
    //       const data = response.data.data
    //       let { roles } = data
    //       roles = FetchRoles(roles)
    //       console.log(roles)
    //
    //       if (roles && roles.length > 0) { // Verify that the returned roles are a non-null array
    //         commit('SET_ROLES', roles)
    //       } else {
    //         reject('getInfo: roles must be a non-null array !')
    //       }
    //
    //       commit('SET_NAME', data.first_name)
    //       commit('SET_AVATAR', 'dummy.jpg')
    //       commit('SET_INTRODUCTION', data.employee_id)
    //       resolve(response)
    //     }).catch(error => {
    //       reject(error)
    //     })
    //   })
    // },

    // 第三方验证登录
    // LoginByThirdparty({ commit, state }, code) {
    //   return new Promise((resolve, reject) => {
    //     commit('SET_CODE', code)
    //     loginByThirdparty(state.status, state.email, state.code).then(response => {
    //       commit('SET_TOKEN', response.data.token)
    //       setToken(response.data.token)
    //       resolve()
    //     }).catch(error => {
    //       reject(error)
    //     })
    //   })
    // },

    // 登出
    LogOut({ commit, state }) {
      return new Promise((resolve, reject) => {
        logout(state.token).then(() => {
          commit('SET_TOKEN', '')
          commit('SET_ROLES', [])
          removeToken()
          resolve()
        }).catch(error => {
          reject(error)
        })
      })
    },

    // 前端 登出
    FedLogOut({ commit }) {
      return new Promise(resolve => {
        commit('SET_TOKEN', '')
        removeToken()
        resolve()
      })
    },

    // 动态修改权限
    ChangeRoles({ commit, dispatch }, role) {
      return new Promise(resolve => {
        commit('SET_TOKEN', role)
        setToken(role)
        getUserInfo(role).then(response => {
          const data = response.data
          commit('SET_ROLES', data.roles)
          commit('SET_NAME', data.name)
          commit('SET_AVATAR', data.avatar)
          commit('SET_INTRODUCTION', data.introduction)
          dispatch('GenerateRoutes', data) // 动态修改权限后 重绘侧边菜单
          resolve()
        })
      })
    }
  }
}

export default user
