import { createReducer, on } from "@ngrx/store";
import * as UsersActions from './users.actions'
import { UserType } from "./users.model";

export interface AppState{
    Users: UserType[],
    loading: boolean,
    error: string
}

export const initialState: AppState = {
    Users: [],
    loading: false,
    error: ''
}

export const UsersReducer = createReducer(
    initialState,

    on(UsersActions.loadUsers, (state) => ({
        ...state,
        loading: true
    })),
    
    on(UsersActions.loadUsersSuccess, (state, {Users}) => ({
        ...state,
        Users: Users,
        loading: false
    })),
    on(UsersActions.loadUsersFailure, (state, {error}) => ({
        ...state,
        loading: false,
        error: error
    }))
)