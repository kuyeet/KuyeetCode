import request from '@/utils/request'

// 查询订单信息列表
export function listOrders(query) {
  return request({
    url: '/ldomsSystem/orders/list',
    method: 'get',
    params: query
  })
}

// 查询订单信息详细
export function getOrders(ordersId) {
  return request({
    url: '/ldomsSystem/orders/' + ordersId,
    method: 'get'
  })
}

// 新增订单信息
export function addOrders(data) {
  return request({
    url: '/ldomsSystem/orders',
    method: 'post',
    data: data
  })
}

// 修改订单信息
export function updateOrders(data) {
  return request({
    url: '/ldomsSystem/orders',
    method: 'put',
    data: data
  })
}

// 删除订单信息
export function delOrders(ordersId) {
  return request({
    url: '/ldomsSystem/orders/' + ordersId,
    method: 'delete'
  })
}
