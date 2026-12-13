import { LightningElement, api } from "lwc";

import { NavigationMixin } from "lightning/navigation";

export default class NavigationLWC extends NavigationMixin(LightningElement) {
  @api recordId;
  @api objectApiName;

  navigateToNewRecordPage() {
    this[NavigationMixin.Navigate]({
      type: "standard__objectPage",
      attributes: {
        objectApiName: this.objectApiName,
        actionName: "new"
      }
    });
    console.log("the ID is: ", this.recordId);
    console.log("the object is: ", this.objectApiName);
  }
  navigateToEditRecordPage() {
    this[NavigationMixin.Navigate]({
      type: "standard__recordPage",
      attributes: {
        recordId: this.recordId,
        objectApiName: this.objectName,
        actionName: "edit"
      }
    });
  }
  navigateToViewRecordPage() {
    this[NavigationMixin.Navigate]({
      type: "standard__recordPage",
      attributes: {
        recordId: this.recordId,
        objectApiName: this.objectName,
        actionName: "view"
      }
    });
  }

  navigateAccRecentView() {
    this[NavigationMixin.Navigate]({
      type: "standard__objectPage",
      attributes: {
        objectApiName: this.objectApiName,
        actionName: "list"
      },
      state: "recent"
    });
  }

  navigateRelatedListView() {
    this[NavigationMixin.Navigate]({
      type: "standard__recordRelationshipPage",
      attributes: {
        recordId: this.recordId,
        objectApiName: this.objectApiName,
        relationshipApiName: "Contacts",
        actionName: "view"
      }
    });
  }
}
