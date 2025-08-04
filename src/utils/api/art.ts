// index.ts
// 统一管理用户相关接口
import request from '@/utils/request'
export const reqUserInfo = (val: any) => {
  return request<any, any>({
    url: 'https://api.europeana.eu/record/search.json',
    method: "get",
    params: val,
  });
}

export const reqItemInfo = (id: any) => {
  const wskey = 'armusceisym'
  const url = `https://api.europeana.eu/record${id}.json`
  return request<any, any>({
    url,
    method: "get",
    params: { wskey },
  });
}

export const reqmoduleInfo = (val: any) => {

  return request<any, any>({
    url: 'https://api.europeana.eu/record/v2/search.json',
    method: "get",
    params: val,
  });
}


