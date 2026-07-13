import React, {useEffect, useState} from 'react';
import {getInvoices} from '../api';

export default function InvoiceList() {
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    getInvoices().then(data => setInvoices(data.invoices));
  }, []);

  return (
    <ul aria-label="Dummy placeholder invoices">
      {invoices.map(invoice => <li key={invoice.id}>{invoice.id}: {invoice.status}</li>)}
    </ul>
  );
}
