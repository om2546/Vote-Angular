import { Component } from '@angular/core';
import { VoteService } from '../vote.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NgbModal, NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';
import { VoteDescriptionComponent } from '../modals/vote-description/vote-description.component';
import { VoteSubmitComponent } from '../modals/vote-submit/vote-submit.component';
import { VoteSummaryComponent } from '../modals/vote-summary/vote-summary.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule,NgbPaginationModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  voteItems: any[] = [];
  totalItems: number = 0;
  page: number = 1;
  pageSize: number = 10;
  constructor(
    private voteService: VoteService,
    private modalService: NgbModal
  ) { 

  }
  ngOnInit(): void {
    this.loadVotes();
  }

  async loadVotes(): Promise<void> {
    this.voteItems = [];
    await this.voteService.getVotes(this.page, this.pageSize).then(response => {
      console.log(123,response);
      this.voteItems = response.items;
      this.totalItems = response.totalItems;
    });

    console.log(this.voteItems);

  }

  showVoteDescription(vote: any): void {
      console.log(vote);
      const ref = this.modalService.open(VoteDescriptionComponent, { centered: true, size: 'lg' });
      ref.componentInstance.vote = vote;
    }
  
  showVote(vote: any): void {
    const ref = this.modalService.open(VoteSubmitComponent, { centered: true, size: 'lg' });
    ref.componentInstance.vote = vote;
  }

  showSummary(vote: any): void {
    const ref = this.modalService.open(VoteSummaryComponent, { centered: true, size: 'lg' });
    ref.componentInstance.vote = vote;
  }

  onPageChange(page: number): void {
    this.page = page;
    this.loadVotes();
  }



}
