import type {ICommentary} from '../interfaces/ICommentary.js'

export class HindiCommentary implements ICommentary
{
    addComment(message:string)
    {
        console.log(`Commentator ne bola: ${message}`);
    }
    announceGoal(teamName: string): void {
        this.addComment(`[${teamName}] Hawa mein uchle, header lagaya... aur ye goli ki raftar se seedha goal post ke andar! Kamaal ka goal!`);
    }    
}
