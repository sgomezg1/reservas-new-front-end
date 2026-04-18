export interface SalasPublic {
    success: boolean;
    salas: Salas;
}

export interface Salas {
    current_page: number;
    data: Sala[];
    first_page_url: string;
    from: number;
    last_page: number;
    last_page_url: string;
    links: Link[];
    next_page_url: null;
    path: string;
    per_page: number;
    prev_page_url: null;
    to: number;
    total: number;
}

export interface Sala {
    id_sala: number;
    nom_sala: string;
    slug?: string;
    foto_sala: string;
    precio_sala: number;
    equipos_sala: EquiposSala[];
    estado_sala?: boolean;
    created_at?: Date;
    updated_at?: Date;
}

export interface EquiposSala {
    id_equipos_sala: number;
    sala_pertenece: number;
    img_equipo: string;
    estado_sala: boolean;
    nom_equipo: string;
}

export interface Link {
    url: null | string;
    label: string;
    page: number | null;
    active: boolean;
}
