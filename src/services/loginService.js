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
