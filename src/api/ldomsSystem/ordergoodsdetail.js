import request from '@/utils/request'

// 查询订单货物详情列表
export function listOrdergoodsdetail(query) {
  return request({
    url: '/ldomsSystem/ordergoodsdetail/list',
    method: 'get',
    params: query
  })
}

// 查询订单货物详情详细
export function getOrdergoodsdetail(ordergoodsId) {
  return request({
    url: '/ldomsSystem/ordergoodsdetail/' + ordergoodsId,
    method: 'get'
  })
}

// 新增订单货物详情
export function addOrdergoodsdetail(data) {
  return request({
    url: '/ldomsSystem/ordergoodsdetail',
    method: 'post',
    data: data
  })
}

// 修改订单货物详情
export function updateOrdergoodsdetail(data) {
  return request({
    url: '/ldomsSystem/ordergoodsdetail',
    method: 'put',
    data: data
  })
}

// 删除订单货物详情
export function delOrdergoodsdetail(ordergoodsId) {
  return request({
    url: '/ldomsSystem/ordergoodsdetail/' + ordergoodsId,
    method: 'delete'
  })
}
