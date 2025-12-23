import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import MapView from '@arcgis/core/views/MapView';
import { NavController } from '@ionic/angular';
import { RasedLocation } from 'src/app/models/violation';
import Map from '@arcgis/core/Map';
import Basemap from '@arcgis/core/Basemap';
import TileLayer from '@arcgis/core/layers/TileLayer';
import Graphic from '@arcgis/core/Graphic';
import Point from '@arcgis/core/geometry/Point';
import { isPlatform } from '@ionic/angular';
import { ViolationService } from 'src/app/services/violation.service';
import { Geolocation } from '@capacitor/geolocation';
import * as locator from '@arcgis/core/rest/locator';
import VectorTileLayer from '@arcgis/core/layers/VectorTileLayer';

@Component({
  selector: 'app-map-preview',
  templateUrl: './map-preview.component.html',
  styleUrls: ['./map-preview.component.scss'],
  standalone: false
})
export class MapPreviewComponent implements OnInit, OnDestroy {
  @Input() selectedLocation;
  @Input() componentName: any;
  latitude: number = 0;
  longitude: number = 0;
  address: string = '';
  MOImap: Map = null;
  MOIview: MapView = null;
  SelectedAddress: any = null;
  administrativeArea = ''
  constructor(
    private navController: NavController,
    private violationService: ViolationService,
  ) { }
  ngOnDestroy(): void {
    console.log("Map onDestroy")
  }

  ngOnInit() { }

  async ngAfterViewInit(): Promise<void> {
    const permissionGranted = await this.checkLocationPermission();
    if (permissionGranted) {
      if (this.selectedLocation && this.selectedLocation != '') {
        let sloc = this.selectedLocation.split(',')
        this.latitude =
          sloc[0];
        this.longitude =
          sloc[1];
        // console.log('lat long',this.latitude,this.longitude);

      } else {
        await this.getLocationCoordinates();
      }
      this.initializeMap();
    }
  }

  async checkLocationPermission(): Promise<boolean> {
    if (isPlatform('capacitor')) {
      await Geolocation.requestPermissions();
      const permissionStatus = await Geolocation.checkPermissions();
      return permissionStatus?.location === 'granted';
    }
    return true;
  }

  async getLocationCoordinates(): Promise<void> {
    const position = await Geolocation.getCurrentPosition();
    this.latitude = position.coords.latitude;
    this.longitude = position.coords.longitude;
  }

  initializeMap(): void {
    const layer = new TileLayer({
      id: 'moi',
      title: 'خريطة وزارة الداخلية',
      url: 'https://kuwaitportal.paci.gov.kw/arcgisportal/rest/services/PACIArabic/MapServer/',
    });

    // this.MOImap = new Map({
    //   basemap: new Basemap({
    //     id: 'MOI',
    //     baseLayers: [layer],
    //   }),
    // });
    const basemapLayer = new VectorTileLayer({
      url: "https://kuwaitportal.paci.gov.kw/arcgis/sharing/rest/content/items/071bfc3561d44e81828ada6aa0a5a565/resources/styles/root.json"
    });

    const arabicLabelsLayer = new VectorTileLayer({
      url: "https://kuwaitportal.paci.gov.kw/arcgis/sharing/rest/content/items/1724f301878341f89326ef651a0d8b71/resources/styles/root.json"
    });

    const englishLabelsLayer = new VectorTileLayer({
      url: "https://kuwaitportal.paci.gov.kw/arcgis/sharing/rest/content/items/2f33117e3b5644d1a95ce940f38cae04/resources/styles/root.json"
    });

    const customBasemap = new Basemap({
      baseLayers: [basemapLayer, arabicLabelsLayer],
      title: "Custom Kuwait Basemap",
      id: "kuwait-basemap"
    });

    this.MOImap = new Map({
      basemap: customBasemap
    });

    this.MOIview = new MapView({
      container: this.componentName, // Ensure this matches the id of your map container element
      map: this.MOImap,
      zoom: 15,
      center: [this.longitude, this.latitude],
      constraints: {
        rotationEnabled: false, // Disable map rotation
        snapToZoom: false,
        minZoom: 10,
        maxZoom: 23,
      },
      navigation: {
        browserTouchPanEnabled: false, // Disable touch panning
        mouseWheelZoomEnabled: false, // Disable mouse wheel zooming
        // momentumEnabled: false,
      }
    });

    this.MOIview.when(() => {
      this.addMarker(this.longitude, this.latitude);
    });
  }


  async addMarker(longitude: number, latitude: number): Promise<void> {
    const point = new Point({
      longitude: longitude,
      latitude: latitude,
    });

    const pointGraphic = new Graphic({
      geometry: point,
      symbol: {
        type: "picture-marker",
        url: "./assets/img/location.png",
        width: "20px",
        height: "20px"
      }
    });

    this.MOIview.graphics.add(pointGraphic);

    this.MOIview.goTo({ target: pointGraphic.geometry });
    this.getPoints()


  }
  async getPoints(): Promise<void> {
    if (this.MOIview.graphics.length === 1) {
      const point = this.MOIview.graphics.getItemAt(0).geometry;
      const params: any = { location: point };
      const serviceUrl =
        'https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/reverseGeocode';

      try {
        const response = await locator.locationToAddress(serviceUrl, params);
        this.administrativeArea =
          response.attributes.Region;
        this.SelectedAddress = `${response.attributes.Address}, ${response.attributes.Neighborhood}, ${response.attributes.City}, ${response.attributes.Region}, ${response.attributes.CountryCode}`
        // this.isMenuOpen = true;
      } catch (error) {
        console.error('Error in reverse geocoding:', error);
      }
    }
  }
}
