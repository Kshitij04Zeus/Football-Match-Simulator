import { Player } from './Player.js';
export class Goalkeeper extends Player
{
    constructor(name:string)
    {
        super(name);
    }
    performAction(teamName:string):void
    {
        console.log(`[${teamName}] ${this.name} saves the goal`);
    }
}