export interface Auth {
    user:    User;
    token:   string;
    message: string;
}

export interface User {
    id:       string;
    username: null;
    name:     string;
}


export interface Credentials {
    username: string;
    password: string;
}

export interface Register {
    username: string;
    name:     string;
    password: string;
    role:     string;
}
