public with sharing class FarmerController {

    @AuraEnabled(cacheable=true)
    public static List<Farmer__c> getAllFarmers() {
        return [
            SELECT Id, Name, Phone__c, Village__c, LandAcres__c
            FROM Farmer__c
            ORDER BY Name ASC
        ];
    }

    @AuraEnabled(cacheable=true)
    public static Farmer__c getFarmerById(String farmerId) {
        return [
            SELECT Id, Name, Phone__c, Village__c, LandAcres__c
            FROM Farmer__c
            WHERE Id = :farmerId
            LIMIT 1
        ];
    }

    @AuraEnabled
    public static Farmer__c registerFarmer(String name, String phone, String village, Decimal landAcres) {
        Farmer__c farmer = new Farmer__c(
            Name        = name,
            Phone__c    = phone,
            Village__c  = village,
            LandAcres__c = landAcres
        );
        insert farmer;
        return farmer;
    }

    @AuraEnabled(cacheable=true)
    public static Integer getTotalFarmerCount() {
        return [SELECT COUNT() FROM Farmer__c];
    }
}
