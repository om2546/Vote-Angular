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

  form = this.fb.group({
    topic: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required, Validators.minLength(5)]],
    voteOptions: this.fb.array([
      this.fb.control('', [Validators.required, Validators.minLength(1)]),
      this.fb.control('', [Validators.required, Validators.minLength(1)])
    ])
  });

  get voteOptions() : FormArray{
    return this.form.get('voteOptions') as FormArray;
  }

  constructor(
    private voteService: VoteService,
    private fb: FormBuilder,
    private router: Router
  ) { }

  addOption(): void {
    this.voteOptions.push(this.fb.control('', [Validators.required, Validators.minLength(1)]));
  }

  removeOption(index: number): void {
    if (this.voteOptions.length > 2) {
      this.voteOptions.removeAt(index);
    }
  }

  isFormInvalid(): boolean {
    return this.form.invalid || this.voteOptions.length < 2;
  }
  async submit(): Promise<void> {
    console.log(this.form.value);
    if (this.isFormInvalid()) {
      this.form.markAllAsTouched();
      return;
    }
    const { topic, description, voteOptions } = this.form.value;

    this.voteService.createVote({
      topic: topic!,
      description: description!,
      voteOptions: voteOptions!.map(option => ({ option }))
    }).then(() => {
      alert('Vote created successfully'); 
      this.form.reset();
      this.router.navigate(['/home']);
    }).catch(() => {
      alert('Failed to create vote');
    });
  }

}
