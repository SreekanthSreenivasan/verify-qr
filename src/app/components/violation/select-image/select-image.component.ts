import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, Input, OnInit, Output, EventEmitter, QueryList, ViewChild, ViewChildren } from '@angular/core';

import { ActionSheetController, IonCard, IonImg, LoadingController, Platform, ToastController } from '@ionic/angular';
import { Camera, CameraResultType, CameraSource, Photo } from '@capacitor/camera';
import { finalize } from 'rxjs/operators';
import { LocalFile } from 'src/app/models/Images';
import { SharedService } from 'src/app/services/shared-service.service';
import { ViolationService } from 'src/app/services/violation.service';
import { NgxImageCompressService } from 'ngx-image-compress';


@Component({
    selector: 'app-select-image',
    templateUrl: './select-image.component.html',
    styleUrls: ['./select-image.component.scss'],
    standalone: false
})





export class SelectImageComponent implements OnInit, AfterViewInit {

    @ViewChild('firstImg', { read: ElementRef }) firstImage: ElementRef<HTMLIonCardElement>;
    @ViewChild('secondImg', { read: ElementRef }) secondImg: ElementRef<HTMLIonCardElement>;
    @Input() img_validation = false
    @Output() checkimage = new EventEmitter<any>();
    longPressActive = false


    selectedImages = []
    constructor(
        private plt: Platform,
        private imageCompress: NgxImageCompressService,
        private violationService: ViolationService,
        private changeDetector: ChangeDetectorRef,
        private actionSheetController: ActionSheetController,
        private sharedService: SharedService
    ) {

    }
    ngAfterViewInit(): void {
    }


    async ngOnInit() {
    }

    imageChanged() {
        this.checkimage.emit(this.selectedImages?.length > 0)
    }


    async deleteImage(file) {
        let phot = this.selectedImages?.indexOf(file)
        this.selectedImages.splice(phot, 1)
        this.violationService.vioaltionImagesSignal.set(this.selectedImages)
        this.imageChanged()
    }


    async selectImage() {
        try {
            // Show action sheet for camera or gallery selection
            const actionSheet = await this.actionSheetController.create({
                mode: 'ios',
                buttons: [
                    {
                        text: 'التقط صورة',
                        icon: 'camera',
                        handler: () => {
                            this.captureImage(CameraSource.Camera);
                        }
                    },
                    {
                        text: 'اختار صورة',
                        icon: 'images',
                        handler: () => {
                            this.captureImage(CameraSource.Photos);
                        }
                    }
                ]
            });
            await actionSheet.present();

        } catch (err) {
            this.sharedService.presentToast("حدث خطأ في التقاط الصوره")
            console.log("Error:", err);
        }
    }





    async captureImage(source: CameraSource) {
        const image = await Camera.getPhoto({
            quality: 90,
            allowEditing: false,
            resultType: CameraResultType.DataUrl,
            source: source
        });

        if (image) {
            //console.log('Size in bytes before compression is now:', this.imageCompress.byteCount(image.dataUrl));
            this.compressFile(image.dataUrl)
        }

    }

    // Create a new file from a capture image
    async saveImage(photo: Photo) {

        let photoData = `data:image/jpeg;base64,${photo.base64String}`

        this.selectedImages.push(photoData)

        this.violationService.vioaltionImagesSignal.set(this.selectedImages)
        this.changeDetector.detectChanges()
    }

    imgResultBeforeCompression: string = '';
    imgResultAfterCompression: string = '';

    compressFile(image) {
        this.imageCompress.compressFile(image, orientation, 50, 50) // 50% ratio, 50% quality
            .then(compressedImage => {
                this.imgResultAfterCompression = compressedImage;
                // console.log('Size in bytes after compression is now:', this.imageCompress.byteCount(compressedImage));
                // console.log((compressedImage))
                this.selectedImages.push(compressedImage)
                this.violationService.vioaltionImagesSignal.set(this.selectedImages)
                this.imageChanged()
                this.changeDetector.detectChanges()
            });
    }
}
