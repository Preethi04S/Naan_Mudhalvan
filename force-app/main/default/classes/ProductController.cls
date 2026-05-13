public with sharing class ProductController {

    @AuraEnabled(cacheable=true)
    public static List<AgriProduct__c> getAllProducts() {
        return [
            SELECT Id, Name, Category__c, UnitPrice__c
            FROM AgriProduct__c
            ORDER BY Category__c, Name ASC
        ];
    }

    @AuraEnabled(cacheable=true)
    public static List<AgriProduct__c> getProductsByCategory(String category) {
        return [
            SELECT Id, Name, Category__c, UnitPrice__c
            FROM AgriProduct__c
            WHERE Category__c = :category
            ORDER BY Name ASC
        ];
    }

    @AuraEnabled
    public static AgriProduct__c addProduct(String name, String category, Decimal unitPrice) {
        AgriProduct__c product = new AgriProduct__c(
            Name        = name,
            Category__c = category,
            UnitPrice__c = unitPrice
        );
        insert product;
        return product;
    }
}
