import React, { useMemo, useState } from 'react';
import accounts from './data/Account_Sample_Data.json';
import AccountCard from './components/AccountCard';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAccounts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return accounts;

    return accounts.filter((account) =>
      [account.Name, account.Industry, account.Phone]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query))
    );
  }, [searchTerm]);

  return (
    <main className="page-shell">
      <section className="explorer" aria-labelledby="page-title">
        <p className="eyebrow">React Account Explorer</p>
        <h1 id="page-title">Browse sample Accounts</h1>
        <p className="intro">This view reads the provided local JSON file and does not connect to Salesforce.</p>

        <label className="search-label" htmlFor="account-search">Search Accounts</label>
        <input
          id="account-search"
          className="search-input"
          type="search"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search by name, industry, or phone"
        />

        <p className="result-count">{filteredAccounts.length} account{filteredAccounts.length === 1 ? '' : 's'} found</p>

        {filteredAccounts.length > 0 ? (
          <div className="account-grid">
            {filteredAccounts.map((account) => <AccountCard key={account.Name} account={account} />)}
          </div>
        ) : (
          <p className="empty-state">No Accounts match your search.</p>
        )}
      </section>
    </main>
  );
}
