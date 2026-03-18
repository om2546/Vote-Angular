import { Injectable } from '@angular/core';

export interface VoteOption{
  id:number;
  option:string;
  voteCount:number;
}

export interface VoteItem{
  id:number;
  topic:string;
  description:string;
  createAt:Date;
  voteOptions:VoteOption[];
}

@Injectable({
  providedIn: 'root'
})
export class VoteService {

  private readonly baseUrl = 'https://localhost:7030/api/vote';
  constructor() { }

}
