import { Player } from './Player.js';
export class Defender extends Player
{
    constructor(name:string)
    {
        super(name);
    }
    performAction(teamName:string):void
    {
        console.log(`[${teamName}] ${this.name} performs a strong tackle`);
    }
}