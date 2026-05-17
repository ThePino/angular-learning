import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExternalApi } from './external-api';

describe('ExternalApi', () => {
  let component: ExternalApi;
  let fixture: ComponentFixture<ExternalApi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExternalApi],
    }).compileComponents();

    fixture = TestBed.createComponent(ExternalApi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
