import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Story } from '../models/story.model';
import { environment } from '../../environments/environment';


@Injectable({
providedIn: 'root'
})
export class StoryService {
private apiUrl = 'http://localhost:8080/api/stories';

constructor(private http: HttpClient) {}

  getStories(): Observable<Story[]> {
    return this.http.get<Story[]>(this.apiUrl);
  }

  getStory(id: number): Observable<Story> {
    return this.http.get<Story>(`${this.apiUrl}/${id}`);
  }

  createStory(story: Story): Observable<Story> {
    return this.http.post<Story>(this.apiUrl, story);
  }

  updateStory(id: number, story: Story): Observable<Story> {
    return this.http.put<Story>(`${this.apiUrl}/${id}`, story);
  }

  deleteStory(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
