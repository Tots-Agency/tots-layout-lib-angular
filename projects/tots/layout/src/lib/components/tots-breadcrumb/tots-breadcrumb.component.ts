import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { TotsBreadcrumbItem } from '../../entities/tots-breadcrum-item';

@Component({
  selector: 'tots-breadcrumb',
  templateUrl: './tots-breadcrumb.component.html',
  styleUrls: ['./tots-breadcrumb.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class TotsBreadcrumbComponent {
  @Input() items: Array<TotsBreadcrumbItem> = [];
}
