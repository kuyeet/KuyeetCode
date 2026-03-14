import request from '@/utils/request'

// 查询货物基本信息列表
export function listGoods(query) {
  return request({
    url: '/ldomsSystem/goods/list',
    method: 'get',
    params: query
  })
}

// 查询货物基本信息详细
export function getGoods(goodsId) {
  return request({
    url: '/ldomsSystem/goods/' + goodsId,
    method: 'get'
  })
}

// 新增货物基本信息
export function addGoods(data) {
  return request({
    url: '/ldomsSystem/goods',
    method: 'post',
    data: data
  })
}

// 修改货物基本信息
export function updateGoods(data) {
  return request({
    url: '/ldomsSystem/goods',
    method: 'put',
    data: data
  })
}

// 删除货物基本信息
export function delGoods(goodsId) {
  return request({
    url: '/ldomsSystem/goods/' + goodsId,
    method: 'delete'
  })
}
