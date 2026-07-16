import type { IShotType } from '../interfaces/IShotType.js';
import { Player } from './Player.js';
export class Striker extends Player
{
    private shotType:IShotType;
    constructor(name:string, shotType:IShotType)
    {
        super(name);
        this.shotType=shotType;
    }
    performAction(teamName: string):void
    {
        this.shotType.executeShot(this.name,teamName);
    }
}