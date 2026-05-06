import { TestBed } from '@angular/core/testing';

import { Geometry } from './geometry';

describe('Geometry', () => {
  let service: Geometry;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Geometry);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should calculate the circle area correctly', () => {
    // arrange (input)
    const radius = 5;

    // Act
    const area = service.calculateCircleArea(radius);

    // Assert
    expect(area).toBeCloseTo(78.5398);
  })
});
