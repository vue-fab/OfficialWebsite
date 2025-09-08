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

    static JumpPeople(id: string) {
        navigateTo(`/people/${id}`)
    }

    static JumpSearch(mediaType: string) {
        navigateTo(`/search/${mediaType}`)
    }
}
    
