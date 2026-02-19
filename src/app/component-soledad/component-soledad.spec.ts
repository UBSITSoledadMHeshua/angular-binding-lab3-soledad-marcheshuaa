import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentSoledad } from './component-soledad';

describe('ComponentSoledad', () => {
  let component: ComponentSoledad;
  let fixture: ComponentFixture<ComponentSoledad>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentSoledad]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComponentSoledad);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
