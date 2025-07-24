import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { StoryService } from '../../services/story.service';
import { CategoryService } from '../../services/category.service';
import {  Story } from '../../models/story.model';
import { Category } from '../../models/category.model';
import { HttpClientModule } from '@angular/common/http';

@Component({
selector: 'app-story-form',
standalone: true,
imports: [CommonModule, FormsModule,HttpClientModule],
templateUrl: './story-form.component.html',
styleUrls: ['./story-form.component.css']
})
export class StoryFormComponent implements OnInit {
story: Story = {
story_id: 0,
title: '',
pdf_url: '',
cover_image: '',
description: '',
category_id: 0
};

categories: Category[] = [];

constructor(private storyService: StoryService, private categoryService: CategoryService) {}

  ngOnInit(): void {
    this.categoryService.getCategories().subscribe((data: Category[]) => {
      this.categories = data;
    });
  }

  onSubmit(): void {
    if (this.story.story_id) {
      this.storyService.updateStory(this.story.story_id, this.story).subscribe();
    } else {
      this.storyService.createStory(this.story).subscribe();
    }
  }
}
