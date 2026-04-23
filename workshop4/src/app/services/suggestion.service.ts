import { Injectable } from '@angular/core';
import { Suggestion } from '../models/suggestion';

@Injectable({
  providedIn: 'root'
})
export class SuggestionService {

  private suggestions: Suggestion[] = [];

  getAll(): Suggestion[] {
    return this.suggestions;
  }

  add(s: Suggestion) {
    this.suggestions.push(s);
  }
}