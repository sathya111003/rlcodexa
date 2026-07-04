import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#020817',
          color: '#fff',
          padding: '40px',
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '48px',
            marginBottom: '16px'
          }}>
            ⚡
          </div>
          <h1 style={{
            fontSize: '24px',
            fontWeight: 'bold',
            marginBottom: '12px',
            color: '#00bfff'
          }}>
            System Error
          </h1>
          <p style={{
            color: '#94a3b8',
            fontSize: '14px',
            maxWidth: '500px',
            marginBottom: '24px',
            lineHeight: '1.6'
          }}>
            An unexpected error occurred. The system has been safely isolated.
            Please try refreshing the page.
          </p>
          <button
            onClick={() => {
              this.setState({ hasError: false, error: null });
              window.location.href = '/';
            }}
            style={{
              padding: '12px 32px',
              background: 'linear-gradient(135deg, #00bfff, #06b6d4)',
              border: 'none',
              borderRadius: '8px',
              color: '#000',
              fontWeight: 'bold',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            Reload Application
          </button>
          {this.state.error && (
            <details style={{
              marginTop: '24px',
              color: '#64748b',
              fontSize: '12px',
              maxWidth: '500px'
            }}>
              <summary style={{ cursor: 'pointer', marginBottom: '8px' }}>Error Details</summary>
              <pre style={{
                textAlign: 'left',
                padding: '12px',
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '6px',
                overflowX: 'auto',
                fontSize: '11px',
                lineHeight: '1.5'
              }}>
                {this.state.error.toString()}
              </pre>
            </details>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
