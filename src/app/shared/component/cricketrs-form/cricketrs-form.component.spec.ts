import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CricketrsFormComponent } from './cricketrs-form.component';

describe('CricketrsFormComponent', () => {
  let component: CricketrsFormComponent;
  let fixture: ComponentFixture<CricketrsFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CricketrsFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CricketrsFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
