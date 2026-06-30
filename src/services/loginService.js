import api from "./api";

export const login = (usuario) => {
  return api
    .post("/login", usuario)
    .then((resposta) => {
      return resposta.data;
    })
    .catch((error) => {
      console.log(`error em loginService: ${error}`);

      throw error;
    });
};

export const checkCode = (code) => {
  return api
    .post('/check-code', code)
    .then((resposta) => {
      return resposta.data
    })
    .catch((error) => {
      console.log(`error em loginService: ${error}`)

      throw error
    })
}

export const checkPhone = (phone) => {
  console.log('JSON.stringify(phone)', JSON.stringify(phone))
  return api
    .post('/login/check-phone', JSON.stringify(phone))
    .then((resposta) => {
      return resposta.data
    })
    .catch((error) => {
      console.log(`error em loginService: ${error}`)

      throw error
    })
}

export const createUserName = (user) => {
  console.log('user', user)

  return api
    .post('/login/create-user', user)
    .then((resposta) => {
      return resposta.data
    })
    .catch((error) => {
      console.log(`error em loginService: ${error}`)

      throw error
    })
}

export const updateUserPassword = (user) => {
  return api
    .post('/login/update-password', user)
    .then((resposta) => {
      return resposta.data
    })
    .catch((error) => {
      console.log(`error em loginService: ${error}`)

      throw error
    })
}
