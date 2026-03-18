import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VoteSubmitComponent } from './vote-submit.component';

describe('VoteSubmitComponent', () => {
  let component: VoteSubmitComponent;
  let fixture: ComponentFixture<VoteSubmitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VoteSubmitComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(VoteSubmitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
