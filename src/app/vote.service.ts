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

  async createVote(data: { topic: string; description: string; voteOptions: any }): Promise<VoteItem> {
    const response = await fetch(this.baseUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      throw new Error('Failed to create vote');
    }
    return response.json();
  }

  async getVotes(page=1, pageSize=10): Promise<any> {
    const response = await fetch(`${this.baseUrl}?page=${page}&pageSize=${pageSize}`);
    if (!response.ok) {
      throw new Error('Failed to fetch votes');
    }
    return response.json();
  }

  async getVoteById(id: number): Promise<VoteItem> {
    const response = await fetch(`${this.baseUrl}/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch vote');
    }
    return response.json();
  }

  async castVote(optionId: number): Promise<void> {
    const response = await fetch(`${this.baseUrl}/cast/${optionId}`, {
      method: 'POST'
    });
    if (!response.ok) {
      throw new Error('Failed to cast vote');
    }
  }
}
