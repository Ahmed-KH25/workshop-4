import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SuggestionFormComponent } from './features/suggestions/suggestion-form/suggestion-form.component';
import { SuggestionListComponent } from './features/suggestions/suggestion-list/suggestion-list.component';

const routes: Routes = [
  { path: 'add', component: SuggestionFormComponent },
  { path: 'suggestions', component: SuggestionListComponent },
  { path: '', redirectTo: 'suggestions', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}