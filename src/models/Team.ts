import type { ITeam } from "../interfaces/ITeam.js";
import type { Player } from "./Player.js";

export class Team implements ITeam
{
    public name:string;
    public players:Player[];
    constructor(name:string)
    {
        this.name=name;
        this.players=[];
    }
    addPlayer(player:Player):boolean
    {
        if(this.players.length>=11) 
        {
            console.log("Team can have only 11 players");
            return false;
        }
        this.players.push(player);
        return true;
    }

    getPlayers():Player[]
    {
        return this.players;
    }
}