import React from 'react';

export default function AccountCard({ account }) {
  return (
    <article className="account-card">
      <h2>{account.Name}</h2>
      <dl>
        <div><dt>Industry</dt><dd>{account.Industry || 'Not provided'}</dd></div>
        <div><dt>Phone</dt><dd>{account.Phone || 'Not provided'}</dd></div>
      </dl>
    </article>
  );
}
