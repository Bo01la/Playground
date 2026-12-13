import { LightningElement, wire } from "lwc";

import { getRecord, createRecord, getFieldValue } from "lightning/uiRecordApi";

import CONTACT_OBJECT from "@salesforce/schema/Contact";
import ID_FIELD from "@salesforce/schema/Contact.Id";
import LAST_NAME_FIELD from "@salesforce/schema/Contact.LastName";
import PHONE_FIELD from "@salesforce/schema/Contact.Phone";
import EMAIL_FIELD from "@salesforce/schema/Contact.Email";

const FIELDS = [ID_FIELD, LAST_NAME_FIELD, EMAIL_FIELD, PHONE_FIELD];

export default class Create_and_view_contact_record extends LightningElement {
  createdContactId; // Reactive private property that triggers @wire when set
  name = null;
  phone = null;
  email = null;

  handleName(e) {
    this.name = e.target.value;
  }
  handlePhone(e) {
    this.phone = e.target.value;
  }
  handleEmail(e) {
    this.email = e.target.value;
  }

  async handleCreateRecord() {
    // construct the recordInput (object name + fields "an object with key/value pairs")
    const fields = {};
    fields[LAST_NAME_FIELD.fieldApiName] = this.name;
    fields[EMAIL_FIELD.fieldApiName] = this.email;
    fields[PHONE_FIELD.fieldApiName] = this.phone;

    const recordInput = { apiName: CONTACT_OBJECT.objectApiName, fields };

    try {
      const createdRecord = await createRecord(recordInput);
      this.createdContactId = createdRecord.id; // updating the value to trigger the @wire
      console.log(
        "success",
        `contact record created under ID: ${createdRecord.id}`
      );
    } catch (error) {
      console.log("ERROR CREATING RECORD : ", error);
    }
  }

  @wire(getRecord, { recordId: "$createdContactId", fields: FIELDS })
  retrievedRecord;

  get contactId() {
    return getFieldValue(this.retrievedRecord.data, ID_FIELD);
  }
  get recordName() {
    return getFieldValue(this.retrievedRecord.data, LAST_NAME_FIELD);
  }
  get recordPhone() {
    return getFieldValue(this.retrievedRecord.data, PHONE_FIELD);
  }
  get recordEmail() {
    return getFieldValue(this.retrievedRecord.data, EMAIL_FIELD);
  }
}
