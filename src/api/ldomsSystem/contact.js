import request from '@/utils/request'

// 查询联系人信息列表
export function listContact(query) {
  return request({
    url: '/ldomsSystem/contact/list',
    method: 'get',
    params: query
  })
}

// 查询联系人信息详细
export function getContact(contactId) {
  return request({
    url: '/ldomsSystem/contact/' + contactId,
    method: 'get'
  })
}

// 新增联系人信息
export function addContact(data) {
  return request({
    url: '/ldomsSystem/contact',
    method: 'post',
    data: data
  })
}

// 修改联系人信息
export function updateContact(data) {
  return request({
    url: '/ldomsSystem/contact',
    method: 'put',
    data: data
  })
}

// 删除联系人信息
export function delContact(contactId) {
  return request({
    url: '/ldomsSystem/contact/' + contactId,
    method: 'delete'
  })
}
