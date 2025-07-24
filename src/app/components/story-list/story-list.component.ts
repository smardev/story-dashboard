import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoryService } from '../../services/story.service';
import { Story } from '../../models/story.model';
import { HttpClientModule } from '@angular/common/http';

@Component({
selector: 'app-story-list',
standalone: true,
imports: [CommonModule,HttpClientModule],
templateUrl: './story-list.component.html',
styleUrls: ['./story-list.component.css']
})
export class StoryListComponent implements OnInit {
stories: Story[] = [];

constructor(private storyService: StoryService) {}

  ngOnInit(): void {
    this.storyService.getStories().subscribe((data: Story[]) => {
      this.stories = data;
    });
  }
}
