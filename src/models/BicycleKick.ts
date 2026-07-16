import type { IShotType } from "../interfaces/IShotType.js";

export class BicycleKick implements IShotType
{
    name="Bicycle Kick";
    executeShot(playerName: string, teamName: string): void {
        console.log(`[${teamName}] ${playerName} executes a Bicycle Kick!!!`);
    }
}