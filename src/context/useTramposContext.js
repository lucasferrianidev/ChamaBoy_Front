import { useContext } from "react";
import { TrampoContext } from "./TrampoProvider";

export default function useTrampoContext() {
    const context = useContext(TrampoContext)
    if (!context) {
        throw new Error("Tentando acessar o contexto fora do TrampoProvider");
    }    
    return context
}