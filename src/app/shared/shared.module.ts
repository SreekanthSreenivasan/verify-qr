import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DateFormatPipe } from 'src/app/custom-pipes/date-format.pipe';
import { SearchFilterPipe } from '../custom-pipes/search-filter.pipe';
import { AgePipe } from '../custom-pipes/age.pipe';
import { RouterModule } from '@angular/router';
import { RasedHeaderComponent } from '../components/shared/rased-header/rased-header.component';
import { PersonInfoCardComponent } from '../components/shared/person-info-card/person-info-card.component';
import { KuwaitiVehicleListComponentComponent } from '../components/Vehicle/kuwaiti-vehicle-list-component/kuwaiti-vehicle-list-component.component';
import { MenuComponent } from '../components/shared/menu/menu.component';
import { TimeFormatPipe } from '../custom-pipes/time-format.pipe';
import { CreateViolationComponent } from '../components/violation/create-violation/create-violation.component';
import { ViolationTimelineComponent } from '../components/violation/violation-timeline/violation-timeline.component';
import { SelectImageComponent } from '../components/violation/select-image/select-image.component';
import { GccSearchComponent } from '../components/Vehicle/gcc-search/gcc-search.component';
import { VinVehicleSearchComponent } from '../components/Vehicle/vin-vehicle-search/vin-vehicle-search.component';
import { KuwaitiVehicleSearchComponent } from '../components/Vehicle/kuwaiti-vehicle-search/kuwaiti-vehicle-search.component';
import { MapPreviewComponent } from '../components/violation/map-preview/map-preview.component';
import { SearchBarComponent } from '../components/search-bar/search-bar.component';
import { HomeLoadingComponent } from '../components/loading/home-loading/home-loading.component';
import { ListLoadingComponent } from '../components/loading/list-loading/list-loading.component';
import { ProfileLoadingComponent } from '../components/loading/profile-loading/profile-loading.component';
import { StatisticDateRangeComponent } from '../components/violation/statistic-date-range/statistic-date-range.component';
import { ViolationStaticListComponent } from '../components/violation/violation-static-list/violation-static-list.component';
import { ViolationResultLoadingComponent } from '../components/loading/violation-result-loading/violation-result-loading.component';
import { PinCreationModalComponent } from '../components/pin-creation-modal/pin-creation-modal.component';
import { NgOtpInputModule } from 'ng-otp-input';
import { GCCListComponent } from '../components/Vehicle/gcclist/gcclist.component';
import { PersonIndicatorsComponent } from '../components/person-indicators/person-indicators.component';
import { DynamicPopoverComponent } from '../components/dynamic-popover/dynamic-popover.component';
import { MarineCraftDetailsLoadingComponent } from '../components/loading/marine-craft-details-loading/marine-craft-details-loading.component';
import { VehicleProfileLoadingComponent } from '../components/loading/vehicle-profile-loading/vehicle-profile-loading.component';
import { PlaceholderComponent } from '../components/loading/placeholder/placeholder.component';
import { IndividualInquiryComponent } from '../components/violation-inquiry/individual-inquiry/individual-inquiry.component';
import { CompanyInquiryComponent } from '../components/violation-inquiry/company-inquiry/company-inquiry.component';
import { PublicOrgInquiryComponent } from '../components/violation-inquiry/public-org-inquiry/public-org-inquiry.component';
import { ByTicketdetailsInquiryComponent } from '../components/violation-inquiry/by-ticketdetails-inquiry/by-ticketdetails-inquiry.component';
import { ReverseStringPipe } from '../custom-pipes/reverse-string.pipe';
import { PinchZoomComponent } from '@meddv/ngx-pinch-zoom';
import { ImageViewerComponent } from '../components/image-viewer/image-viewer.component';
// import { SketchModalComponent } from '../components/accident/sketch-modal/sketch-modal.component';
// import { AccidentTimelineComponent } from '../components/accident/accident-timeline/accident-timeline.component';

@NgModule({
  declarations: [
    DateFormatPipe,
    TimeFormatPipe,
    AgePipe,
    ReverseStringPipe,
    MenuComponent,
    SearchFilterPipe,
    RasedHeaderComponent,
    PersonInfoCardComponent,
    ViolationTimelineComponent,
    KuwaitiVehicleListComponentComponent,
    CreateViolationComponent,
    SelectImageComponent,
    GccSearchComponent,
    VinVehicleSearchComponent,
    KuwaitiVehicleSearchComponent,
    MapPreviewComponent,
    SearchBarComponent,
    StatisticDateRangeComponent,
    ViolationStaticListComponent,
    //==============================
    HomeLoadingComponent,
    ListLoadingComponent,
    ProfileLoadingComponent,
    MarineCraftDetailsLoadingComponent,
    VehicleProfileLoadingComponent,
    ViolationResultLoadingComponent,
    PinCreationModalComponent,
    GCCListComponent,
    PersonIndicatorsComponent,
    DynamicPopoverComponent,
    PlaceholderComponent,
    IndividualInquiryComponent,
    CompanyInquiryComponent,
    PublicOrgInquiryComponent,
    ByTicketdetailsInquiryComponent,
    ImageViewerComponent,
  ],
  imports: [
    RouterModule,
    FormsModule,
    CommonModule,
    ReactiveFormsModule,
    NgOtpInputModule,
    PinchZoomComponent,
  ],
  providers: [DatePipe, TimeFormatPipe],
  exports: [
    DateFormatPipe,
    TimeFormatPipe,
    SearchFilterPipe,
    AgePipe,
    ReverseStringPipe,
    MenuComponent,
    RasedHeaderComponent,
    PersonInfoCardComponent,
    ViolationTimelineComponent,
    KuwaitiVehicleListComponentComponent,
    CreateViolationComponent,
    SelectImageComponent,
    GccSearchComponent,
    VinVehicleSearchComponent,
    KuwaitiVehicleSearchComponent,
    MapPreviewComponent,
    SearchBarComponent,
    StatisticDateRangeComponent,
    ViolationStaticListComponent,
    //===========================================
    HomeLoadingComponent,
    ListLoadingComponent,
    ProfileLoadingComponent,
    MarineCraftDetailsLoadingComponent,
    VehicleProfileLoadingComponent,
    ViolationResultLoadingComponent,
    PinCreationModalComponent,
    GCCListComponent,
    PersonIndicatorsComponent,
    DynamicPopoverComponent,
    PlaceholderComponent,
    IndividualInquiryComponent,
    CompanyInquiryComponent,
    PublicOrgInquiryComponent,
    ByTicketdetailsInquiryComponent,
  ],

  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class SharedModule {}
