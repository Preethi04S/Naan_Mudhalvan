public with sharing class OrderController {

    @AuraEnabled(cacheable=true)
    public static List<AgriOrder__c> getOrders() {
        return [
            SELECT Id, Name, Status__c, TotalAmount__c, DeliveryDate__c,
                   Farmer__r.Name, Farmer__r.Village__c
            FROM AgriOrder__c
            ORDER BY CreatedDate DESC
            LIMIT 100
        ];
    }

    @AuraEnabled(cacheable=true)
    public static List<AgriOrder__c> getOrdersByStatus(String status) {
        return [
            SELECT Id, Name, Status__c, TotalAmount__c, DeliveryDate__c,
                   Farmer__r.Name
            FROM AgriOrder__c
            WHERE Status__c = :status
            ORDER BY CreatedDate DESC
        ];
    }

    @AuraEnabled
    public static AgriOrder__c createOrder(String farmerId, Decimal totalAmount, Date deliveryDate) {
        AgriOrder__c order = new AgriOrder__c(
            Farmer__c      = farmerId,
            TotalAmount__c = totalAmount,
            DeliveryDate__c = deliveryDate,
            Status__c      = 'New'
        );
        insert order;
        return order;
    }

    @AuraEnabled
    public static void updateOrderStatus(String orderId, String newStatus) {
        AgriOrder__c order = [SELECT Id, Status__c FROM AgriOrder__c WHERE Id = :orderId LIMIT 1];
        order.Status__c = newStatus;
        update order;
    }

    @AuraEnabled(cacheable=true)
    public static Map<String, Integer> getOrderStatusSummary() {
        Map<String, Integer> summary = new Map<String, Integer>();
        for (AggregateResult ar : [
            SELECT Status__c status, COUNT(Id) cnt
            FROM AgriOrder__c
            GROUP BY Status__c
        ]) {
            summary.put((String) ar.get('status'), (Integer) ar.get('cnt'));
        }
        return summary;
    }
}
