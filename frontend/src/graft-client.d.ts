// 'graft-client' is an alias for the generated Graft package (see vite.config.ts).
declare module 'graft-client' {
  export const GraftConfig: { host: string }
  export class TopicService {
    constructor()
    getStatus(): Promise<string>
    listTopics(): Promise<string>
    saveDraft(filename: string, content: string): Promise<string>
  }
}
