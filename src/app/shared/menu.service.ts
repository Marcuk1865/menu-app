import { Injectable, signal, computed } from '@angular/core';

export interface MenuItem {
  id: number;
  name: string;
  value: number;
  checked: boolean;
}

export interface MenuSection {
  id: number;
  name: string;
  items: MenuItem[];
}

const MENU_DATA: MenuSection[] = [
  {
    id: 1,
    name: 'Тип 1',
    items: [
      { id: 1, name: 'Item 1', value: 20, checked: false },
      { id: 2, name: 'Item 2', value: 30, checked: false },
      { id: 3, name: 'Item 3', value: 40, checked: false },
      { id: 4, name: 'Item 4', value: 50, checked: false },
    ],
  },
  {
    id: 2,
    name: 'Тип 2',
    items: [
      { id: 5, name: 'Option A', value: 15, checked: false },
      { id: 6, name: 'Option B', value: 25, checked: false },
      { id: 7, name: 'Option C', value: 35, checked: false },
      { id: 8, name: 'Option D', value: 45, checked: false },
    ],
  },
  {
    id: 3,
    name: 'Тип 3',
    items: [
      { id: 9,  name: 'Alpha', value: 10, checked: false },
      { id: 10, name: 'Beta',  value: 20, checked: false },
      { id: 11, name: 'Gamma', value: 30, checked: false },
    ],
  },
];

@Injectable({ providedIn: 'root' })
export class MenuService {
  sections = signal<MenuSection[]>(JSON.parse(JSON.stringify(MENU_DATA)));
  activeSection = signal<MenuSection>(JSON.parse(JSON.stringify(MENU_DATA[0])));

  selectedItems = computed(() => this.activeSection().items.filter(i => i.checked));
  selectedCount = computed(() => this.selectedItems().length);
  totalValue = computed(() => this.selectedItems().reduce((sum, i) => sum + i.value, 0));

  setActiveSection(section: MenuSection): void {
    const found = this.sections().find(s => s.id === section.id);
    if (found) this.activeSection.set(found);
  }

  toggleItem(itemId: number): void {
    this.sections.update(sections =>
      sections.map(section => ({
        ...section,
        items: section.items.map(item =>
          item.id === itemId ? { ...item, checked: !item.checked } : item
        ),
      }))
    );
    const updated = this.sections().find(s => s.id === this.activeSection().id)!;
    this.activeSection.set(updated);
  }
}
