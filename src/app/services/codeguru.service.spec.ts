import { TestBed } from '@angular/core/testing';

import { CodeguruService } from './codeguru.service';

describe('CodeguruService', () => {
  let service: CodeguruService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CodeguruService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
