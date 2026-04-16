import { inject } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { UserService } from "../services/user-service";
import * as UsersActions from './users.actions'
import { catchError, map, of, switchMap } from "rxjs";
import { UserType } from "./users.model";

export class UsersEffects{
    private actions$ = inject(Actions)
    private userService = inject(UserService)

    loadUsers$ = createEffect(() => 
        this.actions$.pipe(
            ofType(UsersActions.loadUsers),
            switchMap(() =>
                this.userService.getUsers().pipe(
                    map((res:any) => UsersActions.loadUsersSuccess({Users: res?.data?.listUsers ?? []})),
                    catchError(()=> of(UsersActions.loadUsersFailure({error:"Failed to fetch users"})))
                )
            )
        )
    )
}