import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchZoneComponent } from '../search-zone/search-zone.component';
import { DataTableComponent } from '../data-table/data-table.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, SearchZoneComponent, DataTableComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

}
