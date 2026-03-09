import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuService, MenuSection } from '../shared/menu.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css'],
})
export class MenuComponent {
  menuService = inject(MenuService);

  selectSection(section: MenuSection): void {
    this.menuService.setActiveSection(section);
  }

  toggle(itemId: number): void {
    this.menuService.toggleItem(itemId);
  }
}
