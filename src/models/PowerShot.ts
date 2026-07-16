import type { IShotType } from "../interfaces/IShotType.js";

export class PowerShot implements IShotType
{
    name="Power Shot";
    executeShot(playerName: string, teamName: string): void {
        console.log(`[${teamName}] ${playerName} unleashes a Power Shot!!!`);
    }
}