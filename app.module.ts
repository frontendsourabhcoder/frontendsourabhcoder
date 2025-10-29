import { VANPaymentModule } from "./vanpayment/vanpayment.module";
import { SchoolDeptConsolidatedPaymentModule } from "./school-dept-consolidated-payment/school-dept-consolidated-payment.module";
import { DdoUserFlowModule } from "./ddo-user-flow/ddo-user-flow.module";
import { BrowserModule } from "@angular/platform-browser";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { NgModule, LOCALE_ID } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { AppRoutingModule, routingComponents } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { UiModule } from "./ui/ui.module";

import { HttpClientModule, HTTP_INTERCEPTORS } from "@angular/common/http";
import { DashboardModule } from "./dashboard/dashboard.module";
import { DashboardComponent } from "./dashboard/dashboard/dashboard.component";
import {
  MatNativeDateModule,
  MatIconModule,
  MatButtonModule,
  MatTableModule,
  MatCheckboxModule,
  MatToolbarModule,
  MatCardModule,
  MatFormFieldModule,
  MatInputModule,
  MatRadioModule,
  MatListModule,
  MatSelectModule,
  MAT_DATE_LOCALE,
  DateAdapter,
  MAT_DATE_FORMATS,
  MatStepperModule,
  MatTabsModule,
} from "@angular/material";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { ModalDialogModule } from "ngx-modal-dialog";
import { NgxSpinnerModule } from "ngx-spinner";
import { NotFoundComponent } from "./not-found/not-found.component";
import { RedirectGatewayService } from "./service/redirect-gateway.service";
import { ChangePasswordComponent } from "./dashboard/change-password/change-password.component";
import { LogoutComponent } from "./dashboard/logout/logout.component";
import { ViewProfileComponent } from "./dashboard/view-profile/view-profile.component";
import { AuthService } from "./service/auth.service";
import { AuthGuard } from "./auth.guard";
import { HttpIntercept } from "./interceptor/http-intercept";
import { DataTablesModule } from "angular-datatables";
import { ViewPayBillSharedModule } from "projects/ViewPayBillApp/src/app/app.module";
import { iSamparkSharedModule } from "projects/iSamparkApp/src/app/app.module";
import { UserNavbarComponent } from "./ui/user-navbar/user-navbar.component";
import { SolarRooftopSharedModule } from "projects/SolarRooftopApp/src/app/app.module";
import { EncrDecrService } from "./service/encr-decr.service";
import { BillPaymentHistoryComponent } from "./bill-payment-history/bill-payment-history.component";
import { NscSharedModule } from "projects/NscApp/src/app/app.module";
import { MatTableExporterModule } from "mat-table-exporter";
import { BillLast6MonthComponent } from "./bill-last6-month/bill-last6-month.component";
import { NormaluserCzlt33registrationComponent } from "./normaluser-czlt33registration/normaluser-czlt33registration.component";
import { MomentDateAdapter } from "@angular/material-moment-adapter";
import { SearchPipePipe } from "./pipes/search-pipe.pipe";
import { ConsumerAreaComponent } from "./consumer-area/consumer-area.component";
import { ConsumerCompensationComponent } from "./consumer-compensation/consumer-compensation.component";
import { EkycComponent } from "./ekyc/ekyc.component";
import { AgmCoreModule } from "@agm/core";
import { VigilanceBillPaymentHistoryComponent } from "./vigilance-bill-payment-history/vigilance-bill-payment-history.component";
import { VigilanceChallanNoticePdfComponent } from "./vigilance-challan-notice-pdf/vigilance-challan-notice-pdf.component";
import { AddprefixDirective } from "./util/addprefix.directive";
import { BillLast12MonthComponent } from "./bill-last12-month/bill-last12-month.component";
import { TemporaryNscPaymentComponent } from "projects/NscApp/src/app/temporary-nsc/temporary-nsc-payment/temporary-nsc-payment.component";

// import { ToastrModule } from "ngx-toastr";
// import { ToastrModule } from "ngx-toastr/public_api";
// import { ToastrModule } from "ngx-toastr/toastr/toastr.module";
// import { ToastrModule } from "ngx-toastr/public_api";
// import { ToastrModule } from "ngx-toastr";

export const DATE_FORMATS = {
  parse: {
    dateInput: ["MMM DD yyyy"],
  },
  display: {
    dateInput: "DD-MMMM-yyyy ",
    monthYearLabel: "MMM yyyy",
    dateA11yLabel: "LL",
    monthYearA11yLabel: "MMMM yyyy",
  },
};

@NgModule({
  declarations: [
    AppComponent,
    NotFoundComponent,
    BillPaymentHistoryComponent,
    // TemporaryNscPaymentComponent,
    BillLast6MonthComponent,
    NormaluserCzlt33registrationComponent,
    SearchPipePipe,
    ConsumerAreaComponent,
    ConsumerCompensationComponent,
    EkycComponent,
    VigilanceBillPaymentHistoryComponent,
    VigilanceChallanNoticePdfComponent,
    AddprefixDirective,
    BillLast12MonthComponent,
  ],
  imports: [
    ViewPayBillSharedModule.forRoot(),
    iSamparkSharedModule.forRoot(),
    SolarRooftopSharedModule.forRoot(),
    NscSharedModule.forRoot(),
    UiModule,
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    BrowserAnimationsModule,
    MatNativeDateModule,
    MatDatepickerModule,
    MatIconModule,
    MatButtonModule,
    MatCheckboxModule,
    MatToolbarModule,
    MatCardModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatListModule,
    MatRadioModule,
    MatSelectModule,
    ModalDialogModule.forRoot(),
    NgxSpinnerModule,
    DataTablesModule,
    MatTableExporterModule,
    DdoUserFlowModule,
    SchoolDeptConsolidatedPaymentModule,
    VANPaymentModule,
    MatNativeDateModule,
    MatDatepickerModule,
    MatTabsModule,
    MatStepperModule,
    AgmCoreModule.forRoot({
      apiKey: "AIzaSyAvcDy5ZYc2ujCS6TTtI3RYX5QmuoV8Ffw",
    }),
    // ToastrModule.forRoot()
  ],
  exports: [SearchPipePipe],
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS },
    // { provide: MAT_DATE_LOCALE, useValue: "en-GB" },
    { provide: LOCALE_ID, useValue: "en-IN" },
    { provide: HTTP_INTERCEPTORS, useClass: HttpIntercept, multi: true },
    RedirectGatewayService,
    AuthGuard,
    AuthService,
    EncrDecrService,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
