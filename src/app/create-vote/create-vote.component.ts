import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { VoteService } from '../vote.service';

@Component({
  selector: 'app-create-vote',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-vote.component.html',
  styleUrl: './create-vote.component.css'
})
export class CreateVoteComponent {


}
