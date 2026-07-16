import type { IShotType } from "../interfaces/IShotType.js";

export class CurveBall implements IShotType
{
    name="Curve Ball";
    executeShot(playerName: string, teamName: string): void {
        console.log(`[${teamName}] ${playerName} unleashes a Curve Ball!!!`);
    }
}