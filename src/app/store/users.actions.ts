import { createAction } from "@ngrx/store";
import { props } from "@ngrx/store";
import { UserType } from "./users.model";

export const loadUsers = createAction(
    '[Users] Load Users'
)

export const loadUsersSuccess = createAction(
    '[Users] Load Users Success',
    props<{Users: UserType[]}>()
)

export const loadUsersFailure = createAction(
    '[Users] Load Users Failure',
    props<{error: string}>()
)