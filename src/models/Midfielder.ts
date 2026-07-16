import { Player } from './Player.js';
export class Midfielder extends Player
{
    constructor(name:string)
    {
        super(name);
    }
    performAction(teamName:string):void
    {
        console.log(`[${teamName}] ${this.name} makes a long pass`);
    }
}