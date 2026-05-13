import { LightningElement, wire, track } from 'lwc';
import getAllProducts from '@salesforce/apex/ProductController.getAllProducts';

const CATEGORIES = ['All', 'Seeds', 'Fertilizers', 'Pesticides', 'Farm Equipment', 'Irrigation'];

export default class ProductCatalog extends LightningElement {
    @wire(getAllProducts) products;
    @track selectedCategory = 'All';

    get categoryOptions() {
        return CATEGORIES.map(c => ({ label: c, value: c }));
    }

    get filteredProducts() {
        if (!this.products.data) return [];
        if (this.selectedCategory === 'All') return this.products.data;
        return this.products.data.filter(p => p.Category__c === this.selectedCategory);
    }

    handleCategoryChange(e) {
        this.selectedCategory = e.detail.value;
    }
}
