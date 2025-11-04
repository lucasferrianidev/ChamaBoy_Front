import { useContext } from "react";
import { LoginContext } from "./LoginProvider";

export default function useLoginContext() {
  const context = useContext(LoginContext);
  if (!context) {
    throw new Error("Tentando acessar o contexto fora do LoginProvider");
  }
  return context;
}
