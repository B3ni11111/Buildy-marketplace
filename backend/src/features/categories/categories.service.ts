import { Injectable } from '@nestjs/common';
import { mockCategories, Category } from '../../data/categories';

@Injectable()
export class CategoriesService {
  private categories = [...mockCategories];

  findAll(): Category[] {
    return this.categories;
  }

  create(categoryData: Partial<Category>): Category {
    const newCategory: Category = {
      id: `cat-${this.categories.length + 1}`,
      name: categoryData.name || '',
      description: categoryData.description || '',
      icon: categoryData.icon || '',
    };
    this.categories.push(newCategory);
    return newCategory;
  }
}
