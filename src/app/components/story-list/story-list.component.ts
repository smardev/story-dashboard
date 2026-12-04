import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StoryService } from '../../services/story.service';
import { Story } from '../../models/story.model';
import { HttpClientModule } from '@angular/common/http';

@Component({
selector: 'app-story-list',
standalone: true,
imports: [CommonModule, FormsModule, HttpClientModule],
templateUrl: './story-list.component.html',
styleUrls: ['./story-list.component.css']
})
export class StoryListComponent implements OnInit {
stories: Story[] = [];
filteredStories: Story[] = [];
searchTerm = '';
selectedCategory = 'Tout';
favoriteIds = new Set<number>();

private readonly fallbackStories: Story[] = [
  {
    story_id: 1,
    title: 'Le Lièvre et la Tortue',
    pdf_url: 'assets/books/lievre-tortue.pdf',
    cover_image: 'assets/images/covers/lievre-tortue.jpg',
    description: 'Une course pleine de leçons.',
    category_id: 1
  },
  {
    story_id: 2,
    title: 'Ali Baba',
    pdf_url: 'assets/books/ali-baba.pdf',
    cover_image: 'assets/images/covers/ali-baba.jpg',
    description: 'Une aventure au pays des Mille et Une Nuits.',
    category_id: 2
  },
  {
    story_id: 3,
    title: 'Les Aventures de Sindbad',
    pdf_url: 'assets/books/sindbad.pdf',
    cover_image: 'assets/images/covers/sindbad.jpg',
    description: 'Un voyage extraordinaire en mer.',
    category_id: 3
  },
  {
    story_id: 4,
    title: 'La Reine des Neiges',
    pdf_url: 'assets/books/reine-des-neiges.pdf',
    cover_image: 'assets/images/covers/reine-des-neiges.jpg',
    description: 'Une histoire magique pleine de courage.',
    category_id: 2
  }
];

constructor(private storyService: StoryService) {}

  ngOnInit(): void {
    this.storyService.getStories().subscribe({
      next: (data: Story[]) => {
        this.stories = data.length > 0 ? data : this.fallbackStories;
        this.applyFilters();
      },
      error: () => {
        this.stories = this.fallbackStories;
        this.applyFilters();
      }
    });
  }

  applyFilters(): void {
    const term = this.searchTerm.trim().toLowerCase();
    const category = this.selectedCategory.toLowerCase();
    this.filteredStories = this.stories.filter(story => {
      const matchesSearch = !term ||
        story.title.toLowerCase().includes(term) ||
        story.description.toLowerCase().includes(term);
      const matchesCategory = this.selectedCategory === 'Tout' ||
        this.categoryName(story.category_id) === this.selectedCategory ||
        story.title.toLowerCase().includes(category) ||
        story.description.toLowerCase().includes(category);
      return matchesSearch && matchesCategory;
    });
  }

  private categoryName(categoryId: number): string {
    switch (categoryId) {
      case 1:
        return 'Animaux';
      case 2:
        return 'Contes classiques';
      case 3:
        return 'Aventures';
      default:
        return '';
    }
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.applyFilters();
  }

  toggleFavorite(storyId: number): void {
    if (this.favoriteIds.has(storyId)) {
      this.favoriteIds.delete(storyId);
    } else {
      this.favoriteIds.add(storyId);
    }
  }

  isFavorite(storyId: number): boolean {
    return this.favoriteIds.has(storyId);
  }

  showCoverPlaceholder(event: Event): void {
    const image = event.target;
    if (!(image instanceof HTMLImageElement)) {
      return;
    }

    image.onerror = null;
    image.src = 'assets/images/covers/cover-placeholder.svg';
  }
}
