import React, { useState } from 'react';

const MemberDashboardPage = () => {
 
  const [member] = useState({
    name: 'Moh Talat',
    username: 'mohamed_dev',
    email: 'mohamed@gmail.com',
    status: 'ACTIVE', 
  });

  const [loans] = useState([
    {
      loanId: 'LN-1001',
      bookTitle: 'Clean Code',
      copyId: 'CP-504',
      issueDate: '2026-11-20',
      dueDate: '2026-12-04',
      status: 'CONFIRMED',
    },
    {
      loanId: 'LN-1002',
      bookTitle: 'Introduction to Algorithms',
      copyId: 'CP-219',
      issueDate: '2026-11-30',
      dueDate: '2026-12-14',
      status: 'PENDING',
    },
    {
      loanId: 'LN-1003',
      bookTitle: 'Design Patterns',
      copyId: 'CP-112',
      issueDate: '2026-11-01',
      dueDate: '2026-11-15',
      status: 'OVERDUE',
    },
  ]);

  
  const visibleLoans = loans.filter((loan) =>
    ['PENDING', 'CONFIRMED', 'OVERDUE'].includes(loan.status)
  );


  const getMemberStatusBadge = (status) => {
    switch (status) {
      case 'ACTIVE':
        return { bg: '#dcfce7', color: '#166534', text: 'ACTIVE' };
      case 'PENDING_SUSPENSION':
        return { bg: '#fef3c7', color: '#92400e', text: 'PENDING_SUSPENSION' };
      case 'SUSPENDED':
        return { bg: '#fee2e2', color: '#991b1b', text: 'SUSPENDED' };
      default:
        return { bg: '#f3f4f6', color: '#374151', text: status };
    }
  };

  const getLoanStatusBadge = (status) => {
    switch (status) {
      case 'CONFIRMED':
        return { bg: '#dbeafe', color: '#1e40af', text: 'CONFIRMED' };
      case 'PENDING':
        return { bg: '#fef9c3', color: '#854d0e', text: 'PENDING' };
      case 'OVERDUE':
        return { bg: '#fee2e2', color: '#991b1b', text: 'OVERDUE' };
      default:
        return { bg: '#f3f4f6', color: '#374151', text: status };
    }
  };

  const memberBadge = getMemberStatusBadge(member.status);

  return (
    <div style={{ maxWidth: '1050px', margin: '30px auto', padding: '20px', fontFamily: 'Segoe UI, Tahoma, sans-serif' }}>
      <h1 style={{ borderBottom: '2px solid #e5e7eb', paddingBottom: '12px', color: '#111827' }}>
        Member Dashboard
      </h1>

      <section
        style={{
          backgroundColor: '#f9fafb',
          border: '1px solid #e5e7eb',
          borderRadius: '10px',
          padding: '20px',
          marginBottom: '28px',
        }}
      >
        <h2 style={{ marginTop: 0, fontSize: '18px', color: '#1f2937' }}>Member Profile</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
          <p style={{ margin: '4px 0' }}>
            <strong>Name:</strong> {member.name}
          </p>
          <p style={{ margin: '4px 0' }}>
            <strong>Username:</strong> @{member.username}
          </p>
          <p style={{ margin: '4px 0' }}>
            <strong>Email:</strong> {member.email}
          </p>
          <p style={{ margin: '4px 0' }}>
            <strong>Member Status: </strong>
            <span
              style={{
                backgroundColor: memberBadge.bg,
                color: memberBadge.color,
                padding: '4px 10px',
                borderRadius: '12px',
                fontWeight: 'bold',
                fontSize: '12px',
              }}
            >
              {memberBadge.text}
            </span>
          </p>
        </div>
      </section>

   
      <section
        style={{
          backgroundColor: '#ffffff',
          border: '1px solid #e5e7eb',
          borderRadius: '10px',
          padding: '20px',
          overflowX: 'auto',
        }}
      >
        <h2 style={{ marginTop: 0, fontSize: '18px', color: '#1f2937' }}>Active & Pending Loans</h2>

        {visibleLoans.length === 0 ? (
          <p style={{ color: '#6b7280' }}>No active, pending, or overdue loans found.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f3f4f6', borderBottom: '2px solid #e5e7eb', color: '#374151' }}>
                <th style={{ padding: '12px' }}>Loan ID</th>
                <th style={{ padding: '12px' }}>Book Title</th>
                <th style={{ padding: '12px' }}>Copy ID</th>
                <th style={{ padding: '12px' }}>Issue Date</th>
                <th style={{ padding: '12px' }}>Due Date</th>
                <th style={{ padding: '12px' }}>Loan Status</th>
                <th style={{ padding: '12px' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {visibleLoans.map((loan) => {
                const loanBadge = getLoanStatusBadge(loan.status);
                return (
                  <tr key={loan.loanId} style={{ borderBottom: '1px solid #e5e7eb' }}>
                    <td style={{ padding: '12px', fontWeight: '600' }}>{loan.loanId}</td>
                    <td style={{ padding: '12px', fontWeight: '500' }}>{loan.bookTitle}</td>
                    <td style={{ padding: '12px' }}>{loan.copyId}</td>
                    <td style={{ padding: '12px' }}>{loan.issueDate}</td>
                    <td style={{ padding: '12px' }}>{loan.dueDate}</td>
                    <td style={{ padding: '12px' }}>
                      <span
                        style={{
                          backgroundColor: loanBadge.bg,
                          color: loanBadge.color,
                          padding: '4px 10px',
                          borderRadius: '12px',
                          fontWeight: 'bold',
                          fontSize: '12px',
                        }}
                      >
                        {loanBadge.text}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }}>
                      {loan.status === 'CONFIRMED' && (
                        <a
                          href={`/return?loanId=${loan.loanId}`}
                          style={{
                            display: 'inline-block',
                            backgroundColor: '#2563eb',
                            color: '#ffffff',
                            padding: '6px 14px',
                            borderRadius: '6px',
                            textDecoration: 'none',
                            fontWeight: '500',
                            fontSize: '13px',
                          }}
                        >
                          Return
                        </a>
                      )}
                      {loan.status === 'PENDING' && (
                        <span style={{ color: '#6b7280', fontStyle: 'italic' }}>
                          Awaiting Librarian
                        </span>
                      )}
                      {loan.status === 'OVERDUE' && (
                        <a
                          href={`/return?loanId=${loan.loanId}`}
                          style={{
                            display: 'inline-block',
                            backgroundColor: '#dc2626',
                            color: '#ffffff',
                            padding: '6px 14px',
                            borderRadius: '6px',
                            textDecoration: 'none',
                            fontWeight: '500',
                            fontSize: '13px',
                          }}
                        >
                          Return (Overdue)
                        </a>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
};

export default MemberDashboardPage;
