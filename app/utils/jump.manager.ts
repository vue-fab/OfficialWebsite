export enum MediaType {
    Movie = 'movie',
    TV = 'tv',
}

export class JumpManager {
    static JumpDashboard (){
        
    }

    static JumpMediaDetail(id: string) {
        navigateTo(`/time/info/${id}`)
    }
}
    
