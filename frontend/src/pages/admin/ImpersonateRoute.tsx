import React, { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';

/**
 * Route: /admin/becomes/:email
 * When an admin navigates here, impersonation activates via JWT swap
 * and they are redirected to the instructor dashboard as that user.
 */
const ImpersonateRoute: React.FC = () => {
    const { email } = useParams<{ email: string }>();
    const { isAdmin, startImpersonating } = useAuth();
    const navigate = useNavigate();
    const triggered = useRef(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (triggered.current) return;
        triggered.current = true;

        if (!email || !isAdmin) {
            navigate('/instructor/dashboard', { replace: true });
            return;
        }

        (async () => {
            const ok = await startImpersonating(email);
            if (ok) {
                navigate('/instructor/dashboard', { replace: true });
            } else {
                setError(`Could not switch to ${email} — no instructor found with that email.`);
            }
        })();
    }, [email, isAdmin, startImpersonating, navigate]);

    if (error) {
        return (
            <div className="loading-container" style={{ minHeight: '100vh' }}>
                <span style={{ color: 'var(--text-muted)' }}>{error}</span>
                <button className="btn btn-secondary" onClick={() => navigate('/admin', { replace: true })}>
                    Back to Admin
                </button>
            </div>
        );
    }

    return (
        <div className="loading-container" style={{ minHeight: '100vh' }}>
            <div className="spinner" />
            <span style={{ color: 'var(--text-muted)' }}>
                Switching to {email}...
            </span>
        </div>
    );
};

export default ImpersonateRoute;
