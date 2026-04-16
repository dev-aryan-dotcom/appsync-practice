import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Apollo, gql } from 'apollo-angular';
import { Observable } from 'rxjs';
import { UserType } from '../store/users.model';
@Injectable({
  providedIn: 'root',
})
export class UserService {
    // constructor(private http: HttpClient){}
    // api = 'https://dummyjson.com/users'

    // getUsers(){
    //   return this.http.get(this.api)
    // }

    constructor(private apollo: Apollo){}

    getUsers(): Observable<any>{
      return this.apollo.watchQuery({
        query: gql`
        query getUsers{
         listUsers{
          id
          firstName
          age
        }
      }`
      }).valueChanges;
    }
}
