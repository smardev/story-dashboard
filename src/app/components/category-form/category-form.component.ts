import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../services/category.service';
import { Category } from '../../models/category.model';
import { HttpClientModule } from '@angular/common/http';

@Component({
selector: 'app-category-form',
standalone: true,
imports: [CommonModule, FormsModule, HttpClientModule],
templateUrl: './category-form.component.html',
styleUrls: ['./category-form.component.css']
})
export class CategoryFormComponent implements OnInit {
category: Category = {
category_id: 0,
name: '',
cover_image: '',
description: ''
};

constructor(private categoryService: CategoryService) {}

  ngOnInit(): void {}

  onSubmit(): void {
    if (this.category.category_id) {
      this.categoryService.updateCategory(this.category.category_id, this.category)
        .subscribe(response => {
          console.log('Category updated successfully!', response);
        }, error => {
          console.error('Error updating category:', error);
        });
    } else {
      this.categoryService.createCategory(this.category)
        .subscribe(response => {
          console.log('Category created successfully!', response);
        }, error => {
          console.error('Error creating category:', error);
        });
    }
  }
}
