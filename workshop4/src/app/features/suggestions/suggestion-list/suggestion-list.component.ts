import { Component } from '@angular/core';
import { SuggestionService } from 'src/app/services/suggestion.service';
import { Suggestion } from 'src/app/models/suggestion';

@Component({
  selector: 'app-suggestion-list',
  templateUrl: './suggestion-list.component.html'
})
export class SuggestionListComponent {

  suggestions: Suggestion[] = [];

  constructor(private suggestionService: SuggestionService) {
    this.suggestions = this.suggestionService.getAll();
  }
}