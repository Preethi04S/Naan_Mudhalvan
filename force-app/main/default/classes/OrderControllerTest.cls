@IsTest
public class OrderControllerTest {

    @TestSetup
    static void setupData() {
        Farmer__c farmer = new Farmer__c(
            Name        = 'Test Farmer',
            Phone__c    = '9876543210',
            Village__c  = 'Madurai',
            LandAcres__c = 5.0
        );
        insert farmer;

        AgriOrder__c order = new AgriOrder__c(
            Farmer__c       = farmer.Id,
            TotalAmount__c  = 5000,
            DeliveryDate__c = Date.today().addDays(7),
            Status__c       = 'New'
        );
        insert order;
    }

    @IsTest
    static void testGetOrders() {
        List<AgriOrder__c> orders = OrderController.getOrders();
        System.assertNotEquals(0, orders.size(), 'Should return at least one order');
    }

    @IsTest
    static void testCreateOrder() {
        Farmer__c farmer = [SELECT Id FROM Farmer__c LIMIT 1];
        AgriOrder__c created = OrderController.createOrder(farmer.Id, 2500, Date.today().addDays(5));
        System.assertNotEquals(null, created.Id, 'Order should be created with an Id');
    }

    @IsTest
    static void testUpdateOrderStatus() {
        AgriOrder__c order = [SELECT Id FROM AgriOrder__c LIMIT 1];
        OrderController.updateOrderStatus(order.Id, 'Processing');
        AgriOrder__c updated = [SELECT Status__c FROM AgriOrder__c WHERE Id = :order.Id];
        System.assertEquals('Processing', updated.Status__c, 'Status should be updated to Processing');
    }

    @IsTest
    static void testGetOrderStatusSummary() {
        Map<String, Integer> summary = OrderController.getOrderStatusSummary();
        System.assertNotEquals(null, summary, 'Summary map should not be null');
    }
}
