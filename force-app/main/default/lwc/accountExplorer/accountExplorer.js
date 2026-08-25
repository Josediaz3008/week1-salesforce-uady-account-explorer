import { LightningElement, wire } from 'lwc';
import getAccounts from '@salesforce/apex/AccountExplorerController.getAccounts';

const COLUMNS = [
    { label: 'Name', fieldName: 'Name', sortable: true },
    { label: 'Industry', fieldName: 'Industry', sortable: true },
    { label: 'Phone', fieldName: 'Phone', type: 'phone', sortable: true }
];

export default class AccountExplorer extends LightningElement {
    columns = COLUMNS;
    accounts = [];
    searchTerm = '';
    error;
    isLoading = true;

    @wire(getAccounts)
    wiredAccounts({ data, error }) {
        this.isLoading = false;
        if (data) {
            this.accounts = data;
            this.error = undefined;
        } else if (error) {
            this.accounts = [];
            this.error = 'Unable to load Account records.';
        }
    }

    handleSearch(event) {
        this.searchTerm = event.target.value.toLowerCase().trim();
    }

    get filteredAccounts() {
        if (!this.searchTerm) {
            return this.accounts;
        }

        return this.accounts.filter((account) =>
            [account.Name, account.Industry, account.Phone]
                .filter(Boolean)
                .some((value) => value.toLowerCase().includes(this.searchTerm))
        );
    }

    get hasAccounts() {
        return this.filteredAccounts.length > 0;
    }

    get emptyMessage() {
        return this.accounts.length
            ? 'No Accounts match your search.'
            : 'No Account records are available.';
    }
}
