import { Component, Input, OnInit } from '@angular/core';

@Component({
    selector: 'app-image-viewer',
    templateUrl: './image-viewer.component.html',
    styleUrls: ['./image-viewer.component.scss'],
    standalone: false
})
export class ImageViewerComponent implements OnInit {
  @Input() Image: any;
  zoom = 1;
  rotation = 0;
  constructor() { }

  ngOnInit() {
  }

  rotateImg() {
    this.rotation += 90; // Increment rotation by 90 degrees
    const img = document.getElementById('alertImage') as HTMLElement;
    img.style.transform = `scale(${this.zoom}) rotate(${this.rotation}deg)`;

  }
}
