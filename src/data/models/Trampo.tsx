export interface Trampo {
    id: number;
    local: string;
    data: Date;
    horarioInicio: Date;
    horarioFim: Date;
    diaria: number;
    janta: string;
    taxaMinima: number;
    taxaMaxima: number;
    cidade: string;
    statusTrampo: number;
    userId: string;
}