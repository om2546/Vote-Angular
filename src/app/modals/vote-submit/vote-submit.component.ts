import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { NgbActiveModal, NgbProgressbarModule } from '@ng-bootstrap/ng-bootstrap';
import { VoteItem, VoteService } from '../../vote.service';

@Component({
  selector: 'app-vote-submit',
  standalone: true,
  imports: [CommonModule,NgbProgressbarModule],
  templateUrl: './vote-submit.component.html',
  styleUrl: './vote-submit.component.css'
})
export class VoteSubmitComponent {
  totalVotes: number = 0;
  selectedOptionId: number | null = null;
  isSubmitting: boolean = false;
  submitError: string = '';
  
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

      selectOption(optionId: number): void {
        this.selectedOptionId = optionId;
      }

      async submitVote(): Promise<void> {
        if (this.selectedOptionId === null || this.isSubmitting) {
          return;
        }

        this.isSubmitting = true;
        this.submitError = '';

        try {
          await this.voteService.castVote(this.selectedOptionId);
          const updatedVote = await this.voteService.getVoteById(this.vote.id);
          this.voteItem = updatedVote;
          this.totalVotes = this.voteItem.voteOptions.reduce((sum, option) => sum + option.voteCount, 0);
          this.activeModal.close(this.voteItem);
        } catch {
          this.submitError = 'Failed to submit vote';
        } finally {
          this.isSubmitting = false;
        }
      }
  
    getPercentage(count: number): number {
      if (this.totalVotes === 0) {
        return 0;
      }
      return (count / this.totalVotes) * 100;
    }

}
