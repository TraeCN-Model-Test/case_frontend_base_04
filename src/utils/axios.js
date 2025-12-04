import axios from 'axios'

// 创建 Axios 实例
const instance = axios.create({
  baseURL: 'http://localhost:8000/api', // 后端 API 基础 URL
  timeout: 10000, // 请求超时时间
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
instance.interceptors.request.use(
  config => {
    // 可以在这里添加认证信息，如 token
    // const token = localStorage.getItem('token')
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`
    // }
    return config
  },
  error => {
    console.error('请求拦截器错误:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
instance.interceptors.response.use(
  response => {
    // 处理响应数据
    return response.data
  },
  error => {
    console.error('响应拦截器错误:', error)
    // 可以在这里统一处理错误，如弹出错误提示
    return Promise.reject(error)
  }
)

export default instance