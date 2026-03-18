import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { NgbActiveModal, NgbProgressbarModule } from '@ng-bootstrap/ng-bootstrap';
import { VoteItem, VoteService } from '../../vote.service';

@Component({
  selector: 'app-vote-summary',
  standalone: true,
  imports: [CommonModule,NgbProgressbarModule],
  templateUrl: './vote-summary.component.html',
  styleUrl: './vote-summary.component.css'
})
export class VoteSummaryComponent {

  totalVotes: number = 0;

  @Input() vote!: VoteItem;
  constructor(
    public activeModal: NgbActiveModal,
    private voteService: VoteService
  ) { }
  
  voteItem !: VoteItem; 

  ngOnInit(): void {
    this.totalVotes = this.vote.voteOptions.reduce((sum, option) => sum + option.voteCount, 0);
    this.voteItem = this.vote;
    this.voteService.getVoteById(this.vote.id).then(vote => {
      this.voteItem = vote;
      this.totalVotes = this.voteItem.voteOptions.reduce((sum, option) => sum + option.voteCount, 0);
    }).catch(error => {
      console.error('Failed to fetch vote details:', error);
    });
    this.totalVotes = this.voteItem.voteOptions.reduce((sum, option) => sum + option.voteCount, 0);

  }

  getPercentage(count: number): number {
    if (this.totalVotes === 0) {
      return 0;
    }
    return (count / this.totalVotes) * 100;
  }
}
