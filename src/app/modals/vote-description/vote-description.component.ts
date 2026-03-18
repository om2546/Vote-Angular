import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { VoteItem } from '../../vote.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-vote-description',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vote-description.component.html',
  styleUrl: './vote-description.component.css'
})
export class VoteDescriptionComponent {

  @Input() vote!: VoteItem;
  constructor(
    public activeModal: NgbActiveModal,
  ) { }
  voteItem !: VoteItem;



}
