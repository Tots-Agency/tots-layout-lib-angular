import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'tots-subtitle-item-navigation',
  templateUrl: './subtitle-item-navigation.component.html',
  styleUrls: ['./subtitle-item-navigation.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class SubtitleItemNavigationComponent {

  @Input() data: any;

}
