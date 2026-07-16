import type {ICommentary} from '../interfaces/ICommentary.js'

export class EnglishCommentary implements ICommentary
{
    addComment(message:string)
    {
        console.log(`Commentator says: ${message}`);
    }
    announceGoal(teamName: string): void {
        this.addComment(`${teamName} has scored a goal!!`);
    }
}
