@IsTest
private class AccountExplorerControllerTest {
    @TestSetup
    static void createAccounts() {
        insert new List<Account>{
            new Account(Name = 'Apex Explorer One', Industry = 'Technology', Phone = '+52 999 000 2001'),
            new Account(Name = 'Apex Explorer Two', Industry = 'Education', Phone = '+52 999 000 2002')
        };
    }

    @IsTest
    static void getAccountsReturnsAccountFields() {
        Test.startTest();
        List<Account> accounts = AccountExplorerController.getAccounts();
        Test.stopTest();

        System.assertEquals(2, accounts.size());
        System.assertEquals('Apex Explorer One', accounts[0].Name);
        System.assertEquals('Technology', accounts[0].Industry);
        System.assertEquals('+52 999 000 2001', accounts[0].Phone);
    }
}
