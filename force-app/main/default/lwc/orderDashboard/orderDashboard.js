import { LightningElement, wire, track } from 'lwc';
import getOrders from '@salesforce/apex/OrderController.getOrders';
import getOrderStatusSummary from '@salesforce/apex/OrderController.getOrderStatusSummary';

const COLUMNS = [
    { label: 'Order #',       fieldName: 'Name',             type: 'text',     sortable: true },
    { label: 'Farmer',        fieldName: 'FarmerName',       type: 'text',     sortable: true },
    { label: 'Village',       fieldName: 'FarmerVillage',    type: 'text' },
    { label: 'Total Amount',  fieldName: 'TotalAmount__c',   type: 'currency', sortable: true,
      typeAttributes: { currencyCode: 'INR' } },
    { label: 'Delivery Date', fieldName: 'DeliveryDate__c',  type: 'date',     sortable: true },
    { label: 'Status',        fieldName: 'Status__c',        type: 'text',     sortable: true }
];

export default class OrderDashboard extends LightningElement {
    @wire(getOrders) orders;
    @track columns = COLUMNS;
    @track sortedBy;
    @track sortedDirection = 'asc';

    newCount = 0;
    processingCount = 0;
    shippedCount = 0;
    deliveredCount = 0;

    @wire(getOrderStatusSummary)
    wiredSummary({ data }) {
        if (data) {
            this.newCount        = data['New']        || 0;
            this.processingCount = data['Processing'] || 0;
            this.shippedCount    = data['Shipped']    || 0;
            this.deliveredCount  = data['Delivered']  || 0;
        }
    }

    handleSort(event) {
        this.sortedBy        = event.detail.fieldName;
        this.sortedDirection = event.detail.sortDirection;
    }
}
