import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { UserType } from '../store/users.model';
import { Store } from '@ngrx/store';
import { AppState } from '../store/users.reducer';
import { loadUsers } from '../store/users.actions';
import { loadingSelector, userSelector } from '../store/users.selector';
import { AsyncPipe, CommonModule } from '@angular/common';
import { UserService } from '../services/user-service';

@Component({
  selector: 'app-users-list',
  imports: [AsyncPipe, CommonModule],
  templateUrl: './users-list.html',
  styleUrl: './users-list.css',
})
export class UsersList {

  Users$!: Observable<UserType[]>
  loading$!: Observable<boolean> 
  constructor(private store: Store<AppState>, private userService: UserService){}

  ngOnInit(){
    this.loading$ = this.store.select(loadingSelector)
    this.store.dispatch(loadUsers())
    this.Users$ = this.store.select(userSelector)
    // console.log((this.Users$.subscribe((data:any) => {
    //   console.log(data);
    // })));
  }
}
