import { createSelector } from "@ngrx/store";
import { createFeatureSelector } from "@ngrx/store";
import { AppState } from "./users.reducer";


export const UserStoreSelector = createFeatureSelector<AppState>("Users")

export const userSelector = createSelector(
    UserStoreSelector,

    (state) => state.Users
)

export const errorSelector = createSelector(
    UserStoreSelector,

    (state) => state.error
)

export const loadingSelector = createSelector(
    UserStoreSelector,

    (state) => state.loading
)
