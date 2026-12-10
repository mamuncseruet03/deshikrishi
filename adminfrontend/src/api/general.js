import request from "@/utils/request";
import erpRequest from "@/utils/RTCSales";
import requestWithoutToken from "@/utils/requestWithoutToken";

export function getPage(url, page = 1) {
  return request({
    url: url + "?page=" + page,
    method: "get",
  });
}

export function postJson(url, data, page = 1) {
  return request({
    url: url + "?page=" + page,
    method: "post",

    data,
    headers: {
      "Content-Type": "application/json;charset=UTF-8",
    },
  });
}

export function postJsonXtoken(url, data, page = 1, xToken) {
  console.log(xToken);
  return requestWithoutToken({
    url: url + "?page=" + page,
    method: "post",

    data,
    headers: {
      "Content-Type": "application/json;charset=UTF-8",
      "x-token": xToken,
    },
  });
}

export function postcall(url_me, data) {
  return request({
    url: url_me,
    data,
    method: "post",
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}
