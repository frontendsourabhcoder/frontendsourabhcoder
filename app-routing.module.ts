import { NormaluserCzlt33registrationComponent } from "./normaluser-czlt33registration/normaluser-czlt33registration.component";
import { AuthGuard } from "src/app/auth.guard";
import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { LoginComponent } from "./login/login/login.component";
import { RegisterComponent } from "./login/register/register.component";
import { ForgetPasswordComponent } from "./login/forget-password/forget-password.component";
import { DashboardComponent } from "./dashboard/dashboard/dashboard.component";
import { ChangePasswordComponent } from "./dashboard/change-password/change-password.component";
import { ViewProfileComponent } from "./dashboard/view-profile/view-profile.component";
import { LogoutComponent } from "./dashboard/logout/logout.component";
import { NotFoundComponent } from "./not-found/not-found.component";
import { BillPaymentHistoryComponent } from "./bill-payment-history/bill-payment-history.component";
import { BillDownloadComponent } from "projects/ViewPayBillApp/src/app/bill-payment/bill-download/bill-download.component";
import { ConnectiondetailsconsumerComponent } from "projects/NscApp/src/app/temporary-nsc/connectiondetailsconsumer/connectiondetailsconsumer.component";
import { TemporaryNscPaymentComponent } from "projects/NscApp/src/app/temporary-nsc/temporary-nsc-payment/temporary-nsc-payment.component";
import { BillLast6MonthComponent } from "./bill-last6-month/bill-last6-month.component";
import { ViewvanpaymentComponent } from "./vanpayment/viewvanpayment/viewvanpayment.component";
import { CzLT33RegistrationComponent } from "./vanpayment/cz-lt33-registration/cz-lt33-registration.component";
import { ConsumerAreaComponent } from "./consumer-area/consumer-area.component";
import { ConsumerCompensationComponent } from "./consumer-compensation/consumer-compensation.component";
import { EkycComponent } from "./ekyc/ekyc.component";
import { VigilanceBillPaymentHistoryComponent } from "./vigilance-bill-payment-history/vigilance-bill-payment-history.component";
import { VigilanceChallanNoticePdfComponent } from "./vigilance-challan-notice-pdf/vigilance-challan-notice-pdf.component";
import { BillLast12MonthComponent } from "./bill-last12-month/bill-last12-month.component";

//import {LocationStrategy, HashLocationStrategy} from '@angular/common';

const routes: Routes = [
  {
    path: "dashboard",
    loadChildren: "./dashboard/dashboard.module#DashboardModule",
  },
  // {
  //   path: "consolidatedpaymentportal",
  //   loadChildren: () =>
  //     import(
  //       "./school-dept-consolidated-payment/school-dept-consolidated-payment.module"
  //     ).then((m) => m.SchoolDeptConsolidatedPaymentModule),
  // }
  //,
  //  {
  //   path: "IsamparkApp",

  //   loadChildren: "projects/iSamparkApp/src/app/app.module"
  // },

  {
    path: "login",
    loadChildren: "./login/login.module#LoginModule",
  },
  {
    path: "",
    redirectTo: "login",
    pathMatch: "full",
  },
  {
    path: "ekyc",
    component: EkycComponent,
  },
  {
    path: "consumer-arear",
    component: ConsumerAreaComponent,
  },
  {
    path: "consumer-compensation",
    component: ConsumerCompensationComponent,
  },
  {
    path: "bill-history",
    component: BillPaymentHistoryComponent,
  },
  {
    path: "vigilance-bill-history",
    component: VigilanceBillPaymentHistoryComponent,
  },
  {
    path: "last6-month-bill-history",
    component: BillLast6MonthComponent,
  },
  {
    path: "testing-last12-month-bill-history",
    component: BillLast12MonthComponent,
  },
  {
    path: "vanpayment/auth/viewvanpayment",
    component: ViewvanpaymentComponent,
    canActivate: [AuthGuard],
  },
  {
    path: "vanpayment/auth/LT33registration",
    component: CzLT33RegistrationComponent,
    canActivate: [AuthGuard],
  },
  {
    path: "userLT33registration",
    component: NormaluserCzlt33registrationComponent,
  },
  {
    path: "vigilancechllannotice",
    component: VigilanceChallanNoticePdfComponent,
  },
];

@NgModule({
  //imports: [RouterModule.forRoot(routes)],
  imports: [
    RouterModule.forRoot(routes, { useHash: true, enableTracing: false }),
  ],
  exports: [RouterModule],
  providers: [
    // { provide: LocationStrategy, useClass: HashLocationStrategy}
  ],
})
export class AppRoutingModule {}
export const routingComponents = [
  LoginComponent,
  RegisterComponent,
  ForgetPasswordComponent,
  DashboardComponent,
  ChangePasswordComponent,
  ViewProfileComponent,
  LogoutComponent,
  NotFoundComponent,
  BillPaymentHistoryComponent,
  BillDownloadComponent,
  BillLast6MonthComponent,
  NormaluserCzlt33registrationComponent,

  /* ,
  PageNotFoundComponent */
];
