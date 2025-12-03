import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilterHeroTableComponent } from './filter-hero-table.component';

describe('FilterHeroTableComponent', () => {
  let component: FilterHeroTableComponent;
  let fixture: ComponentFixture<FilterHeroTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FilterHeroTableComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FilterHeroTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
