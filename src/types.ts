import type { Timestamp } from "firebase/firestore";

//aqui eh so declaracao de variavel....

export type Role = "admin" | "user";

export type QueueStatus =
    | "waiting"
    |"called"
    |"on_the_way"
    |"in_bath"
    |"done";

export type IleSettings = {
    responseTimeoutMinutes: number;
    maxBathMinutes: number;
    positionsBack:number;

};

export type Ile = {
    id:string;
    name:string;
    accessCode:string;
    settings:IleSettings;
};

export type Member = {
    id:string;
    name:string;
    role:Role;
    ileId:string
};

export type QueueEntry = {
    id:string;
    memberId:string;
    memberName:string;
    status:QueueStatus;
    order:number;
    joinedAt: Timestamp|null;

};

