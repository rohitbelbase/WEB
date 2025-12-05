// inside your map of pending requests
<li key={req.id} style={{ marginBottom: '1rem' }}>
  <strong>{req.user.email}</strong> – {req.method || 'N/A'}
  {req.documentUrl && (
    <>
      {' '}•{' '}
      <a href={req.documentUrl} target="_blank" rel="noreferrer">
        View ID document
      </a>
    </>
  )}
  {/* existing Approve / Reject buttons here */}
</li>
