import type { IPlayer } from "../interfaces/IPlayer.js";

export abstract class Player implements IPlayer
{
    public name: string;
    constructor(name:string)
    {
        this.name=name;
    }

    run(teamName: string): void {
        console.log(`[${teamName}] ${this.name} is running`);
    }

    pass(teamName: string): void {
        console.log(`[${teamName}] ${this.name} passes the ball`);
    }

    celebrate():void
    {
        console.log(`${this.name} celebrates!!!`);
    }

    abstract performAction(teamName: string):void;
}