import { LightningElement, wire, track } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { refreshApex } from '@salesforce/apex';
import getAllFarmers from '@salesforce/apex/FarmerController.getAllFarmers';
import registerFarmer from '@salesforce/apex/FarmerController.registerFarmer';

const COLUMNS = [
    { label: 'Name',        fieldName: 'Name',         type: 'text',   sortable: true },
    { label: 'Phone',       fieldName: 'Phone__c',     type: 'phone' },
    { label: 'Village',     fieldName: 'Village__c',   type: 'text',   sortable: true },
    { label: 'Land (Acres)',fieldName: 'LandAcres__c', type: 'number', sortable: true }
];

export default class FarmManagement extends LightningElement {
    @wire(getAllFarmers) farmers;
    @track columns = COLUMNS;

    farmerName    = '';
    farmerPhone   = '';
    farmerVillage = '';
    farmerLand    = 0;

    handleNameChange(e)    { this.farmerName    = e.detail.value; }
    handlePhoneChange(e)   { this.farmerPhone   = e.detail.value; }
    handleVillageChange(e) { this.farmerVillage = e.detail.value; }
    handleLandChange(e)    { this.farmerLand    = e.detail.value; }

    handleRegister() {
        if (!this.farmerName) {
            this.dispatchEvent(new ShowToastEvent({ title: 'Error', message: 'Farmer name is required.', variant: 'error' }));
            return;
        }
        registerFarmer({ name: this.farmerName, phone: this.farmerPhone, village: this.farmerVillage, landAcres: this.farmerLand })
            .then(() => {
                this.dispatchEvent(new ShowToastEvent({ title: 'Success', message: 'Farmer registered successfully!', variant: 'success' }));
                return refreshApex(this.farmers);
            })
            .catch(error => {
                this.dispatchEvent(new ShowToastEvent({ title: 'Error', message: error.body.message, variant: 'error' }));
            });
    }
}
