"use client";

// MOCK PAGE. This page was built ahead of the API and runs on hard-coded
// data held in component state. Nothing here is saved, and there is no
// /api route, no permission check and no DBInterface support for loans yet.

import { useState, type FormEvent } from "react";

type LoanRow = {
  loan_id: number;
  bookTitle: string;
  member: string;
  out: string;
  due: string;
  returned?: boolean;
};

const MOCK_LOANS: LoanRow[] = [
  { loan_id: 1, bookTitle: "Middlemarch", member: "Priya Shah", out: "2026-11-20", due: "2026-12-04" },
  { loan_id: 2, bookTitle: "Things Fall Apart", member: "Tom Okafor", out: "2026-12-10", due: "2026-12-24" },
  { loan_id: 3, bookTitle: "The Left Hand of Darkness", member: "Hana Sato", out: "2026-12-01", due: "2026-12-15", returned: true },
];

const MOCK_BOOK_TITLES = ["Middlemarch", "Things Fall Apart", "The Left Hand of Darkness", "The Remains of the Day"];
const MOCK_MEMBER_NAMES = ["Priya Shah", "Tom Okafor", "Hana Sato"];

const TODAY = "2026-12-19";

export default function LoansPage() {
  const [loans, setLoans] = useState<LoanRow[]>(MOCK_LOANS);

  function checkOut(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const out = TODAY;
    const dueDate = new Date(out);
    dueDate.setDate(dueDate.getDate() + 14);
    setLoans((prev) => [
      ...prev,
      {
        loan_id: prev.length + 1,
        bookTitle: String(form.get("book")),
        member: String(form.get("member")),
        out,
        due: dueDate.toISOString().slice(0, 10),
      },
    ]);
  }

  function markReturned(id: number) {
    setLoans((prev) => prev.map((l) => (l.loan_id === id ? { ...l, returned: true } : l)));
  }

  return (
    <>
      <h1>Loans</h1>
      <p className="banner" data-cy="mock-banner">Mock data: changes on this page are not saved.</p>
      <table data-cy="loans-table">
        <thead>
          <tr><th>Book</th><th>Member</th><th>Out</th><th>Due</th><th>Status</th><th /></tr>
        </thead>
        <tbody>
          {loans.map((l) => {
            const overdue = !l.returned && l.due < TODAY;
            return (
              <tr key={l.loan_id} data-cy="loan-row">
                <td>{l.bookTitle}</td>
                <td>{l.member}</td>
                <td>{l.out}</td>
                <td>{l.due}</td>
                <td className={overdue ? "overdue" : undefined}>
                  {l.returned ? "Returned" : overdue ? "Overdue" : "On loan"}
                </td>
                <td>
                  {!l.returned && (
                    <button data-cy={`return-${l.loan_id}`} onClick={() => markReturned(l.loan_id)}>Mark returned</button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <form onSubmit={checkOut} data-cy="checkout-form">
        <select name="book">{MOCK_BOOK_TITLES.map((t) => <option key={t}>{t}</option>)}</select>
        <select name="member">{MOCK_MEMBER_NAMES.map((m) => <option key={m}>{m}</option>)}</select>
        <button type="submit">Check out</button>
      </form>
    </>
  );
}
