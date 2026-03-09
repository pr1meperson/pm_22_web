import { Component } from '@angular/core';
import { SidebarComponent } from '../../components/sidebar/sidebar';
import { MainContentComponent } from '../../components/main-content/main-content';

@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [SidebarComponent, MainContentComponent],
  template: `
   <div class="container my-3">
      <div class="row shadow-lg bg-white" style="border-radius: 15px; overflow: hidden;">
        
        <div class="col-lg-4 p-0" style="background-color: #1a292e; color: white;">
          <app-sidebar></app-sidebar>
        </div>

        <div class="col-lg-8 p-0 bg-white">
          <app-main-content></app-main-content>
        </div>

      </div>
    </div>
  `,
  styles: [`
    app-sidebar, app-main-content { display: block; height: 100%; }
  `]
})
export class ResumeComponent { }