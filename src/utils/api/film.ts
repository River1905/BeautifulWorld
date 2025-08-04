import request from '@/utils/request'
export const reqHotInfo = (val: any) => {
  return request<any, any>({
    url: 'https://dbapi.ypsou.com/api/douban/list',
    method: "get",
    params: val,
  });
}
