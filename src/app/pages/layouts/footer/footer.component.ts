import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzLayoutModule } from 'ng-zorro-antd/layout';

@Component({
  standalone: true,
  selector: 'app-footer',
  imports: [CommonModule, NzLayoutModule],
  templateUrl: './footer.component.html'
})
export class FooterComponent { }
