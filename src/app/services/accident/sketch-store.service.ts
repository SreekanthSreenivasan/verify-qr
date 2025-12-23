import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SketchStoreService {
  imageDataUrl: string | null = null;
  parts: string[] = [];

  set(image: string | null, parts: string[]) {
    this.imageDataUrl = image;
    this.parts = parts || [];
  }

  clear() {
    this.imageDataUrl = null;
    this.parts = [];
  }
}
