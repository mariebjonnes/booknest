// Detta är här vi definierar vår user och vilka egenskaper/types den har. Sen kan vi använda detta i hela vår app.

export interface User {
    user_id: number
    username: string
    email: string
    password: string
}
