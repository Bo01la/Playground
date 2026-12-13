import { LightningElement } from "lwc";

import { ShowToastEvent } from "lightning/platformShowToastEvent";

export default class ToastMessage extends LightningElement {
  handleSuccess() {
    const success = new ShowToastEvent({
      title: "Success",
      message: "a Success message",
      variant: "success"
    });
    this.dispatchEvent(success);
  }
  handleError() {
    const error = new ShowToastEvent({
      title: "Error",
      message: "an Error message",
      variant: "error"
    });
    this.dispatchEvent(error);
  }
  handleWarning() {
    const warning = new ShowToastEvent({
      title: "Warning",
      message: "a Warning message",
      variant: "warning"
    });
    this.dispatchEvent(warning);
  }
  handleInfo() {
    const info = new ShowToastEvent({
      title: "Info",
      message: "an info message",
      variant: "info"
    });
    this.dispatchEvent(info);
  }
}
