export interface Trampo {
    id: number;
    local: string;
    data: Date;
    horarioInicio: Date;
    horarioFim: Date;
    diaria: number;
    janta: string;
    taxaMin: number;
    taxaMax: number;
    cidade: string;
    statusTrampo: number;
    userId: string;
}